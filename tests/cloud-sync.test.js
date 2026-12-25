// Persistencia en la nube: mapeo local<->Firestore, migración sin duplicar,
// catálogo público solo ACTIVE y permisos simulados (espejo de las reglas).
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../public/hx-cloud.js');
const H = require('../public/hype-services.js');

const BOARDING_POINTS = [
    { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
    { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
  ];
const PHOTO = 'data:image/jpeg;base64,' + 'A'.repeat(2000);

function rebecaLocal() {
  const acc = H.createPartnerAccount({ name: 'Rebeca Concierge', email: 'rebeca@ejemplo.mx', passwordHash: 'secreto-local' });
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  acc.lines['mar-tours'].answers = { serviceName: 'Yate Rebeca', dock: 'Puerto Marqués', boardingPoints: BOARDING_POINTS, license: 'DATO-PRIVADO' };
  acc.lines['mar-tours'].evidence = { boatPhoto: 'evidencia.jpg' };
  H.addMedia(acc, 'mar-tours', { name: 'yate.jpg', dataUrl: PHOTO });
  H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'Yate por hora', price: 3000, unit: 'por hora', boardingPoints: BOARDING_POINTS, media: [{ kind: 'image', src: PHOTO, name: 'portada.jpg' }, { kind: 'video', src: 'blob:http://local/1', name: 'v.mp4' }] });
  acc.profile.allergies = ['Mariscos'];
  acc.passes.push({ id: 'pass-1', folio: 'HX-ABC123', serviceId: 'svc-x', ownerId: 'otro', explorerId: acc.id, name: 'Tour', type: 'Yates', status: 'Activo', paymentMethod: 'efectivo', createdAt: '2026-12-15T10:00:00Z', usedAt: '' });
  return acc;
}

test('mapeo a la nube: sin passwordHash, alergias solo en users, video blob no sube', () => {
  const acc = rebecaLocal();
  const docs = C.accountToCloudDocs(acc, { uid: 'uid-rebeca' });
  const all = JSON.stringify(docs);
  assert.ok(!all.includes('secreto-local'));
  assert.ok(!JSON.stringify(docs.ally).includes('Mariscos'));
  assert.ok(!JSON.stringify(docs.lines).includes('DATO-PRIVADO'));
  assert.deepEqual(docs.user.profile.allergies, ['Mariscos']);
  assert.equal(docs.user.interview['mar-tours'].answers.license, 'DATO-PRIVADO');
  assert.equal(docs.lines['mar-tours'].answersPublic.serviceName, 'Yate Rebeca');
  assert.ok(docs.droppedMedia.some(d => d.includes('video')));
  assert.equal(docs.media.length, 2); // galería + portada del servicio
  assert.equal(docs.passes[0].explorerUid, acc.id);
});

test('ida y vuelta nube -> cuenta conserva servicios, fotos y pases', () => {
  const acc = rebecaLocal();
  const docs = C.accountToCloudDocs(acc, { uid: 'uid-rebeca' });
  const back = C.cloudDocsToAccount('uid-rebeca', docs);
  assert.equal(back.name, 'Rebeca Concierge');
  assert.equal(back.services.length, 1);
  assert.equal(back.services[0].price, 3000);
  assert.equal(back.services[0].media.length, 1);
  assert.equal(back.media['mar-tours'].length, 1);
  assert.equal(back.lines['mar-tours'].answers.license, 'DATO-PRIVADO');
  assert.equal(back.passes[0].folio, 'HX-ABC123');
  assert.equal(back.passes[0]._cloudSynced, true);
});

test('migración no duplica en siguientes inicios y pase usado no reingresa', () => {
  const local = rebecaLocal();
  const emptyCloud = C.cloudDocsToAccount('uid-rebeca', {});
  const once = C.mergeLocalIntoCloud(emptyCloud, local);
  const twice = C.mergeLocalIntoCloud(once, local);
  assert.equal(twice.services.length, 1);
  assert.equal(twice.media['mar-tours'].length, 1);
  assert.equal(twice.passes.length, 1);
  // La nube ya marcó el pase usado; lo local viejo no lo revive.
  const cloudUsed = C.mergeLocalIntoCloud(
    { ...once, passes: once.passes.map(p => ({ ...p, status: 'Usado', usedAt: '2026-12-15T12:00:00Z' })) },
    local
  );
  assert.equal(cloudUsed.passes[0].status, 'Usado');
});

test('primera subida: nadie se autoactiva ni se fija comisión', () => {
  const local = rebecaLocal();
  local.services[0].commissionPct = 20;
  const { account, downgraded } = C.prepareForFirstCloudSave(local, null, false);
  assert.equal(account.lines['mar-tours'].status, 'PENDING_REVIEW');
  assert.equal(account.services[0].status, 'PENDING_REVIEW');
  assert.equal(account.services[0].commissionPct, null);
  assert.ok(downgraded.length >= 2);
  // Admin sí puede subir tal cual; y lo ya ACTIVE en nube se conserva.
  assert.equal(C.prepareForFirstCloudSave(local, null, true).account.lines['mar-tours'].status, 'ACTIVE');
  const cloudExisting = { lines: { 'mar-tours': { status: 'ACTIVE', commissionPct: 10 } }, services: [] };
  const kept = C.prepareForFirstCloudSave(local, cloudExisting, false);
  assert.equal(kept.account.lines['mar-tours'].status, 'ACTIVE');
  assert.equal(kept.account.lines['mar-tours'].commissionPct, 10);
});

test('catálogo público solo ACTIVE, sin datos privados', () => {
  const acc = rebecaLocal();
  H.addServiceLine(acc, 'eventos'); // DRAFT, no público
  const docs = C.accountToCloudDocs(acc, { uid: 'uid-rebeca' });
  const catalog = C.catalogAccountsFromDocs([{ uid: 'uid-rebeca', ally: docs.ally, lines: docs.lines, services: docs.services, media: docs.media }]);
  assert.equal(catalog.length, 1);
  assert.deepEqual(Object.keys(catalog[0].lines), ['mar-tours']);
  assert.equal(catalog[0].services.length, 1);
  assert.equal(catalog[0]._cloudPartial, true);
  assert.deepEqual(catalog[0].profile.allergies, []);
  const cards = H.publicServiceCards(catalog);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].finalPrice, 3150); // 3000 + 5% automática
  // Sin nada ACTIVE no hay tarjeta pública.
  const draftOnly = C.catalogAccountsFromDocs([{ uid: 'x', ally: {}, lines: { eventos: { categoryId: 'eventos', status: 'PENDING_REVIEW' } }, services: {}, media: [] }]);
  assert.equal(draftOnly.length, 0);
});

test('permisos simulados: alergias, autoactivación, comisión y staff', () => {
  const owner = { uid: 'uid-rebeca', email: 'rebeca@ejemplo.mx', isAdmin: false };
  const other = { uid: 'uid-otro', email: 'otro@ejemplo.mx', isAdmin: false };
  const admin = { uid: 'uid-admin', email: 'admin@onebypro.mx', isAdmin: true };
  const staff = { uid: 'uid-staff', email: 'staff@ejemplo.mx', emailVerified: true, isAdmin: false };
  assert.equal(C.canReadUserDoc(other, 'uid-rebeca'), false); // alergias ajenas no
  assert.equal(C.canReadUserDoc(owner, 'uid-rebeca'), true);
  assert.equal(C.canReadUserDoc(admin, 'uid-rebeca'), true);
  assert.equal(C.canReadOffer(null, 'uid-rebeca', 'PENDING_REVIEW'), false);
  assert.equal(C.canReadOffer(null, 'uid-rebeca', 'ACTIVE'), true);
  assert.equal(C.canOwnerSetStatus(owner, 'uid-rebeca', 'PENDING_REVIEW', 'ACTIVE', false), false);
  assert.equal(C.canOwnerSetStatus(owner, 'uid-rebeca', 'PENDING_REVIEW', 'ACTIVE', true), true);
  assert.equal(C.canOwnerSetStatus(admin, 'uid-rebeca', 'PENDING_REVIEW', 'ACTIVE', false), true);
  assert.equal(C.canSetCommission(owner, 'uid-rebeca'), false);
  assert.equal(C.canSetCommission(admin, 'uid-rebeca'), true);
  const pass = { folio: 'HX-ABC123', ownerId: 'uid-rebeca', status: 'Activo' };
  assert.equal(C.canMarkPassUsed(staff, pass, ['staff@ejemplo.mx']), true);
  // Sin verificar, registrar el correo del staff no da acceso legacy.
  assert.equal(C.canMarkPassUsed({ ...staff, emailVerified: false }, pass, ['staff@ejemplo.mx']), false);
  assert.equal(C.canMarkPassUsed(other, pass, ['staff@ejemplo.mx']), false);
  assert.equal(C.canMarkPassUsed(null, pass, []), false);
});

test('migración local solo con el mismo correo, nunca por sesión ajena', () => {
  const registry = [
    { id: 'local-rebeca', email: 'rebeca@ejemplo.mx', lines: {} },
    { id: 'uid-admin', email: 'admin@onebypro.mx', lines: {} },
    { id: 'catalogo', email: 'rebeca@ejemplo.mx', _cloudPartial: true, lines: {} }
  ];
  // El admin entra en el teléfono donde vive Rebeca: no se fusiona nada.
  assert.equal(C.findLocalToMigrate(registry, 'uid-admin', 'admin@onebypro.mx'), null);
  // Rebeca crea su cuenta en la nube con su correo: sí migra su cuenta local.
  assert.equal(C.findLocalToMigrate(registry, 'uid-rebeca', 'Rebeca@Ejemplo.mx').id, 'local-rebeca');
  assert.equal(C.findLocalToMigrate(registry, 'uid-x', ''), null);
});

test('regresión: validación permanente, local viejo no degrada ACTIVE ni comisión', () => {
  // Nube ACTIVE con comisión manual; copia local vieja en revisión sin comisión.
  const local = rebecaLocal();
  local.lines['mar-tours'].status = 'PENDING_REVIEW';
  local.lines['mar-tours'].commissionPct = null;
  local.services[0].status = 'PENDING_REVIEW';
  local.services[0].commissionPct = null;
  const cloudExisting = {
    lines: { 'mar-tours': { status: 'ACTIVE', commissionPct: 10, activatedAt: '2026-12-16T20:33:00Z' } },
    services: [{ id: local.services[0].id, status: 'ACTIVE', commissionPct: 12, activatedAt: '2026-12-16T20:33:00Z' }]
  };
  const { account } = C.prepareForFirstCloudSave(local, cloudExisting, false);
  assert.equal(account.lines['mar-tours'].status, 'ACTIVE');
  assert.equal(account.lines['mar-tours'].commissionPct, 10);
  assert.equal(account.services[0].status, 'ACTIVE');
  assert.equal(account.services[0].commissionPct, 12);
  // Guardado del colaborador (perfil/platillos) conserva estatus y comisión en docs.
  account.menuItems = [{ id: 'm1', name: 'Malteada', price: 99 }];
  const docs = C.accountToCloudDocs(account, { uid: 'uid-rebeca' });
  assert.equal(docs.lines['mar-tours'].status, 'ACTIVE');
  assert.equal(docs.lines['mar-tours'].commissionPct, 10);
  // Dueño no puede degradar ACTIVE a revisión; solo pausar. Admin sí decide.
  const owner = { uid: 'uid-rebeca', isAdmin: false };
  assert.equal(C.canOwnerSetStatus(owner, 'uid-rebeca', 'ACTIVE', 'PENDING_REVIEW', true), false);
  assert.equal(C.canOwnerSetStatus(owner, 'uid-rebeca', 'ACTIVE', 'DRAFT', true), false);
  assert.equal(C.canOwnerSetStatus(owner, 'uid-rebeca', 'ACTIVE', 'SUSPENDED', true), true);
});

test('regresión: admin solo sube cuentas de nube, no copias locales que cortaban el guardado', () => {
  const registry = [
    { id: 'local-vieja', email: 'rebeca@ejemplo.mx' },
    { id: 'uid-rebeca', _existsInCloud: true },
    { id: 'uid-admin', _existsInCloud: true },
    { id: 'catalogo', _cloudPartial: true },
    { id: 'cloud-issued-uid-rebeca' }
  ];
  assert.deepEqual(C.accountsToSave(registry, 'uid-admin', true).map(a => a.id), ['uid-rebeca', 'uid-admin']);
  assert.deepEqual(C.accountsToSave(registry, 'uid-rebeca', false).map(a => a.id), ['uid-rebeca']);
});

test('regresión: aceptar en admin persiste tras recargar sesión simulada', () => {
  const acc = rebecaLocal();
  acc.lines['mar-tours'].status = 'PENDING_REVIEW';
  acc.lines['mar-tours'].commissionPct = null;
  assert.equal(H.adminReviewLine(acc, 'mar-tours', 'accept', { admin: 'One By Pro' }).ok, true);
  H.setLineCommission(acc, 'mar-tours', 10);
  const docs = C.accountToCloudDocs(acc, { uid: 'uid-rebeca' });
  // Recarga: documentos nube -> cuenta, como al iniciar sesión de nuevo.
  const reloaded = C.cloudDocsToAccount('uid-rebeca', {
    user: docs.user, ally: docs.ally, lines: docs.lines, services: docs.services, media: docs.media, passes: []
  });
  assert.equal(reloaded.lines['mar-tours'].status, 'ACTIVE');
  assert.equal(reloaded.lines['mar-tours'].commissionPct, 10);
  assert.equal(reloaded.audit.length, 1);
  // Reenviar la entrevista ya validada no la regresa a revisión.
  const req = H.CATEGORY_REQUIREMENTS['mar-tours'];
  for (const [f] of req.questions) reloaded.lines['mar-tours'].answers[f] = reloaded.lines['mar-tours'].answers[f] || 'dato';
  for (const [f] of req.evidence) reloaded.lines['mar-tours'].evidence[f] = 'evidencia.jpg';
  assert.equal(H.submitServiceLine(reloaded, 'mar-tours').ok, true);
  assert.equal(reloaded.lines['mar-tours'].status, 'ACTIVE');
});
