const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'public/app.js'), 'utf8');

test('sin permiso no hay punto Tú ni lugar inventado', () => {
  assert.doesNotMatch(app, /DEFAULT_USER_COORDS|Tú · Hotel Princess|Tú · GPS actual/);
  assert.match(app, /userCoords: null/);
  assert.match(app, /state\.usingLiveGps && state\.userCoords/);
  assert.match(app, /state\.userCoords = null/);
});

test('con GPS real la etiqueta es exactamente Tú', () => {
  assert.match(app, /const USER_LOCATION_LABEL = 'Tú';/);
  assert.match(app, /\$\{USER_LOCATION_LABEL\}/);
  assert.doesNotMatch(app, /<span>Acapulco<\/span>/);
});

test('taxi marca A y B tocando el mapa real y colapsa la hoja', () => {
  assert.match(app, /mapState\.map\.on\('click'/);
  assert.match(app, /handleTaxiMapPick\(e\.lngLat\.lat, e\.lngLat\.lng\)/);
  assert.match(app, /taxiOriginCoords = \{ lat, lng \}/);
  assert.match(app, /taxiDestCoords = \{ lat, lng \}/);
  assert.match(app, /Toca el mapa para marcar el/);
  assert.match(app, /taxi-mark-cancel/);
  assert.match(app, /drawRouteLine\(buildCurvedFallbackCoords\(/);
});

test('Mapbox en entrevista, servicio y mapa principal', () => {
  assert.match(app, /data-int-pinmap/);
  assert.match(app, /data-draft-pinmap/);
  assert.match(app, /initMiniMap\(el/);
  assert.match(app, /provider\.name === 'mapbox'/);
});
