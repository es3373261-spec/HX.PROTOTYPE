const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const S = require('../public/hx-staff.js');
const C = require('../public/hx-cloud.js');
const H = require('../public/hype-services.js');
const read = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
const app = read('public/app.js');
const cloud = read('public/hx-cloud.js');
const rules = read('firestore.rules');
const index = read('public/index.html');
const styles = read('public/styles.css');

const owner = { uid: 'owner-rebeca', name: 'Rebeca Arizmendi', businessName: 'SEA WOLF' };
const now = Date.parse('2026-12-20T22:35:00-06:00');

function scanInvite(extra = {}) {
  return S.buildInvite(owner, {
    role: 'staff-escaneo', name: 'Ana', whatsapp: '7441234567',
    scopeType: 'service', categoryId: 'mar-tours', categoryTitle: 'Mar y Tours',
    serviceId: 'svc-sea-wolf', serviceName: 'SEA WOLF', ...extra
  }, { now });
}

test('staff invitación: nombre/contacto opcionales, alcance y vencimiento 7 días', () => {
  const built = S.buildInvite(owner, { role: 'staff-escaneo' }, { now });
  assert.equal(built.ok, true);
  assert.equal(built.invite.status, 'pending');
  assert.equal(built.invite.scopeType, 'all');
  assert.equal(built.invite.expiresAt - built.invite.createdAt, S.INVITE_TTL_MS);
  assert.equal(built.privateData.email, '');
  assert.equal(built.privateData.whatsapp, '');

  const scoped = scanInvite({ email: 'Ana@Ejemplo.mx' });
  assert.equal(scoped.ok, true);
  assert.equal(scoped.invite.emailRequired, true);
  assert.equal(scoped.invite.invitedEmailMasked, 'an***@ejemplo.mx');
  assert.equal(scoped.privateData.email, 'ana@ejemplo.mx');
  assert.equal('email' in scoped.invite, false, 'correo exacto no va en ficha compartible');

  assert.equal(S.buildInvite(owner, { email: 'mal' }, { now }).ok, false);
  assert.equal(S.buildInvite(owner, { whatsapp: '123' }, { now }).ok, false);
  assert.equal(S.buildInvite(owner, { role: 'conductor-flotilla' }, { now }).ok, false);
});

test('staff enlace/código/QR: token y código hasheados, WhatsApp y compartir', async () => {
  const token = S.makeToken(Uint8Array.from({ length: 32 }, (_, i) => i + 1));
  const code = S.makeCode(Uint8Array.from({ length: 12 }, (_, i) => i * 3));
  assert.match(token, /^[A-Za-z0-9_-]{40,}$/);
  assert.match(code, /^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
  const inviteId = await S.sha256Hex(token);
  const codeHash = await S.sha256Hex(S.normalizeCode(code));
  assert.match(inviteId, /^[a-f0-9]{64}$/);
  assert.match(codeHash, /^[a-f0-9]{64}$/);
  assert.notEqual(inviteId, token);
  assert.notEqual(codeHash, S.normalizeCode(code));

  const link = S.inviteLink('https://onebypro-b0d7d.web.app/?native=1', token);
  assert.match(link, /#staffInvite=/);
  assert.deepEqual(S.parseInviteLocation('?native=1', '#staffInvite=' + encodeURIComponent(token)), { token, code: '' });
  const text = S.shareText(scanInvite().invite, link, code);
  assert.match(text, /SEA WOLF/);
  assert.match(text, /un solo uso/);
  assert.match(S.whatsappLink('7441234567', text), /^https:\/\/wa\.me\/527441234567\?text=/);
  assert.match(S.whatsappLink('', text), /^https:\/\/wa\.me\/\?text=/);

  assert.match(cloud, /createStaffInvite/);
  assert.match(cloud, /staffInviteCodes/);
  assert.match(cloud, /private'\)\.doc\('secret'\)/);
  assert.match(app, /navigator\.share/);
  assert.match(app, /data-staff-copy/);
  assert.match(app, /whatsappLink/);
  assert.match(app, /data-qr-payload="\$\{escHtml\(share\.link\)\}"/);
  assert.match(index, /hx-staff\.js\?v=20261231a/);
});

test('staff aceptación: identidad, correo distinto, vencimiento, pausa/revocación y un solo uso', () => {
  const invite = scanInvite({ email: 'ana@ejemplo.mx' }).invite;
  const ana = { uid: 'uid-ana', email: 'ana@ejemplo.mx', name: 'Ana' };
  assert.equal(S.canAcceptInvite(invite, ana, { now, invitedEmail: 'ana@ejemplo.mx' }).ok, true);
  assert.equal(S.canAcceptInvite(invite, { uid: 'uid-otra', email: 'otra@ejemplo.mx' },
    { now, invitedEmail: 'ana@ejemplo.mx' }).reason, 'correo-distinto');
  assert.equal(S.canAcceptInvite(invite, null, { now }).reason, 'sin-sesion');
  assert.equal(S.canAcceptInvite(invite, { uid: owner.uid, email: 'rebeca@ejemplo.mx' }, { now }).reason, 'dueno');
  assert.equal(S.inviteStatusAt(invite, now + S.INVITE_TTL_MS + 1), 'expired');
  assert.equal(S.canAcceptInvite(invite, ana, { now: now + S.INVITE_TTL_MS + 1 }).reason, 'vencida');
  assert.equal(S.canAcceptInvite({ ...invite, status: 'paused' }, ana, { now }).reason, 'pausada');
  assert.equal(S.canAcceptInvite({ ...invite, status: 'revoked' }, ana, { now }).reason, 'revocada');
  assert.equal(S.canAcceptInvite({ ...invite, status: 'accepted', acceptedUid: 'uid-ana' }, ana, { now }).reason, 'usada');

  const membership = S.membershipFromInvite('invite-id', invite, ana, { now });
  assert.equal(membership.staffUid, 'uid-ana');
  assert.equal(membership.staffEmail, 'ana@ejemplo.mx');
  assert.equal(membership.status, 'active');
  assert.equal(S.statusLabel('pending'), 'Pendiente');
  assert.equal(S.statusLabel('accepted'), 'Aceptado');
  assert.equal(S.statusLabel('active'), 'Activo');
  assert.equal(S.statusLabel('paused'), 'Pausado');
  assert.equal(S.statusLabel('revoked'), 'Revocado');
  assert.equal(S.statusLabel('expired'), 'Vencido');
});

test('staff escaneo: alcance por servicio/línea/todos y pausa/revocación bloquea pases', () => {
  const invite = scanInvite().invite;
  const membership = S.membershipFromInvite('invite-id', invite,
    { uid: 'uid-ana', email: 'ana@ejemplo.mx' }, { now });
  const pass = { ownerId: owner.uid, categoryId: 'mar-tours', serviceId: 'svc-sea-wolf', decisionStatus: 'pendiente' };
  const otherService = { ...pass, serviceId: 'svc-otro' };
  const otherOwner = { ...pass, ownerId: 'otro-dueno' };
  assert.equal(S.membershipCanAccessPass(membership, pass), true);
  assert.equal(S.membershipCanAccessPass(membership, otherService), false);
  assert.equal(S.membershipCanAccessPass(membership, otherOwner), false);
  assert.equal(S.membershipCanAccessPass({ ...membership, status: 'paused', active: false }, pass), false);
  assert.equal(S.membershipCanAccessPass({ ...membership, status: 'revoked', active: false }, pass), false);

  const summary = S.accessSummaryFromMemberships(owner.uid, 'uid-ana', 'ana@ejemplo.mx', [membership], { now });
  assert.equal(S.summaryCanAccessPass(summary, pass), true);
  assert.equal(S.summaryCanAccessPass(summary, otherService), false);
  const pausedSummary = S.accessSummaryFromMemberships(owner.uid, 'uid-ana', 'ana@ejemplo.mx',
    [{ ...membership, status: 'paused', active: false }], { now });
  assert.equal(pausedSummary.status, 'paused');
  assert.equal(S.summaryCanAccessPass(pausedSummary, pass), false);

  const actor = { uid: 'uid-ana', email: 'ana@ejemplo.mx' };
  assert.equal(C.canMarkPassUsed(actor, pass, [], summary), true);
  assert.equal(C.canMarkPassUsed(actor, otherService, [], summary), false);
  assert.equal(C.canDecideReservation(actor, pass, [], summary), true);
  assert.equal(C.canDecideReservation(actor, otherOwner, [], summary), false);
  assert.equal(C.canMarkPassUsed(actor, pass, [], pausedSummary), false);
});

test('staff conductor: solo unidad/operación propia, sin finanzas ni flotilla', () => {
  const built = S.buildInvite(owner, {
    role: 'conductor-flotilla', name: 'Luis', email: 'luis@ejemplo.mx',
    scopeType: 'category', categoryId: 'movilidad', categoryTitle: 'HYPE TAXI',
    serviceType: 'HYPE GO', unitId: 'Unidad 1', vehicle: 'Vocho 2001', plates: 'ABC-123'
  }, { now });
  assert.equal(built.ok, true);
  const membership = S.membershipFromInvite('invite-driver', built.invite,
    { uid: 'uid-luis', email: 'luis@ejemplo.mx' }, { now });
  const summary = S.accessSummaryFromMemberships(owner.uid, 'uid-luis', 'luis@ejemplo.mx', [membership], { now });
  assert.deepEqual(summary.driverServiceTypes, ['HYPE GO']);
  assert.equal(summary.scanAll, false);
  const permissions = S.permissionsFor(membership);
  assert.match(permissions.can.join(' '), /solo sus viajes, sus ganancias/);
  assert.match(permissions.cannot.join(' '), /ingresos de la flotilla/);
  assert.equal(C.canFleetAction({ uid: 'uid-luis' }, 'aceptar-viaje', membership), true);
  assert.equal(C.canFleetAction({ uid: 'uid-luis' }, 'ver-ingresos-flotilla', membership), false);
  assert.equal(C.canFleetAction({ uid: 'uid-luis' }, 'aceptar-viaje',
    { ...membership, status: 'paused', active: false }), false);
  assert.match(app, /driver:viajes/);
  assert.match(app, /driver:ganancias/);
  assert.match(app, /driver:mis-datos/);
});

test('staff legacy por correo se conserva y puede reclamarse sin duplicar', () => {
  const account = H.createPartnerAccount({ id: owner.uid, name: owner.name, email: 'rebeca@ejemplo.mx' });
  assert.equal(H.addStaff(account, { name: 'Ana', email: 'ana@ejemplo.mx' }).ok, true);
  const legacy = S.legacyStaffRecord(account.staff[0], owner);
  assert.equal(legacy.status, 'active');
  assert.equal(legacy.scopeType, 'all');

  const membership = {
    id: 'legacy-owner-rebeca-uid-ana', inviteId: 'legacy-owner-rebeca-uid-ana',
    ownerUid: owner.uid, ownerName: owner.name, businessName: 'SEA WOLF',
    staffUid: 'uid-ana', staffEmail: 'ana@ejemplo.mx', staffName: 'Ana',
    role: 'staff-escaneo', scopeType: 'all', categoryId: '', categoryTitle: '',
    serviceId: '', serviceName: '', serviceType: 'HYPE GO', unitId: '', vehicle: '',
    plates: '', status: 'active', active: true, legacyStaffId: account.staff[0].id,
    acceptedAt: now, lastAccessAt: now, createdAt: now, updatedAt: now
  };
  account.staffMemberships = [membership];
  account._staffMembershipsLoaded = true;
  const docs = C.accountToCloudDocs(account);
  assert.equal(docs.fleetWorkers.length, 1, 'legacy + membresía no duplican fleetWorker');
  assert.equal(docs.fleetWorkers[0].staffUid, 'uid-ana');
  assert.deepEqual(docs.allyPrivate.scanStaffEmails, ['ana@ejemplo.mx']);
  assert.ok(!('scanStaffEmails' in docs.ally) && !('staffEmails' in docs.ally));
  assert.match(cloud, /claimLegacyStaffAssignment/);
  assert.match(rules, /validLegacyClaim/);
});

test('staff reglas: hash, un solo uso, correo invitado, alcance y no autoasignación', () => {
  assert.match(rules, /match \/staffInvites\/\{inviteId\}/);
  assert.match(rules, /match \/staffInviteCodes\/\{codeHash\}/);
  assert.match(rules, /match \/staffMemberships\/\{membershipId\}/);
  assert.match(rules, /match \/staffAccess\/\{staffUid\}/);
  assert.match(rules, /hashing\.sha256\(verifiedEmail\(\)\.toUtf8\(\)\)\.toHexString\(\)/);
  assert.match(rules, /resource\.data\.status == 'pending'/);
  assert.match(rules, /expiresAt > request\.time\.toMillis\(\)/);
  assert.match(rules, /membershipMatchesInvite/);
  assert.match(rules, /summaryAcceptanceWrite/);
  assert.match(rules, /listAddedOnly/);
  assert.match(rules, /staffSummaryCanPass/);
  assert.match(rules, /staffCanPass\(resource\.data\.ownerId, resource\.data\)/);
  assert.match(rules, /staffSummaryDriverEligible/);
  assert.doesNotMatch(rules, /allow read, write: if true/);
  assert.doesNotMatch(cloud, /tokenHash|codePlain|inviteToken.*batch\.set/);
});

test('staff UI: aceptación identificada, espacio directo, botones y barra sin tapar', () => {
  assert.match(app, /staff-invite/);
  assert.match(app, /staff-space/);
  assert.match(app, /Identifícate para aceptar/);
  assert.match(app, /Crear cuenta y volver a la invitación/);
  assert.match(app, /Continuar con Google/);
  assert.match(app, /Aceptar invitación/);
  assert.match(app, /Mi espacio staff/);
  assert.match(app, /Crear invitación compartible/);
  assert.match(app, /data-staff-regenerate/);
  assert.match(app, /data-staff-pause/);
  assert.match(app, /data-staff-reactivate/);
  assert.match(app, /data-staff-confirm-revoke/);
  assert.match(app, /Último acceso/);
  assert.match(app, /pb-36/);
  assert.match(styles, /\.hx-staff-action \{ min-height: 44px; \}/);
  assert.match(styles, /scroll-padding-bottom/);
  assert.doesNotMatch(app, /window\.confirm|window\.prompt|window\.alert/);
});
