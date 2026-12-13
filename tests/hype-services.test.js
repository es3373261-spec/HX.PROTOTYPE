const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');

test('catálogo Hype tiene 6 categorías y Movilidad con dos pestañas', () => {
  assert.equal(H.SERVICE_CATEGORIES.length, 6);
  assert.deepEqual(H.SERVICE_CATEGORIES.map(c => c.title), ['Movilidad','Mesas y Clubes','Mar y Tours','Playa y Day Pass','Eventos','Estancias y Villa']);
  const mov = H.SERVICE_CATEGORIES[0];
  assert.deepEqual(mov.tabs.map(t => t.title), ['Viaje directo','Por horas / Flota']);
  assert.deepEqual(mov.tabs[0].items, ['Go','Confort','By Pro','Aeropuerto']);
  assert.deepEqual(mov.tabs[1].items, ['Chofer a disposición','Carritos de golf']);
});

test('búsqueda distingue lugar filtrable de intención abierta para Aura', () => {
  assert.equal(H.classifySearch('Cello').kind, 'place');
  assert.equal(H.classifySearch('yates a La Roqueta').kind, 'place');
  assert.equal(H.classifySearch('quiero un plan romántico para hoy').kind, 'aura');
  assert.equal(H.classifySearch('recomiéndame algo').kind, 'aura');
});

test('estados de verificación: solo ACTIVE aparece público', () => {
  assert.deepEqual(Object.values(H.VERIFICATION_STATUS), ['DRAFT','PENDING_REVIEW','ACTIVE']);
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
