const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const app = fs.readFileSync('public/app.js', 'utf8');
const css = fs.readFileSync('public/styles.css', 'utf8');
const index = fs.readFileSync('public/index.html', 'utf8');

test('assets unificados: styles y app misma versión (sin CSS viejo en caché)', () => {
  const versions = [...index.matchAll(/\?v=(2026\d+[a-z])/g)].map(m => m[1]);
  assert.ok(versions.length >= 10);
  assert.equal(new Set(versions).size, 1, versions.join(','));
});

test('Servicios Cover Flow: vacío honesto sin botón taxi repetido ni nombre duplicado', () => {
  assert.doesNotMatch(app, /data-open-taxi[^>]*>Pedir HYPE TAXI/);
  assert.match(app, /: 'Sin oferta activa'\}<\/span>/);
  assert.match(css, /\.hx-cover-sheet \{/);
  assert.match(css, /\.cf-slide\.is-current \.cf-flip/);
});

test('sin checkbox nativo: control liquid glass hx-check con aria-checked', () => {
  assert.doesNotMatch(app, /type="checkbox"/);
  assert.match(app, /class="hx-check/);
  assert.match(css, /\.hx-check\.is-on/);
});

test('reacción liquid glass y Taxi píldora como la barra de navegación', () => {
  assert.match(css, /\.hx-taxi-fab \{[^}]*border-radius: 999px/s);
  assert.match(css, /\.lg-pill-active:active/);
  assert.match(css, /\.hx-bottom-nav-btn:active, \.hx-taxi-fab:active/);
  assert.match(app, /hx-taxi-fab-label">Taxi/);
});

test('vacío honesto con CSS propio y checkout sin barra global encima', () => {
  assert.match(css, /\.hx-empty-action \{ display: grid/);
  assert.match(app, /if \(state\.screen !== 'checkout'\) \{\s+box\.insertAdjacentHTML\('beforeend', hxChromeHtml\(\)\)/);
});

test('Explorar sin nombres de zonas y Taxi a la derecha sobre Aura en flujo', () => {
  assert.doesNotMatch(app, /hx-zone-labels/);
  assert.doesNotMatch(css, /hx-zone-labels/);
  assert.match(app, /hx-taxi-row[^>]*><button id="taxi-fab"/);
  assert.match(css, /\.hx-taxi-row \{ display: flex; justify-content: flex-end; margin-bottom: 8px; \}/);
  assert.doesNotMatch(css, /\.hx-taxi-fab \{[^}]*position: absolute/s);
  assert.match(css, /\.hx-taxi-fab \{[^}]*backdrop-filter: blur\(30px\) saturate\(165%\)/s);
});
