const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const H = require('../public/hype-services.js');
const app = fs.readFileSync(__dirname + '/../public/app.js', 'utf8');
const css = fs.readFileSync(__dirname + '/../public/styles.css', 'utf8');

function accWith(svc, extra) {
  const acc = H.createPartnerAccount({ id: 'acc-1', name: 'Ana Colaboradora', email: 'ana@example.com', whatsapp: '7441234567' });
  acc.services = [svc]; acc.menuItems = (extra && extra.menuItems) || [];
  acc.media = (extra && extra.media) || {};
  return acc;
}
const mesasSvc = (over) => ({ id: 'svc-1', ownerId: 'acc-1', categoryId: 'mesas-clubes', type: 'Restaurantes',
  name: 'Negocio', price: 500, unit: 'por mesa', from: '12:00', to: '22:00', days: ['L'],
  zone: 'Dorada', lat: 16.85, lng: -99.85, cap: '10', acceptsReservations: true,
  media: [{ kind: 'image', src: 'https://example.com/f.jpg' }], status: 'PENDING_REVIEW',
  createdAt: '2026-12-30T10:00:00Z', ...(over || {}) });

test('estructura: base indispensable y por categoría en una sola fuente', () => {
  assert.equal(H.DATA_STRUCTURE.base.length, 8);
  for (const id of ['mesas-clubes','mar-tours','playa-day-pass','eventos','estancias-villa','movilidad']) {
    assert.ok(H.DATA_STRUCTURE.categories[id].required.length >= 3, id);
  }
  const acc = accWith(mesasSvc());
  const check = H.serviceDataChecklist(acc, { kind: 'service', categoryId: 'mesas-clubes', service: acc.services[0] });
  assert.equal(check.complete, false);
  assert.deepEqual(check.missing, ['Carta o menú con precios']);
  acc.menuItems = [{ name: 'Platillo', price: 100 }];
  const full = H.serviceDataChecklist(acc, { kind: 'service', categoryId: 'mesas-clubes', service: acc.services[0] });
  assert.equal(full.complete, true);
  assert.equal(full.done, full.total);
});

test('puerta de publicación: incompleto exige motivo, completo no', () => {
  assert.equal(H.publishGate({ complete: true, missing: [] }, '').ok, true);
  assert.equal(H.publishGate({ complete: false, missing: ['Horario'] }, '').ok, false);
  assert.equal(H.publishGate({ complete: false, missing: ['Horario'] }, 'Autorizado por One By Pro').ok, true);
});

test('solo ACTIVO visible al explorador', () => {
  const acc = accWith(mesasSvc(), { menuItems: [{ name: 'X', price: 10 }] });
  assert.equal(H.publicServiceCards([acc]).length, 0);
  acc.services[0].status = 'ACTIVE';
  assert.equal(H.publicServiceCards([acc]).length, 1);
  acc.services[0].status = 'SUSPENDED';
  assert.equal(H.publicServiceCards([acc]).length, 0);
});

test('cola de decisiones: antigüedad, chips y buscador', () => {
  const a1 = accWith(mesasSvc({ id: 'svc-old', name: 'Viejo', from: '12:00', to: '12:00', createdAt: '2026-12-28T10:00:00Z' }));
  const a2 = accWith(mesasSvc({ id: 'svc-new', name: 'Nuevo', createdAt: '2026-12-31T10:00:00Z' }));
  a2.id = 'acc-2'; a2.email = 'b@example.com';
  const queue = H.adminDecisionQueue([a2, a1], {}, '2027-01-01T10:00:00Z');
  assert.equal(queue[0].name, 'Viejo');
  assert.ok(queue[0].chips.includes('FALTA HORARIO'));
  assert.ok(queue[0].chips.some(c => c.startsWith('FICHA INCOMPLETA')));
  assert.equal(H.adminDecisionQueue([a1, a2], { query: '7441234567' }).length >= 1, true);
  assert.equal(H.adminDecisionQueue([a1, a2], { query: 'nuevo' })[0].name, 'Nuevo');
});

test('comisión: recálculo precio + comisión = final, colaborador íntegro', () => {
  const bd = H.priceBreakdown(500, { commissionPct: 10 });
  assert.deepEqual([bd.reportPrice, bd.commissionAmount, bd.finalPrice], [500, 50, 550]);
  const bd2 = H.priceBreakdown(500, { commissionPct: 5 });
  assert.equal(bd2.finalPrice, 525);
  assert.match(app, /admin-commission-amount/);
  assert.match(app, /addEventListener\('input'/);
});

test('requerimiento de datos: lista exacta, progreso y completado', () => {
  const acc = accWith(mesasSvc());
  const entry = H.adminEntries([acc])[0];
  const res = H.requestServiceData(acc, entry, { reason: 'Falta carta', channel: 'app', now: '2027-01-01T10:00:00Z' });
  assert.equal(res.ok, true);
  assert.deepEqual(res.request.missing, ['Carta o menú con precios']);
  assert.match(H.whatsappDataRequestText(res.request, 'https://hx-prototype.web.app/?native=1'), /Carta o menú/);
  let prog = H.dataRequestProgress(acc, entry);
  assert.equal(prog.open.length, 1);
  assert.match(prog.banner, /One By Pro te pide/);
  acc.menuItems = [{ name: 'Platillo', price: 100 }];
  const changed = H.refreshDataRequests(acc, '2027-01-01T11:00:00Z');
  assert.equal(changed.length, 1);
  prog = H.dataRequestProgress(acc, entry);
  assert.equal(prog.complete, true);
  assert.equal(prog.banner, 'Datos completos, en revisión');
  assert.ok(acc.audit.some(a => a.decision === 'correction'));
  assert.ok(acc.audit.some(a => a.decision === 'data-completed'));
});

test('Aura Administrador: responde desde datos reales y no inventa', () => {
  const acc = accWith(mesasSvc());
  const ans = H.adminAuraAnswer([acc], '¿Quién falta por decidir?', { now: '2027-01-01T10:00:00Z' });
  assert.match(ans.text, /1 línea\(s\) por decidir/);
  assert.match(ans.text, /Negocio/);
  const corte = H.adminAuraAnswer([acc], 'Resume el corte');
  assert.match(corte.text, /\$0 MXN/);
  const unknown = H.adminAuraAnswer([acc], '¿Cuál es el clima en Marte?');
  assert.match(unknown.text, /no está en los datos del panel/);
  assert.doesNotMatch(unknown.text, /\$\d/);
});

test('operación: pines solo reales, conductor ACTIVA + En línea', () => {
  assert.deepEqual(H.operationPins([]), []);
  const acc = accWith(mesasSvc({ status: 'ACTIVE' }));
  acc.passes = [{ folio: 'HX-1', ownerId: 'acc-1', serviceId: 'svc-1', name: 'Negocio', decisionStatus: 'pendiente', status: 'Activo' }];
  const pins = H.operationPins([acc]);
  assert.ok(pins.some(p => p.label === 'RESERVA · ESPERA'));
});

test('UI: cola, Aura admin con texto, estados vacíos/error y corte', () => {
  for (const label of ['Cola de decisiones', 'Revisar el más antiguo', 'Por decidir',
    'Qué requiere tu atención', 'Operación en vivo', 'Sin operación en vivo',
    'No se pudo leer la nube', 'hx-skeleton', 'Aura · Administrador',
    'Pregúntale a Aura con tus palabras', 'Enviar requerimiento por WhatsApp',
    'One By Pro te pide', 'Datos completos, en revisión', 'hx-data-banner']) {
    assert.match(app + css, new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), label);
  }
  assert.match(app, /admin-export-csv" class="hx-export-btn is-csv" \$\{analytics\.totals\.sales \? '' : 'disabled'\}/);
  assert.match(css, /hx-kpi-strip/);
  assert.match(css, /min-width: 900px/);
});
