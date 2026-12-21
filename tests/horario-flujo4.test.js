const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');

test('horario: 12:00–12:00 sin confirmar no publica 24 horas', () => {
  assert.equal(H.scheduleText({ days: ['L'], from: '12:00', to: '12:00' }), 'L · horario por confirmar');
  assert.equal(H.lineScheduleText({ scheduleDays: 'L M', scheduleFrom: '12:00', scheduleTo: '12:00' }),
    'L M · horario por confirmar');
  // Texto heredado de Milk Shake sin confirmación guardada.
  assert.equal(H.lineScheduleText({ schedule: 'L M X J V S D · 24 horas' }),
    'L M X J V S D · horario por confirmar');
});

test('horario: confirmado sí muestra 24 horas; normal intacto', () => {
  assert.equal(H.scheduleText({ days: ['L'], from: '12:00', to: '12:00', open24: true }), 'L · 24 horas');
  assert.equal(H.lineScheduleText({ scheduleDays: 'L', scheduleFrom: '12:00', scheduleTo: '12:00', schedule24Confirmed: 'si' }),
    'L · 24 horas');
  assert.equal(H.scheduleText({ days: ['L'], from: '09:00', to: '18:00' }), 'L · 09:00–18:00');
  assert.equal(H.lineScheduleText({ scheduleDays: 'L', scheduleFrom: '09:00', scheduleTo: '18:00' }), 'L · 09:00–18:00');
});

test('horario: tarjeta pública ACTIVE sin confirmar dice por confirmar', () => {
  const acc = H.createPartnerAccount({ name: 'Enrique Iglesias', email: 'e@example.com', whatsapp: '7440000000' });
  H.addServiceLine(acc, 'mesas-clubes');
  acc.lines['mesas-clubes'].status = 'ACTIVE';
  acc.lines['mesas-clubes'].answers = { businessName: 'Milk Shake', zone: 'Zócalo', schedule: 'L M X J V S D · 24 horas' };
  const card = H.publicServiceCards([acc])[0];
  assert.match(card.schedule, /horario por confirmar/);
  assert.doesNotMatch(card.schedule, /24 horas/);
});

test('flujo 4: checklist completo vs faltante', () => {
  const acc = H.createPartnerAccount({ name: 'Rebeca', email: 'r@example.com', whatsapp: '7440000000' });
  H.addServiceLine(acc, 'mar-tours');
  const line = acc.lines['mar-tours'];
  let check = H.adminChecklist(acc, { kind: 'line', categoryId: 'mar-tours', line });
  assert.equal(check.complete, false);
  assert.ok(check.missing.length > 0);
  line.answers = { serviceName: 'LED YATELIN', dock: 'Malecón', capacity: '15', schedule: 'L · 10:00–18:00', scheduleDays: 'L', scheduleFrom: '10:00', scheduleTo: '18:00', pinLat: '16.815', pinLng: '-99.835', boardingPoints: [
    { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
    { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
  ] };
  line.evidence = { boatPhotos: 'a.jpg', registration: 'm.jpg', insurance: 's.jpg' };
  acc.media['mar-tours'] = [{ kind: 'image', dataUrl: 'data:,', name: 'a.jpg' }];
  acc.services.push({ id: 's1', categoryId: 'mar-tours', price: 3000 });
  check = H.adminChecklist(acc, { kind: 'line', categoryId: 'mar-tours', line });
  assert.equal(check.complete, true, check.missing.join(', '));
});

test('flujo 4: Pendientes es la entrada y aceptar con faltante exige motivo', () => {
  assert.match(app, /adminSection: 'pendientes'/);
  assert.match(app, /Checklist del expediente/);
  assert.match(app, /Precio final al explorador/);
  assert.match(app, /accept-incomplete/);
  assert.match(app, /¿Abres 24 horas\?/);
  assert.doesNotMatch(app, /confirm\(|alert\(|prompt\(/);
});
