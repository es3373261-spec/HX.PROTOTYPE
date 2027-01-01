const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Correcciones del video de Pedro tras desplegar 4422ab7 (2026-12-28).
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const tail = css.slice(css.indexOf('Correcciones del video de Cuenta'));

test('1. título Cuenta completo: grid sin encimar campana ni modo', () => {
  assert.match(tail, /\.hx-account-header \{[^}]*grid-template-columns: auto minmax\(0, 1fr\) auto;/);
  assert.match(tail, /\.hx-account-title \{[^}]*position: static;[^}]*white-space: nowrap;/);
  assert.match(tail, /\.hx-account-header \.hx-mode-switch-btn \{[^}]*max-width: 132px;/);
});

test('2. conteo estable: avisos deduplicados por texto', () => {
  const fn = app.slice(app.indexOf('function hxNotifications(context)'),
    app.indexOf('function hxBellHtml'));
  assert.match(fn, /const seenNotice = new Set/);
  assert.match(fn, /if \(seenNotice\.has\(dedupeKey\)\) return;/);
});

test('3. espacio inferior para que la barra no tape contenido', () => {
  assert.match(tail, /\.hx-account-screen,[\s\S]*?padding-bottom: calc\(184px \+ env\(safe-area-inset-bottom/);
  assert.match(tail, /scroll-padding-bottom: calc\(184px/);
});

test('4. interruptores tamaño y material del sistema', () => {
  assert.match(tail, /\.hx-switch \{[^}]*width: 48px; height: 30px; min-height: 30px;/);
  assert.match(tail, /\.hx-switch-knob \{ left: 4px; width: 22px; height: 22px; \}/);
  assert.match(tail, /backdrop-filter: blur\(18px\) saturate\(165%\)/);
});

test('5. VAPID fuera de la vista del explorador y sin duplicar', () => {
  const fn = app.slice(app.indexOf('function hxNotifications(context)'),
    app.indexOf('function hxBellHtml'));
  assert.match(fn, /const isConfig = \/vapid\|firebase console\/i\.test\(clean\);/);
  assert.match(fn, /if \(isConfig && !isAdminModeActive\(\)\) return;/);
  assert.match(app, /res\.reason === 'falta-vapid' && !isAdminModeActive\(\)/);
  assert.match(app, /Las notificaciones fuera de la app aún no están disponibles\./);
  // En Cuenta el aviso vive solo en la campana, no también en Preferencias.
  assert.match(app, /\$\{compact && state\.notificationNotice \?/);
});

test('6. panel de notificaciones flotante, sin empujar la pantalla', () => {
  assert.match(tail, /\.hx-notif-panel \{[^}]*position: absolute;[^}]*z-index: 980;/);
  assert.match(app, /hx-notif-panel hx-notif-panel--\$\{context\}/);
});

test('7. tarjeta de perfil compacta y densa', () => {
  assert.match(app, /hx-account-card hx-profile-card/);
  assert.match(app, /class="hx-profile-name font-bold"/);
  assert.match(tail, /\.hx-profile-card \.avatar-cam-btn \{ width: 52px; height: 52px;/);
  assert.match(tail, /\.hx-profile-name \{[^}]*white-space: nowrap;[^}]*text-overflow: ellipsis;/);
});
