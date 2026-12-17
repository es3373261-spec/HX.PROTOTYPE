const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');

// Fixture tipo menú Milk Shake (nombres/precios conocidos solo como prueba,
// no son datos sembrados en la app).
const OCR_TEXT = [
  'MENU',
  'HAMBURGUESAS',
  'Hamburguesa Clasica ........ $189',
  'Hamburguesa BBQ 199.00',
  'Hot Dog Especial $169',
  'COMBOS Y SNACKS',
  'Combo Familiar $289',
  'Palomitas de Pollo',
  'Papas Fritas',
  'MALTEADAS CLASICAS',
  'Malteada de Fresa $99',
  'Malteada de Oreo S119',
  'POSTRES',
  'Sundae de Fresa $119',
  'Tel 744 000 0000'
].join('\n');

test('parser OCR detecta platillo, precio y categoría por sección', () => {
  const items = H.parseMenuOcrText(OCR_TEXT);
  const byName = Object.fromEntries(items.map(i => [i.name, i]));
  assert.equal(byName['Hamburguesa Clasica'].price, 189);
  assert.equal(byName['Hamburguesa Clasica'].category, 'Platos fuertes');
  assert.equal(byName['Hamburguesa BBQ'].price, 199);
  assert.equal(byName['Combo Familiar'].price, 289);
  assert.equal(byName['Malteada de Fresa'].category, 'Bebidas');
  assert.equal(byName['Malteada de Oreo'].price, 119); // OCR confunde $ con S
  assert.equal(byName['Sundae de Fresa'].category, 'Postres');
  assert.ok(!items.some(i => /Tel/.test(i.name)));
});

test('sin precio queda por confirmar, nunca se inventa', () => {
  const items = H.parseMenuOcrText(OCR_TEXT);
  const palomitas = items.find(i => i.name === 'Palomitas de Pollo');
  assert.ok(palomitas);
  assert.equal(palomitas.price, 0);
  assert.equal(palomitas.needsConfirm, true);
});

test('texto vacío o ruido no produce platillos', () => {
  assert.deepEqual(H.parseMenuOcrText(''), []);
  assert.deepEqual(H.parseMenuOcrText('*** --- ...'), []);
});

test('importar no duplica por nombre normalizado y reporta omitidos', () => {
  const account = { menuItems: [{ id: 'x', name: 'Malteada de Fresa', price: 99, category: 'Bebidas', available: true }] };
  const items = H.parseMenuOcrText(OCR_TEXT);
  const res = H.importMenuItems(account, items);
  assert.equal(res.skippedDuplicates, 1);
  assert.equal(res.skippedInvalid, 2); // Palomitas y Papas sin precio
  assert.ok(res.added >= 6);
  assert.equal(account.menuItems.filter(m => H.normalizeDishName(m.name) === 'malteada de fresa').length, 1);
  // Segunda importación del mismo lote: todo duplicado o inválido, nada nuevo.
  const again = H.importMenuItems(account, items);
  assert.equal(again.added, 0);
});
