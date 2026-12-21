const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');

test('catálogo Hype: 5 categorías en Servicios + HYPE TAXI aparte (2026-12-15)', () => {
  assert.equal(H.SERVICE_CATEGORIES.length, 6);
  assert.deepEqual(H.EXPLORER_CATEGORIES.map(c => c.title),
    ['Mesas y Clubes','Mar y Tours','Playa y Day Pass','Eventos','Estancias y Villa']);
  const byId = Object.fromEntries(H.SERVICE_CATEGORIES.map(c => [c.id, c]));
  assert.deepEqual(byId['movilidad'].items, ['HYPE GO','HYPE CONFORT','HYPE BY PRO']);
  assert.deepEqual(byId['mesas-clubes'].items, ['Restaurantes','Bares','Antros']);
  assert.deepEqual(byId['eventos'].items, ['Conciertos','Fiestas']);
  assert.equal(byId['mar-tours'].items.length, 11);
  assert.deepEqual(byId['playa-day-pass'].items, ['Camastros','Acceso por día','Club de playa']);
  assert.deepEqual(byId['estancias-villa'].items, ['Hoteles','Villas','Casas','Departamentos']);
});

test('búsqueda distingue lugar filtrable de intención abierta para Aura', () => {
  assert.equal(H.classifySearch('Cello').kind, 'place');
  assert.equal(H.classifySearch('yates a La Roqueta').kind, 'place');
  assert.equal(H.classifySearch('quiero un plan romántico para hoy').kind, 'aura');
  assert.equal(H.classifySearch('recomiéndame algo').kind, 'aura');
});

test('estados de verificación: solo ACTIVE aparece público', () => {
  assert.deepEqual(Object.values(H.VERIFICATION_STATUS), ['DRAFT','PENDING_REVIEW','ACTIVE','SUSPENDED']);
  assert.equal(H.canAppearPublic({status:'DRAFT'}), false);
  assert.equal(H.canAppearPublic({status:'PENDING_REVIEW'}), false);
  assert.equal(H.canAppearPublic({status:'ACTIVE'}), true);
});

test('invitación pre-llena rol, categoría, staff y reclamo', () => {
  const inv = H.parseInvite('?role=aliado&cat=nautico&claim=Cello%20at%20Banyan%20Tree');
  assert.equal(inv.role, 'aliado');
  assert.equal(inv.category, 'nautico');
  assert.equal(inv.claimBusiness, 'Cello at Banyan Tree');
  const staff = H.parseInvite('?role=staff&invite=ABC123');
  assert.equal(staff.category, 'staff');
  assert.equal(staff.inviteCode, 'ABC123');
  assert.match(H.buildInviteLink('https://example.web.app/', {role:'aliado', category:'venue'}), /role=aliado&cat=venue/);
});

test('validación progresiva por tipo de aliado y pagos', () => {
  const draft = H.createPartnerDraft({category:'movilidad'});
  assert.equal(draft.status, 'DRAFT');
  assert.ok(H.validatePartnerStep(draft, 1).length > 0);
  draft.identity = {name:'Ana', whatsapp:'7441234567', otp:'123456', mode:'aliado'};
  assert.deepEqual(H.validatePartnerStep(draft, 1), []);
  draft.profile = {tier:'Confort', plates:'ABC-123', model:'Versa 2023', license:'L1', permit:'T1', insurance:'S1'};
  assert.deepEqual(H.validatePartnerStep(draft, 2), []);
  draft.payments = {method:'clabe', clabe:'123456789012345678', acceptsCommissions:true, tipsFree:true};
  assert.deepEqual(H.validatePartnerStep(draft, 3), []);
  assert.equal(H.submitPartnerDraft(draft).status, 'PENDING_REVIEW');
});

test('staff exige invitación y no configura pagos', () => {
  const draft = H.createPartnerDraft({category:'staff'});
  draft.identity = {name:'Luis', provider:'google', mode:'aliado'};
  draft.profile = {};
  assert.ok(H.validatePartnerStep(draft, 2).some(e => /invitación/i.test(e)));
  draft.profile = {inviteCode:'ABC123', allyName:'Cello'};
  assert.deepEqual(H.validatePartnerStep(draft, 2), []);
  assert.deepEqual(H.validatePartnerStep(draft, 3), []);
});

test('aliado multicategoría: cada línea se verifica por separado', () => {
  const acc = H.createPartnerAccount({ id:'acc1', name:'Grupo Mar', whatsapp:'7441234567' });
  H.addServiceLine(acc, 'movilidad');
  H.addServiceLine(acc, 'mesas-clubes');
  assert.deepEqual(Object.keys(acc.lines), ['movilidad','mesas-clubes']);
  // Sin evidencia no se puede enviar a revisión.
  const incomplete = H.submitServiceLine(acc, 'movilidad');
  assert.equal(incomplete.ok, false);
  assert.ok(incomplete.missingEvidence.includes('unitPhotos'));
  assert.equal(acc.lines.movilidad.status, 'DRAFT');
});

test('entrevista del agente pide datos y evidencia por categoría', () => {
  const acc = H.createPartnerAccount({ id:'acc2', name:'Ana', whatsapp:'7441234567' });
  H.addServiceLine(acc, 'movilidad');
  const steps = H.buildInterview(acc);
  assert.ok(steps.some(s => s.categoryId === 'movilidad' && s.field === 'plates' && s.kind === 'question'));
  assert.ok(steps.some(s => s.categoryId === 'movilidad' && s.field === 'unitPhotos' && s.kind === 'evidence'));
  const req = H.CATEGORY_REQUIREMENTS.movilidad;
  for (const [field] of req.questions) H.setLineAnswer(acc, 'movilidad', field, 'dato');
  for (const [field] of req.evidence) H.addLineEvidence(acc, 'movilidad', field, field + '.jpg');
  assert.equal(H.lineChecklist(acc, 'movilidad').complete, true);
  assert.equal(H.submitServiceLine(acc, 'movilidad').ok, true);
  assert.equal(acc.lines.movilidad.status, 'PENDING_REVIEW');
});

test('interruptor admin acepta, declina y pausa por línea con auditoría', () => {
  const acc = H.createPartnerAccount({ id:'acc3', name:'Luis', whatsapp:'7441234567' });
  for (const cat of ['movilidad','mar-tours']) {
    H.addServiceLine(acc, cat);
    const req = H.CATEGORY_REQUIREMENTS[cat];
    for (const [f] of req.questions) H.setLineAnswer(acc, cat, f, 'dato');
    for (const [f] of req.evidence) H.addLineEvidence(acc, cat, f, f + '.jpg');
    if (cat === 'mar-tours') H.setLineBoardingPoints(acc, cat, [
    { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
    { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
  ]);
    H.submitServiceLine(acc, cat);
  }
  assert.equal(H.adminReviewLine(acc, 'movilidad', 'accept', { admin:'One By Pro', now:'2026-12-13T01:40:00Z' }).ok, true);
  assert.equal(acc.lines.movilidad.status, 'ACTIVE');
  assert.equal(H.adminReviewLine(acc, 'mar-tours', 'decline', { admin:'One By Pro', reason:'Matrícula ilegible', now:'2026-12-13T01:41:00Z' }).ok, true);
  assert.equal(acc.lines['mar-tours'].status, 'DRAFT');
  assert.equal(acc.lines['mar-tours'].declineReason, 'Matrícula ilegible');
  // Aceptar una línea no activa la otra; pausar corta visibilidad pública.
  assert.deepEqual(H.publicServiceLines(acc), ['movilidad']);
  H.adminReviewLine(acc, 'movilidad', 'pause', { admin:'One By Pro', reason:'Seguro vencido', now:'2026-12-13T01:42:00Z' });
  assert.equal(acc.lines.movilidad.status, 'SUSPENDED');
  assert.deepEqual(H.publicServiceLines(acc), []);
  H.adminReviewLine(acc, 'movilidad', 'accept', { admin:'One By Pro', now:'2026-12-13T01:43:00Z' });
  assert.equal(acc.lines.movilidad.status, 'ACTIVE');
  assert.equal(acc.audit.length, 4);
  assert.equal(acc.audit[1].reason, 'Matrícula ilegible');
  // Transición inválida: declinar algo que no está en revisión.
  assert.equal(H.adminReviewLine(acc, 'movilidad', 'decline', { admin:'One By Pro', reason:'x' }).ok, false);
});

test('dashboard se genera con módulos de categorías ACTIVE', () => {
  const acc = H.createPartnerAccount({ id:'acc4', name:'Marta', whatsapp:'7441234567' });
  H.addServiceLine(acc, 'mesas-clubes');
  let modules = H.dashboardModules(acc);
  assert.ok(modules.includes('Reservas y calendario'));
  assert.ok(!modules.includes('Cocina'));
  const req = H.CATEGORY_REQUIREMENTS['mesas-clubes'];
  for (const [f] of req.questions) H.setLineAnswer(acc, 'mesas-clubes', f, 'dato');
  for (const [f] of req.evidence) H.addLineEvidence(acc, 'mesas-clubes', f, f + '.jpg');
  H.submitServiceLine(acc, 'mesas-clubes');
  assert.ok(!H.dashboardModules(acc).includes('Cocina')); // PENDING no genera módulos operativos
  H.adminReviewLine(acc, 'mesas-clubes', 'accept', { admin:'One By Pro' });
  modules = H.dashboardModules(acc);
  assert.ok(modules.includes('Cocina'));
  assert.ok(modules.includes('Mesas'));
  assert.ok(modules.includes('Menú digital'));
});

test('registro de cuentas desde cero: sin demo, correo único, sesión y cierre', () => {
  const registry = H.createRegistry();
  assert.deepEqual(registry, []);
  const reg = H.registerPartner(registry, { name:'Restaurante Mar', email:'Mar@Example.com', whatsapp:'7441234567', passwordHash:'hash1' });
  assert.equal(reg.ok, true);
  assert.equal(reg.account.email, 'mar@example.com');
  assert.deepEqual(Object.keys(reg.account.lines), []);
  const dup = H.registerPartner(registry, { name:'Otro', email:'mar@example.com', whatsapp:'7449999999', passwordHash:'hash2' });
  assert.equal(dup.ok, false);
  assert.match(dup.error, /ya existe/i);
  assert.equal(H.authenticatePartner(registry, 'mar@example.com', 'hash-mal').ok, false);
  const login = H.authenticatePartner(registry, 'MAR@example.com', 'hash1');
  assert.equal(login.ok, true);
  assert.equal(login.session.accountId, reg.account.id);
  assert.equal(H.logoutSession(login.session), null);
});

test('oferta pública: solo líneas ACTIVE de aliados registrados, cualquier variante', () => {
  const registry = H.createRegistry();
  const { account } = H.registerPartner(registry, { name:'Grupo Total', email:'total@example.com', whatsapp:'7441234567', passwordHash:'h' });
  assert.deepEqual(H.publicOffers(registry), []);
  for (const cat of ['movilidad','eventos']) {
    H.addServiceLine(account, cat);
    const req = H.CATEGORY_REQUIREMENTS[cat];
    for (const [f] of req.questions) H.setLineAnswer(account, cat, f, 'dato');
    for (const [f] of req.evidence) H.addLineEvidence(account, cat, f, f + '.jpg');
    H.submitServiceLine(account, cat);
  }
  assert.deepEqual(H.publicOffers(registry), []); // en revisión no se oferta
  H.adminReviewLine(account, 'eventos', 'accept', { admin:'One By Pro' });
  const offers = H.publicOffers(registry);
  assert.equal(offers.length, 1);
  assert.equal(offers[0].categoryId, 'eventos');
  assert.equal(offers[0].allyName, 'Grupo Total');
});

test('galería del aliado: subir fotos, portada y eliminar por categoría', () => {
  const registry = H.createRegistry();
  const { account } = H.registerPartner(registry, { name:'Reservas Arizmendi', email:'a@example.com', whatsapp:'7441234567', passwordHash:'h' });
  H.addServiceLine(account, 'mar-tours');
  const one = H.addMedia(account, 'mar-tours', { name:'yate1.jpg', dataUrl:'data:image/jpeg;base64,AAA' });
  assert.equal(one.ok, true);
  assert.equal(one.media.cover, true); // primera foto = portada
  const two = H.addMedia(account, 'mar-tours', { name:'yate2.jpg', dataUrl:'data:image/jpeg;base64,BBB' });
  assert.equal(two.media.cover, false);
  H.setCoverMedia(account, 'mar-tours', two.media.id);
  assert.equal(H.coverMedia(account, 'mar-tours').name, 'yate2.jpg');
  H.removeMedia(account, 'mar-tours', two.media.id);
  assert.equal(H.coverMedia(account, 'mar-tours').name, 'yate1.jpg'); // portada regresa a la primera
  assert.equal(H.addMedia(account, 'mar-tours', { name:'x.txt', dataUrl:'' }).ok, false);
});

test('registro guarda aceptación de términos y consentimiento comercial separado', () => {
  const registry = H.createRegistry();
  const { account } = H.registerPartner(registry, { name:'Ana', email:'ana@example.com', passwordHash:'h', termsVersion:'2026-12-13', marketingOptIn:false });
  assert.equal(account.termsVersion, '2026-12-13');
  assert.ok(account.termsAcceptedAt);
  assert.equal(account.marketingOptIn, false);
});

test('SDD R1-R4/R16: guardia de flujo por rol en URL única', () => {
  assert.deepEqual(H.flowGuard(null, 'home'), { allowed: true, route: 'home', reason: 'invitado-explora' });
  assert.equal(H.flowGuard(null, 'partner-dashboard').allowed, false);
  assert.equal(H.flowGuard(null, 'partner-dashboard').route, 'auth');
  assert.equal(H.flowGuard(null, 'admin-review').allowed, false);
  const registry = H.createRegistry();
  const { account } = H.registerPartner(registry, { name:'Ana', email:'ana2@example.com', passwordHash:'h' });
  assert.equal(H.flowGuard(account, 'account').allowed, true);
  assert.equal(H.flowGuard(account, 'partner-interview').allowed, true);
  assert.equal(H.flowGuard(account, 'admin-review').allowed, false); // admin fuera de UI pública
});

test('SDD R8-R10: destino tras autenticarse según líneas', () => {
  const registry = H.createRegistry();
  const { account } = H.registerPartner(registry, { name:'Beto', email:'beto@example.com', whatsapp:'7441234567', passwordHash:'h' });
  assert.equal(H.routeAfterAuth(account, 'explorer'), 'account');
  assert.equal(H.routeAfterAuth(account, 'ally'), 'partner-interview');
  H.addServiceLine(account, 'mar-tours');
  account.lines['mar-tours'].status = 'ACTIVE';
  assert.equal(H.routeAfterAuth(account, 'ally'), 'partner-dashboard');
});

test('ODD: catálogo de eventos del flujo completo', () => {
  for (const ev of ['guest_explore','auth_start','terms_accepted','auth_success','interview_line_submitted','admin_decision','offer_view','booking_start','payment_done','aura_draft','aura_corrected','password_recovery_requested']) {
    assert.ok(H.FLOW_EVENTS.includes(ev), ev);
  }
});
