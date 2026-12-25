const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');
const BOARDING_POINTS = [
    { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
    { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
  ];

function ownerWithYacht(activatedAt) {
  const acc = H.createPartnerAccount({ id: 'owner1', name: 'Rebeca Concierge', email: 'r@x.mx' });
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  acc.lines['mar-tours'].activatedAt = activatedAt || '';
  const { service } = H.addService(acc, {
    categoryId: 'mar-tours', type: 'Yates', name: 'Yate Rebeca',
    price: 3000, unit: 'por hora', boardingPoints: BOARDING_POINTS
  });
  return { acc, service };
}

test('comisión por defecto Maestro: 5% primeros 30 días, 10% desde el día 31', () => {
  const activated = '2026-12-01T12:00:00';
  assert.equal(H.defaultCommissionPct(activated, '2026-12-15T12:00:00'), 5);
  assert.equal(H.defaultCommissionPct(activated, '2026-12-30T12:00:00'), 5);
  assert.equal(H.defaultCommissionPct(activated, '2026-12-31T12:00:00'), 10);
  assert.equal(H.defaultCommissionPct('', '2026-12-15T12:00:00'), 10);
  const bd = H.priceBreakdown(3000, { activatedAt: activated }, '2026-12-15T12:00:00');
  assert.deepEqual(bd, { reportPrice: 3000, commissionPct: 5, commissionAmount: 150, finalPrice: 3150 });
});

test('comisión manual de admin manda sobre la automática; explorador ve precio final', () => {
  const { acc, service } = ownerWithYacht(new Date().toISOString());
  let card = H.publicServiceCards([acc])[0];
  assert.equal(card.reportPrice, 3000);
  assert.equal(card.commissionPct, 5);
  assert.equal(card.price, 3150);
  assert.equal(card.finalPrice, 3150);
  assert.equal(H.setServiceCommission(acc, service.id, 20).ok, true);
  card = H.publicServiceCards([acc])[0];
  assert.equal(card.commissionPct, 20);
  assert.equal(card.commissionAmount, 600);
  assert.equal(card.finalPrice, 3600);
  assert.equal(H.setServiceCommission(acc, service.id, 150).ok, false);
  // Vacío = vuelve a automática.
  assert.equal(H.setServiceCommission(acc, service.id, '').ok, true);
  assert.equal(H.publicServiceCards([acc])[0].commissionPct, 5);
});

test('pase guarda precio a reportar, comisión, final y método de pago', () => {
  const { acc } = ownerWithYacht(new Date().toISOString());
  const explorer = H.createPartnerAccount({ id: 'exp1', name: 'Pedro', email: 'p@x.mx' });
  const registry = [acc, explorer];
  const card = H.publicServiceCards(registry)[0];
  const bad = H.createPass(registry, 'exp1', card, { paymentMethod: 'cheque' });
  assert.equal(bad.ok, false);
  const res = H.createPass(registry, 'exp1', card, { paymentMethod: 'efectivo' });
  assert.equal(res.ok, true);
  assert.equal(res.pass.reportPrice, 3000);
  assert.equal(res.pass.commissionPct, 5);
  assert.equal(res.pass.commissionAmount, 150);
  assert.equal(res.pass.finalPrice, 3150);
  assert.equal(res.pass.price, 3150);
  assert.equal(res.pass.paymentMethod, 'efectivo');
});

test('analítica real: reservas de hoy, desglose por método y lo más reservado', () => {
  const { acc } = ownerWithYacht(new Date().toISOString());
  const explorer = H.createPartnerAccount({ id: 'exp1', name: 'Pedro', email: 'p@x.mx' });
  const registry = [acc, explorer];
  const empty = H.collaboratorAnalytics(registry, 'owner1');
  assert.equal(empty.todayCount, 0);
  assert.equal(empty.totalReport, 0);
  assert.deepEqual(empty.byService, []);
  const card = H.publicServiceCards(registry)[0];
  const p1 = H.createPass(registry, 'exp1', card, { paymentMethod: 'efectivo' }).pass;
  const p2 = H.createPass(registry, 'exp1', card, { paymentMethod: 'tarjeta' }).pass;
  const old = H.createPass(registry, 'exp1', card, { paymentMethod: 'tarjeta' }).pass;
  [p1, p2, old].forEach(pass => { pass.decisionStatus = 'aceptada'; });
  old.createdAt = '2026-11-01T12:00:00';
  const a = H.collaboratorAnalytics(registry, 'owner1');
  assert.equal(a.todayCount, 2);
  assert.equal(a.totalReport, 9000);
  assert.equal(a.totalCommission, 450);
  assert.equal(a.totalFinal, 9450);
  assert.equal(a.net, 9000);
  assert.equal(a.byMethod.efectivo.count, 1);
  assert.equal(a.byMethod.efectivo.report, 3000);
  assert.equal(a.byMethod.tarjeta.count, 2);
  assert.equal(a.byService[0].name, 'Yate Rebeca');
  assert.equal(a.byService[0].count, 3);
  assert.equal(a.byDay[0].label, 'Hoy');
  assert.equal(a.byDay[0].passes.length, 2);
});

test('staff: agregar, duplicado, inválido y quitar; rol solo escaneo', () => {
  const { acc } = ownerWithYacht('');
  assert.equal(H.addStaff(acc, { name: 'Luis', email: 'luis@x.mx' }).ok, true);
  assert.equal(acc.staff[0].role, 'staff-escaneo');
  assert.equal(H.addStaff(acc, { name: 'Luis 2', email: 'luis@x.mx' }).ok, false);
  assert.equal(H.addStaff(acc, { name: 'Ana', whatsapp: '7441234567' }).ok, true);
  assert.equal(H.addStaff(acc, { name: 'Sin contacto' }).ok, false);
  assert.equal(H.addStaff(acc, { name: '', email: 'x@x.mx' }).ok, false);
  const id = acc.staff[0].id;
  assert.equal(H.removeStaff(acc, id).ok, true);
  assert.equal(acc.staff.length, 1);
  assert.equal(H.removeStaff(acc, id).ok, false);
});

test('checkout mesa+taxi crea 2 pases QR separados en el wallet', () => {
  const explorer = H.createPartnerAccount({ id: 'exp1', name: 'Pedro', email: 'p@x.mx' });
  const registry = [explorer];
  const res = H.createCheckoutPasses(registry, 'exp1', [
    { name: 'Cello at Banyan Tree', type: 'Restaurantes', categoryId: 'mesas-clubes',
      categoryTitle: 'Mesas y Clubes', reportPrice: 1000, unit: 'por mesa',
      schedule: 'Hoy · 11:00 p. m.', commissionPct: 0 },
    { name: 'Taxi / HX', type: 'HYPE GO', categoryId: 'movilidad',
      categoryTitle: 'HYPE TAXI', reportPrice: 213, unit: 'por viaje',
      schedule: 'Recogida 10:41 p. m.', commissionPct: 0 }
  ], { paymentMethod: 'tarjeta' });
  assert.equal(res.ok, true);
  assert.equal(res.passes.length, 2);
  assert.notEqual(res.passes[0].folio, res.passes[1].folio);
  assert.equal(explorer.passes.length, 2);
  assert.equal(explorer.passes[0].categoryId, 'mesas-clubes');
  assert.equal(explorer.passes[1].categoryId, 'movilidad');
  assert.equal(explorer.passes[0].paymentMethod, 'tarjeta');
  // Checkout heredado nace pendiente (etapa 5, 2026-12-25): sin aceptación
  // del colaborador el QR no da acceso.
  assert.equal(res.passes[0].decisionStatus, 'pendiente');
  assert.equal(res.passes[1].decisionStatus, 'pendiente');
  assert.equal(H.verifyPass(registry, H.passQrPayload(res.passes[0])).reason, 'pending');
  res.passes.forEach(pass => { pass.decisionStatus = 'aceptada'; });
  // Cada QR se verifica por separado; usado no reingresa.
  assert.equal(H.verifyPass(registry, H.passQrPayload(res.passes[0])).ok, true);
  assert.equal(H.verifyPass(registry, res.passes[0].folio).reason, 'used');
  assert.equal(H.verifyPass(registry, res.passes[1].folio).ok, true);
});

test('línea legacy: comisión admin y pausa del colaborador', () => {
  const acc = H.createPartnerAccount({ id: 'o9', name: 'Rebeca Concierge' });
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  acc.lines['mar-tours'].answers.serviceName = 'Yate Rebeca';
  assert.equal(H.setLineCommission(acc, 'mar-tours', 15).ok, true);
  let card = H.publicServiceCards([acc])[0];
  assert.equal(card.legacy, true);
  assert.equal(card.commissionPct, 15);
  assert.equal(card.finalPrice, null);
  assert.equal(H.setLinePaused(acc, 'mar-tours', true).ok, true);
  assert.equal(H.publicServiceCards([acc]).length, 0);
  assert.equal(H.setLinePaused(acc, 'mar-tours', false).ok, true);
  assert.equal(H.publicServiceCards([acc]).length, 1);
});
