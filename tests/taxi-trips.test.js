const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const H = require('../public/hype-services.js');
const app = fs.readFileSync(__dirname + '/../public/app.js', 'utf8');
const cloud = fs.readFileSync(__dirname + '/../public/hx-cloud.js', 'utf8');
const rules = fs.readFileSync(__dirname + '/../firestore.rules', 'utf8');

const trip = () => H.buildTripRequest({
  explorerUid: 'exp1', explorerName: 'Explorador', serviceType: 'HYPE GO',
  originText: 'Zócalo', destText: 'Caleta',
  originCoords: { lat: 16.85, lng: -99.90 }, destCoords: { lat: 16.83, lng: -99.92 },
  people: 2, now: 1000
});
const driver = { online: true, lineActive: true, serviceType: 'HYPE GO' };

test('solicitud de viaje sin precio inventado y estado inicial', () => {
  const t = trip();
  assert.equal(t.status, 'SOLICITADO');
  assert.equal(t.driverUid, '');
  assert.equal('price' in t, false);
  assert.equal(t.fare, null);
  assert.equal(t.commissionPct, 5);
  assert.equal(t.commissionAmount, null);
  assert.equal(t.finalPrice, null);
  assert.equal(t.fareStatus, 'por-confirmar');
  assert.equal(t.requestExpiresAt, t.createdAt + 15000);
});

test('transiciones de estados del viaje', () => {
  assert.equal(H.canTripTransition('SOLICITADO', 'EN_CAMINO'), true);
  assert.equal(H.canTripTransition('EN_CAMINO', 'LLEGO'), true);
  assert.equal(H.canTripTransition('LLEGO', 'EN_VIAJE'), true);
  assert.equal(H.canTripTransition('EN_VIAJE', 'COMPLETADO'), true);
  assert.equal(H.canTripTransition('SOLICITADO', 'COMPLETADO'), false);
  assert.equal(H.canTripTransition('COMPLETADO', 'CANCELADO'), false);
});

test('privacidad: solo explorador, asignado, admin o conductor elegible lee', () => {
  const t = trip();
  assert.equal(H.canReadTrip({ uid: 'exp1' }, t, null), true);
  assert.equal(H.canReadTrip({ uid: 'otro' }, t, null), false);
  assert.equal(H.canReadTrip({ uid: 'drv1' }, t, driver), true);
  assert.equal(H.canReadTrip({ uid: 'drv1' }, t, { ...driver, online: false }), false);
  assert.equal(H.canReadTrip({ uid: 'drv1' }, t, { ...driver, lineActive: false }), false);
  assert.equal(H.canReadTrip({ uid: 'drv1' }, t, { ...driver, serviceType: 'HYPE CONFORT' }), false);
  assert.equal(H.canReadTrip({ uid: 'drv2' }, { ...t, requestedDriverUid: 'drv1' }, driver), false);
  assert.equal(H.canReadTrip({ uid: 'drv1' }, { ...t, rejectedBy: ['drv1'] }, driver), false);
  assert.equal(H.canReadTrip({ uid: 'admin', isAdmin: true }, t, null), true);
  assert.equal(H.canReadTrip(null, t, driver), false);
});

test('doble aceptación bloqueada en lógica y transacción', () => {
  const t = trip();
  assert.equal(H.canAcceptTrip({ uid: 'drv1' }, t, driver), true);
  assert.equal(H.canAcceptTrip({ uid: 'drv2' }, { ...t, status: 'EN_CAMINO', driverUid: 'drv1' }, driver), false);
  assert.match(cloud, /runTransaction/);
  assert.match(cloud, /trip\.status !== 'SOLICITADO' \|\| trip\.driverUid/);
  assert.match(rules, /resource\.data\.driverUid == ''/);
});

test('distancia y ETA con posiciones conocidas; sin datos no inventa', () => {
  const eta = H.tripEta({ lat: 16.85, lng: -99.90 }, { lat: 16.86, lng: -99.90 });
  assert.ok(Math.abs(eta.km - 1.112) < 0.02, String(eta.km));
  assert.equal(eta.etaMin, 3);
  assert.match(eta.text, /1\.1 km/);
  assert.equal(H.tripEta(null, { lat: 16.86, lng: -99.90 }).km, null);
  assert.equal(H.tripEta(null, null).text, 'Calculando…');
});

test('flujo en app y reglas: notificación, aceptación, estados y ubicación', () => {
  assert.match(app, /subscribeDriverTrips/);
  assert.match(app, /Nueva solicitud/);
  assert.match(app, /Aceptar viaje/);
  assert.match(app, /publishTripLocation/);
  assert.match(app, /Tu taxi viene en camino|tripStatusLabel/);
  assert.match(rules, /match \/trips\/\{tripId\}/);
  assert.match(rules, /eligibleDriver/);
  assert.match(rules, /lineActive\(request\.auth\.uid, 'movilidad'\)/);
});
