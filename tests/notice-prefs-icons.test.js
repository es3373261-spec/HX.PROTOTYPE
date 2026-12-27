// Avisos configurables + guardado solo de cambios + icono de la app
// (Pedro 2026-12-27: puntos naranjas «sin sentido» y favicon solo «H»).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../public/hx-cloud.js');
const H = require('../public/hype-services.js');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'public/app.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');

function acc(id, name) {
  const a = H.createPartnerAccount({ name, email: id + '@ejemplo.mx' });
  a.id = id; a._existsInCloud = true;
  return a;
}
function fakeDb(failIds) {
  const writes = [];
  return { writes,
    batch() { const ops = []; return {
      set(ref) { ops.push(ref.path); },
      async commit() {
        const bad = ops.find(p => failIds.some(id => p.includes(id)));
        if (bad) throw new Error('permission-denied ' + bad);
        writes.push(...ops);
      } }; },
    collection(name) { return { doc(id) { return {
      path: name + '/' + id,
      collection(sub) { return { doc(sid) { return { path: name + '/' + id + '/' + sub + '/' + sid }; },
        async get() { return { forEach: () => {} }; } }; },
      async set() { if (failIds.some(x => id.includes(x))) throw new Error('permission-denied pass'); writes.push(name + '/' + id); },
      async update() {}, async delete() {}
    }; } }; }
  };
}
function setupCloud(failIds) {
  C.cloud.enabled = true; C.cloud.isAdmin = true;
  C.cloud.user = { uid: 'uid-admin' };
  C.cloud.db = fakeDb(failIds || []);
  C.cloud.savedHashes = {}; C.cloud.pendingSave = null; C.cloud.lastSaveGetter = null;
  return C.cloud;
}

test('huella estable y plan: admin solo guarda cuentas cambiadas', () => {
  const mine = acc('uid-admin', 'Pedro');
  const other = acc('uid-rebeca', 'Rebeca');
  assert.equal(C.accountSaveHash(mine), C.accountSaveHash(mine));
  const hashes = { 'uid-admin': C.accountSaveHash(mine), 'uid-rebeca': C.accountSaveHash(other) };
  assert.deepEqual(C.accountsChanged([mine, other], 'uid-admin', true, hashes), []);
  other.name = 'Rebeca Arizmendi';
  assert.deepEqual(C.accountsChanged([mine, other], 'uid-admin', true, hashes).map(a => a.id), ['uid-rebeca']);
});

test('cuenta ajena sin cambios no se re-sube; rechazo ajeno no marca error global', async () => {
  const cloud = setupCloud(['uid-rebeca']);
  const mine = acc('uid-admin', 'Pedro');
  const other = acc('uid-rebeca', 'Rebeca');
  cloud.savedHashes = { 'uid-admin': C.accountSaveHash(mine), 'uid-rebeca': C.accountSaveHash(other) };
  // Sin cambios: ni una escritura, aunque la ajena sería rechazada.
  let res = await cloud.flushSave.call(cloud);
  cloud.pendingSave = () => [mine, other];
  res = await cloud.flushSave();
  assert.equal(res.ok, true);
  assert.equal(cloud.db.writes.length, 0);
  // Cambio ajeno rechazado + cambio propio bueno: propio persiste, sin error global.
  other.name = 'Rebeca Arizmendi'; mine.name = 'Pedro Salgado';
  cloud.pendingSave = () => [mine, other];
  res = await cloud.flushSave();
  assert.equal(res.ok, true);
  assert.equal(cloud.status, 'guardado');
  assert.equal(cloud.lastForeignSaveErrors.length, 1);
  assert.ok(cloud.db.writes.some(p => p.includes('uid-admin')));
});

test('fallo en la cuenta propia sí marca error-guardado y reintenta', async () => {
  const cloud = setupCloud(['uid-admin']);
  const mine = acc('uid-admin', 'Pedro');
  cloud.pendingSave = () => [mine];
  const res = await cloud.flushSave();
  assert.equal(res.ok, false);
  assert.equal(cloud.status, 'error-guardado');
  assert.ok(cloud.pendingSave, 'queda pendiente para Reintentar');
});

test('pase propio rechazado no se marca sincronizado (reserva Milk Shake)', async () => {
  const cloud = setupCloud(['HX-MILK1']);
  const mine = acc('uid-admin', 'Pedro');
  mine.passes.push({ id: 'p1', folio: 'HX-MILK1', ownerId: 'uid-milk', explorerId: 'uid-admin',
    name: 'Milk Shake', status: 'Activo', decisionStatus: 'pendiente' });
  await assert.rejects(() => cloud.saveAccount(mine));
  assert.notEqual(mine.passes[0]._cloudSynced, true);
});

test('interruptores de avisos: persistentes y con tarjeta siempre en Cuenta', () => {
  assert.match(app, /hx_notice_prefs_v1/);
  for (const key of ['reservas', 'viajes', 'guardado']) {
    assert.match(app, new RegExp(`noticeSwitchHtml\\('${key}'`));
  }
  assert.match(app, /role="switch" aria-checked=/);
  assert.match(app, /data-notice-pref/);
  // Guardado apagado: sin tarjeta fuera de Cuenta, con tarjeta en Cuenta.
  assert.match(app, /context !== 'cuenta' && !noticePrefs\(\)\.guardado/);
  assert.match(app, /cloudStatusHtml\('cuenta'\)/);
  assert.match(app, /cloudStatusHtml\('wallet'\)/);
  // Punto del avatar y banners según interruptor.
  assert.match(app, /cloudHasIssue\(\) && noticePrefs\(\)\.guardado/);
  assert.match(app, /live\.kind === 'reserva' && noticePrefs\(\)\.reservas/);
  assert.match(app, /live\.kind === 'viaje' && noticePrefs\(\)\.viajes/);
  // El permiso del navegador se conserva, distinguido de los interruptores.
  assert.match(app, /data-enable-notifications/);
  assert.match(app, /Avisos fuera de la app/);
});

test('favicon, apple-touch y manifest con icono HYPE en negro', () => {
  assert.match(index, /rel="icon" type="image\/svg\+xml" href="\/icons\/icon\.svg/);
  assert.match(index, /rel="apple-touch-icon" href="\/icons\/icon\.svg/);
  assert.match(index, /rel="manifest" href="\/manifest\.webmanifest/);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.name, 'HYPE XPERIENCE');
  assert.equal(manifest.theme_color, '#000000');
  assert.equal(manifest.background_color, '#000000');
  assert.equal(manifest.display, 'standalone');
  for (const icon of manifest.icons) {
    assert.ok(icon.src.startsWith('/icons/'), 'ruta absoluta');
    const svg = fs.readFileSync(path.join(root, 'public', icon.src), 'utf8');
    assert.match(svg, /HYPE/);
    assert.match(svg, /XPERIENCE/);
    assert.match(svg, /#000000/);
    assert.ok(svg.length < 10000, 'icono ligero');
  }
});
