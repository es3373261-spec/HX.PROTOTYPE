const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Pantalla negra (Pedro 2026-12-28 tras desplegar 76200d6): el
// contenedor nacía vacío sobre fondo negro y cualquier fallo o
// tardanza de arranque se veía como pantalla negra muda. Ahora hay
// splash visible desde el HTML, watchdog de 15 s con Recargar y diagnóstico si la
// app no pinta, y el primer render protegido con aviso.
const PUB = path.join(__dirname, '..', 'public');
const indexHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');

test('boot: splash visible en el HTML, nunca contenedor vacío en negro', () => {
  assert.match(indexHtml, /id="hx-boot-splash"/);
  assert.match(indexHtml, /Cargando…/);
});

test('boot: watchdog pinta aviso con Recargar si la app no pintó', () => {
  const m = indexHtml.match(/window\.__hxBootWatchdog = setTimeout\(function \(\) \{[\s\S]*?\}, 10000\);/);
  assert.ok(m, 'watchdog presente en index');
  const host = { innerHTML: '<div id="hx-boot-splash"></div>' };
  let timerFn = null;
  const sandbox = {
    window: {},
    document: { getElementById: (id) => (id === 'phone-native' ? host : { id }) },
    setTimeout: (fn) => { timerFn = fn; return 1; },
  };
  sandbox.window = sandbox; sandbox.__hxPainted = false;
  vm.runInNewContext(m[0], sandbox);
  assert.equal(typeof timerFn, 'function');
  timerFn();
  assert.match(host.innerHTML, /Recargar/);
  assert.match(host.innerHTML, /no terminó de cargar/);
  assert.match(host.innerHTML, /sin pintar en 10 s/, 'diagnóstico copiable en el aviso');
  assert.match(host.innerHTML, /mapbox:/);
  assert.match(host.innerHTML, /firebase:/);
});

test('boot: watchdog no toca la app si ya pintó (splash reemplazado)', () => {
  const m = indexHtml.match(/window\.__hxBootWatchdog = setTimeout\(function \(\) \{[\s\S]*?\}, 10000\);/);
  const host = { innerHTML: '<nav>Explorar</nav>' };
  let timerFn = null;
  const sandbox = {
    document: { getElementById: (id) => (id === 'phone-native' ? host : null) },
    setTimeout: (fn) => { timerFn = fn; return 1; },
  };
  sandbox.window = sandbox; sandbox.__hxPainted = true;
  vm.runInNewContext(m[0], sandbox);
  timerFn();
  assert.equal(host.innerHTML, '<nav>Explorar</nav>');
});

test('boot: primer render protegido, reintento saneado y error copiable', () => {
  assert.match(appSrc, /try \{\s*renderPhones\(\);\s*hxMarkPainted\(\);/);
  assert.match(appSrc, /sanitizeStateForBoot\(\);\s*renderPhones\(\);/, 'reintenta saneando por pieza antes de avisar');
  assert.match(appSrc, /Algo no cargó en este dispositivo/);
  assert.match(appSrc, /escHtml\(window\.__hxBootError\)/, 'el aviso muestra el error real copiable');
});

test('boot: ningún CDN bloquea el pintado base (splash sin red)', () => {
  assert.match(indexHtml, /<script async src="https:\/\/api\.mapbox\.com[^"]*mapbox-gl\.js"/, 'Mapbox async');
  assert.match(indexHtml, /<script defer src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, 'Tailwind diferido');
  assert.doesNotMatch(indexHtml, /gstatic\.com\/firebasejs/, 'Firebase CDN fuera del camino crítico');
  const watchdogAt = indexHtml.indexOf('__hxBootWatchdog');
  const mapboxAt = indexHtml.indexOf('mapbox-gl.js');
  assert.ok(watchdogAt > -1 && watchdogAt < mapboxAt, 'watchdog corre antes que cualquier CDN');
});
