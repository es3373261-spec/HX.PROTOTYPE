const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const C = require('../public/hx-cloud.js');

function restaurant(status) {
  const acc = H.createPartnerAccount({ name: 'Enrique Iglesias', email: 'e@x.mx' });
  H.addServiceLine(acc, 'mesas-clubes');
  acc.lines['mesas-clubes'].status = status;
  acc.lines['mesas-clubes'].answers = { businessName: 'Milk Shake', zone: 'Zócalo', schedule: 'L M X J V S D · 24 horas' };
  return acc;
}

test('platillos separados: CRUD y validación', () => {
  const acc = restaurant('PENDING_REVIEW');
  assert.equal(H.addMenuItem(acc, { name: '', price: 0 }).ok, false);
  const res = H.addMenuItem(acc, { name: 'Malteada', desc: 'Fresa', price: 120, category: 'Bebidas' });
  assert.equal(res.ok, true);
  assert.equal(H.updateMenuItem(acc, res.item.id, { name: 'Malteada grande', price: 150, category: 'Bebidas' }).ok, true);
  assert.equal(acc.menuItems[0].price, 150);
  assert.equal(H.removeMenuItem(acc, res.item.id).ok, true);
  assert.equal(acc.menuItems.length, 0);
});

test('platillos públicos solo con restaurante ACTIVE y foto de menú fuera de entrevista', () => {
  const acc = restaurant('PENDING_REVIEW');
  H.addMenuItem(acc, { name: 'Hamburguesa', price: 180, category: 'Platos fuertes' });
  assert.equal(H.publicMenuItems(acc).length, 0);
  acc.lines['mesas-clubes'].status = 'ACTIVE';
  assert.equal(H.publicMenuItems(acc).length, 1);
  const ev = H.CATEGORY_REQUIREMENTS['mesas-clubes'].evidence.map(([f]) => f);
  assert.ok(!ev.includes('menuPhoto'));
});

test('nube: menú privado del dueño y público solo ACTIVE', () => {
  const acc = restaurant('PENDING_REVIEW');
  H.addMenuItem(acc, { name: 'Hamburguesa', price: 180 });
  let docs = C.accountToCloudDocs(acc, { uid: 'u1' });
  assert.equal(docs.user.menuItems.length, 1);
  assert.equal(docs.ally.menuItems.length, 0);
  acc.lines['mesas-clubes'].status = 'ACTIVE';
  docs = C.accountToCloudDocs(acc, { uid: 'u1' });
  assert.equal(docs.ally.menuItems.length, 1);
  const back = C.cloudDocsToAccount('u1', docs);
  assert.equal(back.menuItems.length, 1);
});

test('entrevista usa mapa real y preserva scroll, sin coordenadas crudas', () => {
  const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
  assert.ok(app.includes('initMiniMap'));
  assert.ok(app.includes('data-scroll-keep="interview"'));
  assert.ok(!app.includes('Pin guardado · ${escHtml(line.answers.pinLat)}'));
  assert.ok(!app.includes('pinBounds'));
});
