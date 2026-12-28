// Etapa 4 Web Full Stack (2026-12-27): un rechazo de lectura en vivo ya
// no se traga en silencio. Cada escucha rechazada marca error-lectura
// (punto ámbar en avatar, tarjeta con Reintentar solo en Cuenta/Wallet)
// y se limpia solo con la primera lectura buena o al desuscribir.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../public/hx-cloud.js');
const F = require('../public/hx-features.js');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const cloudSrc = fs.readFileSync(path.join(__dirname, '..', 'public', 'hx-cloud.js'), 'utf8');

function fakeDb() {
  const listeners = [];
  const makeQuery = (collection) => ({
    collection,
    where() { return this; },
    onSnapshot(ok, err) {
      const entry = { collection, ok, err, active: true };
      listeners.push(entry);
      return () => { entry.active = false; };
    }
  });
  return { listeners, collection: (name) => makeQuery(name) };
}
function snapOf(rows) {
  return { forEach: (cb) => rows.forEach((r, i) => cb({ id: r.id || ('doc' + i), data: () => r })) };
}
function setup() {
  const db = fakeDb();
  const cloud = C.cloud;
  cloud.enabled = true;
  cloud.user = { uid: 'uid-1' };
  cloud.db = db;
  cloud.readErrors = {};
  cloud.readStatus = 'ok';
  cloud.readListeners = [];
  const seen = [];
  cloud.onReadStatus((s) => seen.push(s));
  return { cloud, db, seen };
}

const SUBSCRIBES = [
  ['conductores en el mapa', (cloud) => cloud.subscribeDriverLocations(() => {})],
  ['viajes del explorador', (cloud) => cloud.subscribeMyTrips(() => {})],
  ['pases de Wallet', (cloud) => cloud.subscribeMyPasses(() => {})],
  ['reservas emitidas al colaborador', (cloud) => cloud.subscribeIssuedPasses(() => {})]
];

for (const [name, subscribe] of SUBSCRIBES) {
  test(`lectura rechazada (${name}) marca error-lectura y la buena lo limpia`, () => {
    const { cloud, db, seen } = setup();
    const rows = [];
    subscribe(cloud);
    assert.equal(db.listeners.length, 1);
    db.listeners[0].err(new Error('permission-denied'));
    assert.equal(cloud.readStatus, 'error-lectura');
    db.listeners[0].ok(snapOf(rows));
    assert.equal(cloud.readStatus, 'ok');
    assert.deepEqual(seen, ['error-lectura', 'ok']);
  });
}

test('solicitudes al conductor: 3 escuchas, una rechazada basta para avisar', () => {
  const { cloud, db } = setup();
  const unsub = cloud.subscribeDriverTrips('HYPE GO', () => {});
  assert.equal(db.listeners.length, 3);
  db.listeners[1].err(new Error('permission-denied'));
  assert.equal(cloud.readStatus, 'error-lectura');
  // Las otras dos leen bien: el aviso sigue hasta que la caída se recupere.
  db.listeners[0].ok(snapOf([]));
  db.listeners[2].ok(snapOf([]));
  assert.equal(cloud.readStatus, 'error-lectura');
  db.listeners[1].ok(snapOf([]));
  assert.equal(cloud.readStatus, 'ok');
  unsub();
  assert.ok(db.listeners.every(l => !l.active));
});

test('desuscribir (reintento/cambio de cuenta) limpia el error de esa escucha', () => {
  const { cloud, db } = setup();
  const unsub = cloud.subscribeMyPasses(() => {});
  db.listeners[0].err(new Error('permission-denied'));
  assert.equal(cloud.readStatus, 'error-lectura');
  unsub();
  assert.equal(cloud.readStatus, 'ok');
  assert.equal(db.listeners[0].active, false);
});

test('ninguna escucha en vivo deja el error vacío en hx-cloud', () => {
  assert.doesNotMatch(cloudSrc, /onSnapshot\([\s\S]*?\}, \(\) => \{\}\);/);
  for (const key of ['driverLocations', 'myTrips', 'driverTrips-', 'myPasses', 'issuedPasses']) {
    assert.match(cloudSrc, new RegExp("this\\.watch\\('" + key));
  }
});

test('texto honesto de error de lectura', () => {
  assert.equal(F.connectionLabel('error-lectura'),
    'No se pudo leer la información de la nube. Lo que ves puede estar incompleto; toca Reintentar.');
});

test('aviso: conteo en campana, panel en Cuenta, tarjeta en Wallet, nunca sobre el mapa', () => {
  assert.match(app, /state\.cloudReadStatus === 'error-lectura'/);
  assert.match(app, /class="hx-bell-badge"/);
  assert.doesNotMatch(app, /class="hx-cloud-dot"/);
  const explore = app.slice(app.indexOf('uiLayer.innerHTML = `'), app.indexOf('syncMap(mapCanvas);'));
  assert.doesNotMatch(explore, /cloudStatusHtml\(/);
  const cuenta = app.slice(app.indexOf('function renderAfterScreens'), app.indexOf('hx-account-card'));
  assert.match(cuenta, /notificationsPanelHtml\('cuenta'\)/);
  const wallet = app.slice(app.indexOf('function walletSectionHtml()'), app.indexOf('function walletSheetHtml()'));
  assert.match(wallet, /cloudStatusHtml\('wallet'\)/);
});

test('Reintentar vuelve a suscribir las escuchas en vivo', () => {
  const retry = app.slice(app.indexOf('async function retryCloudSave()'), app.indexOf('async function cloudSignOut()'));
  assert.match(retry, /cloudReadStatus === 'error-lectura'/);
  assert.match(retry, /subscribeDriverLocationsLive\(\)/);
  assert.match(retry, /setupTripSubscriptions\(acc\)/);
  assert.match(app, /cloud\.onReadStatus/);
});
