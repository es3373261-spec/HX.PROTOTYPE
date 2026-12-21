const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');
const BOARDING_POINTS = [
    { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
    { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
  ];

function accountWithActiveLine(categoryId) {
  const acc = H.createPartnerAccount({ id: 'owner1', name: 'Grupo Mar', email: 'g@x.mx' });
  H.addServiceLine(acc, categoryId);
  acc.lines[categoryId].status = 'ACTIVE';
  return acc;
}

test('colaborador multiservicio: una cuenta, servicios separados por categoría', () => {
  const acc = accountWithActiveLine('mar-tours');
  const yacht = H.addService(acc, {
    categoryId: 'mar-tours', type: 'Yates', name: 'Yate Fondo de Cristal',
    price: 550, unit: 'por persona', from: '07:00', to: '19:00',
    days: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], detail: 'Malecón', cap: '15', zone: 'Centro', boardingPoints: BOARDING_POINTS,
    media: [{ kind: 'image', src: 'data:image/jpeg;base64,x', name: 'yate.jpg' }]
  });
  assert.equal(yacht.ok, true);
  // Categoría ya verificada (línea ACTIVE): el servicio entra ACTIVE.
  assert.equal(yacht.service.status, 'ACTIVE');

  const restaurant = H.addService(acc, {
    categoryId: 'mesas-clubes', type: 'Restaurantes', name: 'Mariscos del Grupo',
    price: 800, unit: 'por mesa'
  });
  assert.equal(restaurant.ok, true);
  // Categoría sin línea verificada: entra a revisión, no se ve público.
  assert.equal(restaurant.service.status, 'PENDING_REVIEW');
  assert.equal(acc.services.length, 2);

  const cards = H.publicServiceCards([acc]);
  assert.deepEqual(cards.map(c => c.name), ['Yate Fondo de Cristal']);
  assert.equal(cards[0].schedule, 'L M X J V S D · 07:00–19:00');
});

test('validación de servicio: categoría, tipo, nombre, precio y media', () => {
  const acc = H.createPartnerAccount({ id: 'o2', name: 'Ana' });
  assert.equal(H.addService(acc, { categoryId: 'nope', type: 'Yates', name: 'X', price: 1 }).ok, false);
  assert.equal(H.addService(acc, { categoryId: 'mar-tours', type: 'Restaurantes', name: 'X', price: 1 }).ok, false);
  assert.equal(H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: '', price: 1 }).ok, false);
  assert.equal(H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'Yate', price: 0 }).ok, false);
  const media = Array.from({ length: 7 }, (_, i) => ({ kind: 'image', src: 'data:image/jpeg;base64,' + i }));
  assert.equal(H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'Yate', price: 10, media }).ok, false);
  // HYPE TAXI también es categoría de servicio del colaborador.
  const taxi = H.addService(acc, { categoryId: 'movilidad', type: 'HYPE BY PRO', name: 'Suburban privada', price: 1200, unit: 'por viaje' });
  assert.equal(taxi.ok, true);
  assert.equal(taxi.service.status, 'PENDING_REVIEW');
});

test('admin acepta/pausa servicio en revisión; pausar y reactivar por el dueño', () => {
  const acc = H.createPartnerAccount({ id: 'o3', name: 'Luis' });
  const { service } = H.addService(acc, {
    categoryId: 'mar-tours', type: 'Jet ski', name: 'Jet ski Caleta', price: 900, unit: 'por hora', boardingPoints: BOARDING_POINTS
  });
  assert.equal(H.publicServiceCards([acc]).length, 0);
  assert.equal(H.adminReviewService(acc, service.id, 'accept', { admin: 'One By Pro' }).ok, true);
  assert.equal(service.status, 'ACTIVE');
  assert.equal(H.publicServiceCards([acc]).length, 1);
  assert.equal(acc.audit.length, 1);

  H.setServicePaused(acc, service.id, true);
  assert.equal(service.status, 'SUSPENDED');
  assert.equal(H.publicServiceCards([acc]).length, 0);
  // Sin línea ACTIVE, reactivar regresa a revisión (no se auto-activa).
  H.setServicePaused(acc, service.id, false);
  assert.equal(service.status, 'PENDING_REVIEW');
});

test('editar servicio conserva estado; cambiar de categoría re-revisa', () => {
  const acc = accountWithActiveLine('mar-tours');
  const { service } = H.addService(acc, {
    categoryId: 'mar-tours', type: 'Banana', name: 'Banana Caleta', price: 250, boardingPoints: BOARDING_POINTS
  });
  const edited = H.updateService(acc, service.id, {
    categoryId: 'mar-tours', type: 'Banana', name: 'Banana Caleta Plus', price: 300, boardingPoints: BOARDING_POINTS
  });
  assert.equal(edited.service.status, 'ACTIVE');
  assert.equal(edited.service.price, 300);
  const moved = H.updateService(acc, service.id, {
    categoryId: 'playa-day-pass', type: 'Camastros', name: 'Camastros Caleta', price: 300
  });
  assert.equal(moved.service.status, 'PENDING_REVIEW');
  assert.equal(H.removeService(acc, service.id).ok, true);
  assert.equal(acc.services.length, 0);
});

test('línea ACTIVE heredada se muestra sin precio inventado y sin duplicar', () => {
  const acc = accountWithActiveLine('mar-tours');
  acc.lines['mar-tours'].answers = { serviceName: 'Yate Fondo de Cristal', dock: 'Malecón', capacity: '15', schedule: '7:00–19:00' };
  let cards = H.publicServiceCards([acc]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].legacy, true);
  assert.equal(cards[0].price, null);
  assert.equal(cards[0].name, 'Yate Fondo de Cristal');
  // Al cargar un servicio real de la categoría, la tarjeta heredada desaparece.
  H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'Yate Fondo de Cristal', price: 550, boardingPoints: BOARDING_POINTS });
  cards = H.publicServiceCards([acc]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].legacy, false);
});

test('reserva crea pase QR en HYPE WALLET y el escaneo verifica una sola vez', () => {
  const owner = accountWithActiveLine('mar-tours');
  H.addService(owner, { categoryId: 'mar-tours', type: 'Yates', name: 'Yate Fondo de Cristal', price: 550, unit: 'por persona', boardingPoints: BOARDING_POINTS });
  const explorer = H.createPartnerAccount({ id: 'exp1', name: 'Pedro', email: 'p@x.mx' });
  const registry = [owner, explorer];
  const card = H.publicServiceCards(registry)[0];

  const created = H.createPass(registry, 'exp1', card, { folio: 'HX-ABC123' });
  assert.equal(created.ok, true);
  assert.equal(created.pass.status, 'Activo');
  assert.equal(explorer.passes.length, 1);
  assert.match(H.passQrPayload(created.pass), /^HYPE-WALLET\|HX-ABC123\|/);
  assert.equal(H.issuedPasses(registry, owner.id).length, 1);
  assert.equal(H.issuedPasses(registry, owner.id)[0].explorerName, 'Pedro');

  assert.equal(created.pass.decisionStatus, 'pendiente');
  assert.equal(H.verifyPass(registry, 'hx-abc123').reason, 'pending');
  created.pass.decisionStatus = 'aceptada';
  created.pass.decisionAt = new Date().toISOString();
  // Folio manual en minúsculas y payload QR completo también verifican.
  const first = H.verifyPass(registry, 'hx-abc123');
  assert.equal(first.ok, true);
  assert.equal(first.pass.status, 'Usado');
  const second = H.verifyPass(registry, H.passQrPayload(created.pass));
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'used');
  assert.equal(H.verifyPass(registry, 'HX-NOPE99').reason, 'invalid');
});

test('no se reserva servicio no activo ni sin cuenta', () => {
  const owner = H.createPartnerAccount({ id: 'o4', name: 'Ana' });
  const { service } = H.addService(owner, { categoryId: 'eventos', type: 'Fiestas', name: 'Fiesta', price: 300 });
  const explorer = H.createPartnerAccount({ id: 'exp2', name: 'Eva' });
  const card = { ...service, ownerId: owner.id };
  assert.equal(H.createPass([owner, explorer], 'exp2', card).ok, false);
  service.status = 'ACTIVE';
  const activeCard = { ...service, ownerId: owner.id };
  assert.equal(H.createPass([owner, explorer], 'sin-cuenta', activeCard).ok, false);
  assert.equal(H.createPass([owner, explorer], 'exp2', activeCard).ok, true);
});

test('reglas invitado/liberado del mapa', () => {
  const guest = H.homeAccessRules(false);
  assert.deepEqual(guest, {
    showBottomNav: false, showPeopleDate: false, showDestinationCard: false,
    showGps: true, showAura: true
  });
  const liberado = H.homeAccessRules(true);
  assert.equal(liberado.showBottomNav, true);
  assert.equal(liberado.showPeopleDate, true);
});

test('cuenta nueva trae perfil, servicios y pases; forma se repara en datos viejos', () => {
  const acc = H.createPartnerAccount({ id: 'n1', name: 'Nuevo' });
  assert.deepEqual(acc.services, []);
  assert.deepEqual(acc.passes, []);
  assert.deepEqual(acc.profile.allergies, []);
  const old = { id: 'old1', name: 'Viejo', lines: {}, media: {} };
  H.ensureAccountShape(old);
  assert.deepEqual(old.services, []);
  assert.deepEqual(old.profile, { photo: '', birthday: '', phone: '', allergies: [] });
});

test('pines del mapa: solo ACTIVE con pin de abordaje registrado', () => {
  const acc = H.createPartnerAccount({ id: 'acc-pin', name: 'Rebeca Arizmendi', whatsapp: '7441234567' });
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].answers = {
    serviceName: 'LED YATELIN', dock: 'Malecón', capacity: '15',
    schedule: 'L M X J V S D · 10:00–19:00', scheduleDays: 'L M X J V S D',
    scheduleFrom: '10:00', scheduleTo: '19:00',
    pinLat: '16.848100', pinLng: '-99.903200'
  };
  assert.deepEqual(H.mapPins([acc]), []); // DRAFT no aparece en el mapa
  acc.lines['mar-tours'].status = 'PENDING_REVIEW';
  assert.deepEqual(H.mapPins([acc]), []); // en revisión tampoco
  acc.lines['mar-tours'].status = 'ACTIVE';
  const pins = H.mapPins([acc]);
  assert.equal(pins.length, 1);
  assert.equal(pins[0].name, 'LED YATELIN');
  assert.equal(pins[0].lat, 16.8481);
  assert.equal(pins[0].lng, -99.9032);
  assert.equal(pins[0].schedule, 'L M X J V S D · 10:00–19:00');
});
