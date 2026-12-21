'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const C = require('../public/hx-cloud.js');

const POINTS = [
  { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
  { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
];
let seq = 0;
function owner() {
  seq += 1;
  const acc = H.createPartnerAccount({ id: 'vessel-' + seq, email: 'rebeca' + seq + '@example.com', name: 'Rebeca Arizmendi' });
  acc.whatsapp = '7441234567';
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  H.setLineBoardingPoints(acc, 'mar-tours', POINTS);
  const added = H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF',
    price: 3000, unit: 'por hora', cap: '15', from: '09:00', to: '18:00',
    days: H.WEEK_DAYS.slice(), boardingPoints: POINTS,
    media: [{ kind: 'image', src: 'https://example.com/sea-wolf.jpg', name: 'sea-wolf.jpg' }] });
  assert.equal(added.ok, true);
  return { acc, svc: added.service };
}

test('cuenta de colaborador separada: nombre y contacto bastan', () => {
  const { acc } = owner();
  assert.equal(H.collaboratorAccountStatus(acc).complete, true);
  const bare = H.createPartnerAccount({ id: 'bare-1', email: '', name: '' });
  assert.equal(H.collaboratorAccountStatus(bare).complete, false);
  assert.equal(H.serviceModuleFor('mar-tours').addLabel, 'Agregar embarcación');
});

test('una embarcación ofrece varias actividades con precio propio', () => {
  const { acc, svc } = owner();
  assert.equal(H.addServiceActivity(acc, svc.id, { name: 'Fondo de cristal', price: 350, cap: '15' }).ok, true);
  assert.equal(H.addServiceActivity(acc, svc.id, { name: 'Pesca deportiva', price: 4500, unit: 'por hora' }).ok, true);
  const card = H.publicServiceCards([acc]).find(c => c.id === svc.id);
  assert.deepEqual(card.activities.map(a => a.name), ['Fondo de cristal', 'Pesca deportiva']);
  assert.equal(card.activities[1].price, 4500);
});

test('agregar más embarcaciones: registros independientes', () => {
  const { acc } = owner();
  const second = H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'LED YATELIN',
    price: 2500, unit: 'por hora', cap: '15', from: '09:00', to: '18:00',
    days: H.WEEK_DAYS.slice(), boardingPoints: POINTS });
  assert.equal(second.ok, true);
  assert.equal(acc.services.filter(s => s.categoryId === 'mar-tours').length, 2);
  assert.notEqual(second.service.id, acc.services[0].id);
});

test('asientos por evento: cupo, venta y límite', () => {
  const { acc, svc } = owner();
  const res = H.addSeatOffer(acc, svc.id, { title: 'Año Nuevo · pirotecnia',
    date: '2026-12-31', time: '22:00', seatsTotal: 40, price: 800 });
  assert.equal(res.ok, true);
  assert.equal(H.seatOfferAvailability(res.offer).available, 40);
  assert.equal(H.reserveSeats(acc, svc.id, res.offer.id, 6).available, 34);
  assert.equal(H.reserveSeats(acc, svc.id, res.offer.id, 35).ok, false);
  assert.equal(H.reserveSeats(acc, svc.id, res.offer.id, 34).available, 0);
});

test('abordaje editado con igual completitud sobrevive la fusión nube/local', () => {
  const { acc, svc } = owner();
  const cloud = JSON.parse(JSON.stringify(acc));
  cloud.lines['mar-tours'].answersUpdatedAt = new Date(Date.now() - 60000).toISOString();
  // Edición local posterior: mismo número de puntos completos, otro pin/nombre.
  const edited = POINTS.map(p => ({ ...p }));
  edited[0] = { ...edited[0], label: 'Puerto Marqués · muelle nuevo', lat: 16.82, lng: -99.84 };
  H.setLineBoardingPoints(acc, 'mar-tours', edited);
  acc.services[0].boardingPoints = edited;
  acc.services[0].name = 'SEA WOLF renovado';
  acc.services[0].updatedAt = new Date(Date.now() + 60000).toISOString();
  cloud.services[0].updatedAt = new Date(Date.now() - 60000).toISOString();
  const merged = C.mergeLocalIntoCloud(cloud, acc);
  assert.equal(merged.lines['mar-tours'].answers.boardingPoints[0].label, 'Puerto Marqués · muelle nuevo');
  assert.equal(merged.services[0].boardingPoints[0].lat, 16.82);
  assert.equal(merged.services[0].name, 'SEA WOLF renovado');
  assert.ok(merged.services[0].media.some(m => (m.src || m.url || '').includes('sea-wolf.jpg')));
});

test('modo solo en perfil y sin flecha en el botón de modo', () => {
  const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
  assert.equal((app.match(/hxModeSwitchHtml\(/g) || []).length, 2); // definición + perfil
  assert.ok(!app.includes("hx-home-mode-row"));
  const btn = app.slice(app.indexOf('data-hx-mode-switch'), app.indexOf('data-hx-mode-switch') + 400);
  assert.ok(!btn.includes('chevDown'));
  assert.ok(app.includes('Agregar embarcación'));
  assert.ok(app.includes('data-add-activity'));
  assert.ok(app.includes('data-add-seat-offer'));
});
