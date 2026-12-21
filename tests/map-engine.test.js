const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

test('mapa usa Mapbox GL con fallback MapLibre, sin Leaflet', () => {
  const html = read('public/index.html');
  const app = read('public/app.js');
  assert.match(html, /api\.mapbox\.com\/mapbox-gl-js/);
  assert.doesNotMatch(html, /maplibre-gl[^"']*\.(?:js|css)/);
  assert.match(app, /loadMapLibre/);
  assert.match(app, /maplibre-gl@4\.7\.1\/dist\/maplibre-gl\.js/);
  assert.match(html, /mapbox-config\.js/);
  assert.doesNotMatch(html + app, /leaflet/i);
  assert.match(app, /window\.mapboxgl/);
  assert.match(app, /window\.maplibregl/);
  assert.match(app, /mapbox:\/\/styles\/mapbox\/dark-v11/);
  assert.match(app, /dark-matter-gl-style/);
});

test('token Mapbox: solo público pk. o vacío, nunca secreto sk.', () => {
  const config = read('public/mapbox-config.js');
  const match = config.match(/HX_MAPBOX_TOKEN\s*=\s*"([^"]*)"/);
  assert.ok(match, 'HX_MAPBOX_TOKEN debe estar definido');
  const token = match[1].trim();
  assert.ok(token === '' || token.startsWith('pk.'), 'el token debe ser público (pk.) o vacío');
  const all = ['public/app.js', 'public/index.html', 'public/mapbox-config.js']
    .map(read).join('\n');
  assert.doesNotMatch(all, /sk\.(live|test)_|sk\.eyJ/);
});
