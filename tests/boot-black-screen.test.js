const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Pantalla negra (Pedro 2026-12-28 tras desplegar 76200d6): el
// contenedor nacía vacío sobre fondo negro y cualquier fallo o
// tardanza de arranque se veía como pantalla negra muda. Ahora hay
// splash visible desde el HTML, watchdog de 8 s con Recargar si la
// app no pinta, y el primer render protegido con aviso.
const PUB = path.join(__dirname, '..', 'public');
const indexHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');

test('boot: splash visible en el HTML, nunca contenedor vacío en negro', () => {
  assert.match(indexHtml, /id="hx-boot-splash"/);
  assert.match(indexHtml, /Cargando…/);
});

test('boot: watchdog pinta aviso con Recargar si la app no pintó', () => {
  const m = indexHtml.match(/window\.__hxBootWatchdog = setTimeout\(function \(\) \{[\s\S]*?\}, 8000\);/);
  assert.ok(m, 'watchdog presente en index');
  const host = { innerHTML: '<div id="hx-boot-splash"></div>' };
  let timerFn = null;
  const sandbox = {
    window: {},
    document: { getElementById: (id) => (id === 'phone-native' ? host : { id }) },
    setTimeout: (fn) => { timerFn = fn; return 1; },
  };
  sandbox.window = sandbox;
  vm.runInNewContext(m[0], sandbox);
  assert.equal(typeof timerFn, 'function');
  timerFn();
  assert.match(host.innerHTML, /Recargar/);
  assert.match(host.innerHTML, /no terminó de cargar/);
});

test('boot: watchdog no toca la app si ya pintó (splash reemplazado)', () => {
  const m = indexHtml.match(/window\.__hxBootWatchdog = setTimeout\(function \(\) \{[\s\S]*?\}, 8000\);/);
  const host = { innerHTML: '<nav>Explorar</nav>' };
  let timerFn = null;
  const sandbox = {
    document: { getElementById: (id) => (id === 'phone-native' ? host : null) },
    setTimeout: (fn) => { timerFn = fn; return 1; },
  };
  sandbox.window = sandbox;
  vm.runInNewContext(m[0], sandbox);
  timerFn();
  assert.equal(host.innerHTML, '<nav>Explorar</nav>');
});

test('boot: primer render protegido y watchdog cancelado al pintar', () => {
  assert.match(appSrc, /try \{\s*renderPhones\(\);\s*if \(window\.__hxBootWatchdog\)/);
  assert.match(appSrc, /Algo no cargó en este dispositivo/);
});
