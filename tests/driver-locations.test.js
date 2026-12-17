const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('../public/hype-services.js');

const NOW = 1_800_000_000_000;
const base = {
  uid: 'driver1', name: 'Guadalupe Tenorio', serviceType: 'HYPE GO',
  lat: 16.82, lng: -99.86, online: true, publicVisible: true, updatedAt: NOW - 5000
};

test('conductor en línea ACTIVE y fresco aparece como pin de taxi', () => {
  const pins = H.driverPins([base], NOW);
  assert.equal(pins.length, 1);
  assert.equal(pins[0].name, 'Guadalupe Tenorio');
  assert.equal(pins[0].serviceType, 'HYPE GO');
  assert.equal(pins[0].lat, 16.82);
});

test('fuera de línea, en revisión (no público) o posición vieja no se muestra', () => {
  assert.equal(H.driverPins([{ ...base, online: false }], NOW).length, 0);
  // Línea en revisión: se prepara, pero publicVisible false = no público.
  assert.equal(H.driverPins([{ ...base, publicVisible: false }], NOW).length, 0);
  assert.equal(H.driverPins([{ ...base, updatedAt: NOW - H.DRIVER_FRESH_MS - 1 }], NOW).length, 0);
  assert.equal(H.driverPins([{ ...base, lat: 0, lng: 0 }], NOW).length, 0);
  assert.equal(H.driverPins([], NOW).length, 0);
  assert.equal(H.driverPins(null, NOW).length, 0);
});

test('tipo de servicio inválido cae a HYPE GO', () => {
  const pins = H.driverPins([{ ...base, serviceType: 'OTRO' }], NOW);
  assert.equal(pins[0].serviceType, 'HYPE GO');
});
