'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const H = require('../public/hype-services.js');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');

const POINT1 = { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 };
const POINT2 = { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 };

function rebeca() {
  const acc = H.createPartnerAccount({ id: 'rebeca-partial', email: 'rebeca@example.com', name: 'Rebeca Arizmendi' });
  H.addServiceLine(acc, 'mar-tours');
  acc.lines['mar-tours'].status = 'ACTIVE';
  acc.lines['mar-tours'].answers.serviceName = 'LED YATELIN';
  return acc;
}

test('abordaje parcial: guardar avance sin precio y con un solo pin persiste', () => {
  const acc = rebeca();
  const input = { categoryId: 'mar-tours', type: 'Yates', name: 'LED YATELIN', price: 0,
    unit: 'por hora', cap: '15', boardingPoints: [POINT1, { id: 'boarding-2', label: '', zone: '', lat: null, lng: null }] };
  // Sin partial la validación total sigue rechazando (publicar exige todo).
  assert.equal(H.addService(acc, input).ok, false);
  const saved = H.addService(acc, input, { partial: true });
  assert.equal(saved.ok, true);
  assert.ok(saved.missing.some(m => /precio/.test(m)));
  assert.ok(saved.missing.some(m => /punto de abordaje 2/.test(m)));
  // El pin 1 quedó guardado en el servicio: salir y reingresar lo conserva.
  const stored = acc.services.find(s => s.id === saved.service.id);
  assert.equal(H.migrateBoardingPoints(stored)[0].lat, POINT1.lat);
  assert.equal(H.migrateBoardingPoints(stored)[0].label, 'Puerto Marqués');
  // Incompleto no se publica como tarjeta con precio falso; la línea
  // legacy ACTIVE sigue visible sin precio inventado.
  assert.equal(H.isPublishableService(stored), false);
  const cards = H.publicServiceCards([acc]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].legacy, true);
  assert.equal(cards[0].finalPrice, null);
  // Completar después: precio + punto 2 -> publicable.
  const done = H.updateService(acc, stored.id,
    { ...input, price: 3000, boardingPoints: [POINT1, POINT2] }, { partial: true });
  assert.equal(done.ok, true);
  assert.deepEqual(done.missing, []);
  assert.equal(H.isPublishableService(done.service), true);
  const publicCards = H.publicServiceCards([acc]);
  assert.equal(publicCards.length, 1);
  assert.equal(publicCards[0].legacy, false);
  assert.equal(publicCards[0].boardingPoints.length, 2);
});

test('Aura colaborador: barra de chat en panel y sin botón Aura en navegación', () => {
  assert.doesNotMatch(app, /id: 'collab:aura'/);
  assert.match(app, /function collabAuraBarHtml/);
  assert.match(app, /id="collab-aura-input"/);
  assert.match(app, /Cuéntale a Aura qué quieres cargar/);
  for (const action of ['embarcacion', 'precio', 'abordaje', 'actividad', 'asientos']) {
    assert.match(app, new RegExp("data-collab-aura-action|'" + action + "'"));
  }
  // Barra del colaborador: Panel/Servicios/Reservas/Ingresos/Staff
  for (const label of ['Panel', 'Servicios', 'Reservas', 'Ingresos', 'Staff']) {
    assert.match(app, new RegExp("label: '" + label + "'"));
  }
});

test('claro/oscuro y cerrar sesión solo en perfil', () => {
  assert.doesNotMatch(app, /data-hx-control="theme"/);
  assert.equal((app.match(/id="theme-toggle-btn"/g) || []).length, 1);
  assert.equal((app.match(/>Cerrar sesión<\/button>/g) || []).length, 1);
  assert.match(app, /id="acc-logout"[^>]*>Cerrar sesión<\/button>/);
});

test('abordaje se autoguardada al capturar y precio sin placeholder engañoso', () => {
  assert.match(app, /Autoguardado del abordaje/);
  assert.match(app, /placeholder="Ej\. 3000"/);
  assert.doesNotMatch(app, /placeholder="3000"/);
  assert.match(app, /Puedes guardar el avance aunque falte precio o un punto de abordaje/);
});
