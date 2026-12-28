const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');

// Etapa 5 Ciberseguridad (propuestas 2026-12-21 y 2026-12-22, aprobadas
// por Pedro 2026-12-25): correo staff solo si está verificado y pases QR
// no autoaceptables con montos coherentes. Las reglas Firestore no se
// ejecutan aquí (sin emulador); se verifica su texto y el cliente que
// debe seguir creando pases válidos bajo esas reglas.

const rules = fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8');
const cloud = fs.readFileSync(path.join(__dirname, '..', 'public', 'hx-cloud.js'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');

test('reglas: el correo solo es identidad staff si Firebase lo marca verificado', () => {
  assert.match(rules, /function verifiedEmail\(\)/);
  assert.match(rules, /email_verified/);
  // Staff legacy por correo y conductor de flotilla legacy: verificado.
  assert.match(rules, /verifiedEmail\(\) in staffEmailsOf\(ownerUid\)/);
  assert.doesNotMatch(rules, /authEmail\(\) in staffEmailsOf/);
  // Invitación con correo exigido: hash del correo verificado.
  assert.match(rules, /hashing\.sha256\(verifiedEmail\(\)\.toUtf8\(\)\)/);
  assert.doesNotMatch(rules, /hashing\.sha256\(authEmail\(\)\.toUtf8\(\)\)/);
  // Reclamo legacy: correo verificado coincidente.
  assert.match(rules, /verifiedEmail\(\)\.size\(\) > 0 && verifiedEmail\(\) == authEmail\(\)/);
  // La invitación sin correo exigido sigue vinculándose por uid.
  assert.match(rules, /emailRequired == false/);
  assert.match(rules, /staffSummaryCanPass/);
});

test('cliente: verificación al registrarse y reenvío desde Cuenta', () => {
  assert.match(cloud, /sendEmailVerification/);
  assert.match(cloud, /resendEmailVerification/);
  assert.match(cloud, /correo-sin-verificar/);
  assert.match(app, /acc-verify-email/);
  assert.match(app, /Reenviar correo de verificación/);
});

test('reglas: todo pase nace pendiente salvo viaje aceptado, montos coherentes', () => {
  assert.match(rules, /function validPassAmounts\(data\)/);
  assert.match(rules, /data\.finalPrice >= data\.reportPrice \+ data\.commissionAmount - 0\.02/);
  assert.match(rules, /function acceptedTripPass\(data\)/);
  assert.match(rules, /get\(\/databases\/\$\(database\)\/documents\/trips\/\$\(data\.tripId\)\)\.data\.driverUid/);
  assert.match(rules, /decisionStatus', 'pendiente'\) == 'pendiente'/);
  assert.doesNotMatch(rules, /in \['pendiente', 'aceptada'\]/);
  // Escaneo solo si aceptada (ya existía, se conserva).
  assert.match(rules, /resource\.data\.get\('decisionStatus', 'aceptada'\) == 'aceptada'/);
});

function registryFixture() {
  const owner = {
    id: 'owner-1', name: 'Lancha Uno', email: 'owner@example.com', whatsapp: '',
    lines: { 'mar-tours': { categoryId: 'mar-tours', status: 'ACTIVE', answers: {}, evidence: {} } },
    media: {}, services: [], passes: [], staff: [], menuItems: [], favorites: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: []
  };
  const explorer = {
    id: 'exp-1', name: 'Explorador', email: 'exp@example.com', whatsapp: '',
    lines: {}, media: {}, services: [], passes: [], staff: [], menuItems: [], favorites: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: []
  };
  return [owner, explorer];
}

test('cliente: reserva normal y checkout heredado mesa+taxi nacen pendientes', () => {
  const registry = registryFixture();
  const card = {
    id: 'svc-1', ownerId: 'owner-1', name: 'Lancha Uno', type: 'Yates',
    categoryId: 'mar-tours', categoryTitle: 'Mar y Tours', status: 'ACTIVE',
    price: 3300, reportPrice: 3000, commissionPct: 10, commissionAmount: 300,
    finalPrice: 3300, unit: 'por hora', schedule: '09:00–18:00'
  };
  const created = H.createPass(registry, 'exp-1', card, { paymentMethod: 'tarjeta' });
  assert.equal(created.ok, true);
  assert.equal(created.pass.decisionStatus, 'pendiente');
  assert.equal(created.pass.reportPrice + created.pass.commissionAmount, created.pass.finalPrice);

  // Movilidad sin viaje real tampoco se autoacepta en el cliente.
  const taxiCard = { ...card, id: 'svc-taxi', categoryId: 'movilidad', categoryTitle: 'HYPE TAXI', type: 'HYPE GO' };
  const taxi = H.createPass(registry, 'exp-1', taxiCard, { paymentMethod: 'efectivo' });
  assert.equal(taxi.pass.decisionStatus, 'pendiente');

  const checkout = H.createCheckoutPasses(registry, 'exp-1', [
    { name: 'Mesa', type: 'Restaurantes', categoryId: 'mesas-clubes', reportPrice: 1000, commissionPct: 10 },
    { name: 'HYPE GO', type: 'HYPE GO', categoryId: 'movilidad', reportPrice: 200, commissionPct: 5 }
  ], { paymentMethod: 'tarjeta' });
  assert.equal(checkout.ok, true);
  assert.equal(checkout.passes.length, 2);
  for (const pass of checkout.passes) {
    assert.equal(pass.decisionStatus, 'pendiente');
    assert.equal(Math.round((pass.reportPrice + pass.commissionAmount) * 100) / 100, pass.finalPrice);
  }
});

// Etapa 5 (2026-12-28): la ficha pública allies/{uid}, legible sin sesión
// con línea activa, no carga WhatsApp ni correos staff. Viven en
// users/{uid} privado y allies/{uid}/private/staff (solo dueño/admin).
test('etapa 5: ficha pública sin WhatsApp ni correos staff', () => {
  const C = require('../public/hx-cloud.js');
  const docs = C.accountToCloudDocs({
    id: 'uid-1', name: 'Milk Shake', email: 'dueno@ejemplo.mx', whatsapp: '7441234567',
    lines: { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'ACTIVE', answers: {}, evidence: {} } },
    media: {}, services: [], passes: [], menuItems: [], favorites: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: [],
    staff: [{ id: 's1', email: 'ana@ejemplo.mx', role: 'staff-escaneo', active: true }],
    staffMemberships: []
  });
  for (const k of ['whatsapp', 'staffEmails', 'scanStaffEmails']) {
    assert.ok(!(k in docs.ally), `docs.ally no debe traer ${k}`);
  }
  assert.equal(docs.user.whatsapp, '7441234567');
  assert.deepEqual(docs.allyPrivate.scanStaffEmails, ['ana@ejemplo.mx']);
  assert.deepEqual(docs.allyPrivate.staffEmails, ['ana@ejemplo.mx']);
  // Catálogo público: ni siquiera una ficha heredada filtra el WhatsApp.
  const catalog = C.catalogAccountsFromDocs([{ uid: 'uid-1',
    ally: { ...docs.ally, whatsapp: '7441234567', staffEmails: ['ana@ejemplo.mx'] },
    lines: docs.lines, services: {}, media: [] }]);
  assert.equal(catalog.length, 1);
  assert.equal(catalog[0].whatsapp, '');
});

test('etapa 5: reglas del subdoc privado y transición legacy', () => {
  // staffEmailsOf lee primero el subdoc privado; respaldo heredado solo
  // mientras la cuenta no guarda con el cliente nuevo.
  assert.match(rules, /function staffPrivatePath\(uid\)/);
  assert.match(rules, /allies\/\$\(uid\)\/private\/staff/);
  assert.match(rules, /exists\(staffPrivatePath\(uid\)\)/);
  // Subdoc: solo dueño/admin, forma cerrada.
  assert.match(rules, /match \/private\/\{docId\} \{/);
  assert.match(rules, /allow read: if isOwner\(uid\) \|\| isAdmin\(\);\n        allow create, update: if docId == 'staff'/);
  // La ficha pública no vuelve a cargar datos privados.
  assert.match(rules, /function allyPublicClean\(data\)/);
  assert.match(rules, /!data\.keys\(\)\.hasAny\(\['whatsapp', 'staffEmails', 'scanStaffEmails'\]\)/);
  assert.match(rules, /allow create: if allyPublicClean\(request\.resource\.data\)/);
  assert.match(rules, /allow update: if allyPublicClean\(request\.resource\.data\)/);
  // Staff verificado sigue validando pases por la misma función.
  assert.match(rules, /verifiedEmail\(\) in staffEmailsOf\(ownerUid\)/);
});

test('etapa 5: cliente migra y borra los campos heredados al guardar', () => {
  assert.match(cloud, /collection\('private'\)\.doc\('staff'\)/);
  assert.match(cloud, /allyData\.whatsapp = fieldValue\.delete\(\)/);
  assert.match(cloud, /allyData\.staffEmails = fieldValue\.delete\(\)/);
  assert.match(cloud, /allyData\.scanStaffEmails = fieldValue\.delete\(\)/);
  assert.match(cloud, /_needsPrivacyMigration/);
  assert.match(cloud, /__privacy-migration__/);
});
