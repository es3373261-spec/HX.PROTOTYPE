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
function owner(extra) {
  const acc = H.createPartnerAccount({ id: 'owner-1', email: 'dueno@example.com', name: 'Operadora' });
  acc.whatsapp = '7441234567';
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  H.setLineBoardingPoints(acc, 'mar-tours', POINTS);
  const added = H.addService(acc, { categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF',
    price: 3000, unit: 'por hora', cap: '15', from: '09:00', to: '18:00',
    days: H.WEEK_DAYS.slice(), boardingPoints: POINTS, ...(extra || {}) });
  assert.equal(added.ok, true);
  return { acc, svc: added.service };
}

test('disponibilidad por fecha: ofertas menos pases reales, vacío honesto', () => {
  const { acc, svc } = owner();
  assert.deepEqual(H.availabilityByDate(svc, []), []);
  const offer = H.addSeatOffer(acc, svc.id, { title: 'Año Nuevo', date: '2026-12-31',
    time: '22:00', seatsTotal: 10, price: 800 }).offer;
  const passes = [
    { folio: 'HX-1', serviceId: svc.id, seatOfferId: offer.id, status: 'Activo',
      decisionStatus: 'aceptada', booking: { date: '2026-12-31', people: 4 } },
    { folio: 'HX-2', serviceId: svc.id, status: 'Activo',
      decisionStatus: 'aceptada', booking: { date: '2026-12-31', people: 2 } },
    { folio: 'HX-3', serviceId: svc.id, status: 'Cancelado',
      decisionStatus: 'rechazada', booking: { date: '2026-12-31', people: 3 } },
    { folio: 'HX-4', serviceId: 'otro', status: 'Activo',
      decisionStatus: 'aceptada', booking: { date: '2026-12-31', people: 5 } }
  ];
  const [row] = H.availabilityByDate(svc, passes);
  assert.equal(row.occupied, 6);
  assert.equal(row.available, 4);
  assert.equal(row.soldOut, false);
  const card = H.publicServiceCards([acc, { id: 'exp', passes, services: [], lines: {} }])
    .find(c => c.id === svc.id);
  assert.equal(card.availability[0].available, 4);
});

test('ficha: inclusiones y cancelación capturadas; sin captura, por confirmar', () => {
  const { acc, svc } = owner({ inclusions: 'chaleco, guía, bebidas',
    cancellationPolicy: 'Cancelación gratis hasta 3 días antes' });
  const card = H.publicServiceCards([acc]).find(c => c.id === svc.id);
  assert.deepEqual(card.inclusions, ['chaleco', 'guía', 'bebidas']);
  assert.equal(card.cancellationPolicy, 'Cancelación gratis hasta 3 días antes');
  const bare = owner();
  const bareCard = H.publicServiceCards([bare.acc]).find(c => c.id === bare.svc.id);
  assert.deepEqual(bareCard.inclusions, []);
  assert.equal(bareCard.cancellationPolicy, '');
  const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
  assert.match(app, /Inclusiones por confirmar/);
  assert.match(app, /Política de cancelación por confirmar/);
  assert.match(app, /draft-inclusions/);
  assert.match(app, /draft-cancellation/);
});

test('reseña solo tras escaneo: pase usado propio, una por folio', () => {
  const { acc, svc } = owner();
  const explorer = H.createPartnerAccount({ id: 'exp-1', email: 'e@example.com', name: 'Explorador' });
  const card = H.publicServiceCards([acc]).find(c => c.id === svc.id);
  const res = H.createPass([acc, explorer], 'exp-1', card,
    { paymentMethod: 'efectivo', boardingPointId: 'boarding-1',
      booking: { date: '2026-12-31', time: '22:00', people: 2 } });
  assert.equal(res.ok, true);
  const pass = res.pass;
  assert.equal(H.createReview(explorer, pass, { stars: 5 }).ok, false);
  pass.decisionStatus = 'aceptada';
  assert.equal(H.createReview(explorer, pass, { stars: 5 }).ok, false);
  pass.status = 'Usado'; pass.usedAt = new Date().toISOString();
  assert.equal(H.canReviewPass(pass, 'otro'), false);
  assert.equal(H.createReview(explorer, pass, { stars: 9 }).ok, false);
  const ok = H.createReview(explorer, pass, { stars: 5, text: 'Gran paseo' });
  assert.equal(ok.ok, true);
  assert.equal(H.createReview(explorer, pass, { stars: 1 }).ok, false);
  const withReview = H.publicServiceCards([acc, explorer]).find(c => c.id === svc.id);
  assert.equal(withReview.reviewSummary.count, 1);
  assert.equal(withReview.reviewSummary.average, 5);
  assert.match(withReview.reviewSummary.label, /reseña verificada/);
});

test('nube y reglas: reseña bajo el aliado, lectura solo línea ACTIVE', () => {
  const explorer = H.createPartnerAccount({ id: 'exp-1', email: 'e@example.com', name: 'Explorador' });
  explorer.reviews = [{ folio: 'HX-9', serviceId: 'svc-1', ownerId: 'owner-1',
    explorerId: 'exp-1', categoryId: 'mar-tours', stars: 4, text: 'Bien', createdAt: '2026-12-31' }];
  const docs = C.accountToCloudDocs(explorer, { uid: 'exp-1' });
  assert.equal(docs.reviews[0].explorerUid, 'exp-1');
  const catalog = C.catalogAccountsFromDocs([{ uid: 'owner-1', ally: { name: 'Operadora' },
    lines: { 'mar-tours': { status: 'ACTIVE', answersPublic: {} } }, services: {}, media: [],
    reviews: docs.reviews }]);
  assert.equal(catalog[0]._publicReviews.length, 1);
  const rules = fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8');
  assert.match(rules, /match \/reviews\/\{folio\}/);
  assert.match(rules, /lineActive\(uid, resource\.data\.categoryId\)/);
  assert.match(rules, /reviewPass\(\)\.status == 'Usado'/);
  assert.match(rules, /allow update: if false;/);
});
