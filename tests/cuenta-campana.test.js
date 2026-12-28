const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Cuenta compacta + campana de notificaciones (Pedro 2026-12-28):
// la sección se desplegaba muy grande y no había botón campana para
// ver todas las notificaciones.
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const account = app.slice(app.indexOf("if (state.screen === 'account')"),
  app.indexOf("document.getElementById('acc-verify-email')"));

test('campana SVG liquid glass con conteo en Cuenta y Explorar, sin punto en avatar', () => {
  assert.match(app, /function hxBellHtml\(context\)/);
  assert.match(app, /data-hx-bell class="hx-bell-btn"/);
  assert.match(app, /ic\('bell', 'w-5 h-5'\)/);
  assert.match(app, /class="hx-bell-badge"/);
  assert.match(account, /hxBellHtml\('cuenta'\)/);
  const explore = app.slice(app.indexOf('uiLayer.innerHTML = `'), app.indexOf('syncMap(mapCanvas);'));
  assert.match(explore, /hxBellHtml\('explorar'\)/);
  assert.match(explore, /notificationsPanelHtml\('explorar'\)/);
  const profileFn = app.slice(app.indexOf('function hxProfileHtml'), app.indexOf('function hxNotifications'));
  assert.doesNotMatch(profileFn, /hx-cloud-dot|cloudHasIssue/);
  assert.match(css, /\.hx-bell-btn \{[\s\S]*?width: 44px; height: 44px;/);
  assert.match(css, /\.lg-night \.hx-bell-btn \{/);
  assert.match(css, /\.hx-bell-badge \{[\s\S]*?background: #f59e0b;/);
});

test('panel reúne reserva pendiente, guardado con Reintentar y avisos de estado', () => {
  const fn = app.slice(app.indexOf('function hxNotifications(context)'),
    app.indexOf('function hxBellHtml'));
  assert.match(fn, /kind: 'guardado'[\s\S]*?data-cloud-retry[^>]*>Reintentar</);
  assert.match(fn, /kind: 'reserva'[\s\S]*?data-live-open="wallet"[^>]*>Ver pase</);
  assert.match(fn, /data-live-dismiss=/);
  assert.match(fn, /kind: 'viaje'[\s\S]*?Ver viaje</);
  assert.match(fn, /kind: 'estado'[\s\S]*?data-notif-dismiss=/);
  // Interruptores respetados; guardado siempre en Cuenta.
  assert.match(fn, /context === 'cuenta' \|\| prefs\.guardado/);
  assert.match(fn, /prefs\.reservas/);
  assert.match(fn, /prefs\.viajes/);
  const panel = app.slice(app.indexOf('function notificationsPanelHtml'),
    app.indexOf('function boardingPointsListHtml'));
  assert.match(panel, /Sin notificaciones por ahora\./);
  assert.match(panel, /data-notif-close/);
});

test('campana abre/cierra, fuera y Escape cierran, acciones enlazadas', () => {
  assert.match(app, /\[data-hx-bell\][\s\S]*?state\.notificationsOpen = !state\.notificationsOpen/);
  assert.match(app, /\[data-notif-close\]/);
  assert.match(app, /\[data-notif-dismiss\][\s\S]*?state\[b\.dataset\.notifDismiss\] = ''/);
  assert.match(app, /\[data-notif-admin\][\s\S]*?state\.adminSection = 'pendientes'/);
  assert.match(app, /e\.key === 'Escape' && \(state\.modeMenuOpen \|\| state\.notificationsOpen\)/);
  // Reintentar y Ver pase reutilizan los handlers existentes.
  assert.match(app, /\[data-cloud-retry\][\s\S]*?retryCloudSave/);
  assert.match(app, /\[data-live-open\]/);
});

test('Cuenta compacta: sin tarjetas grandes de aviso y tarjetas densas', () => {
  assert.doesNotMatch(account, /\$\{liveStatusHtml\(\)\}/);
  assert.doesNotMatch(account, /cloudStatusHtml\('cuenta'\)/);
  assert.match(css, /\.hx-account-screen > \* \+ \* \{ margin-top: 8px !important; \}/);
  assert.match(css, /\.hx-account-screen \.lg-float-card \{ padding: 12px 14px; \}/);
  assert.match(css, /\.hx-notif-panel \{[\s\S]*?max-height: 46vh; overflow-y: auto;/);
  // Modo cerrado por defecto: solo se abre al tocarlo.
  assert.match(app, /notificationsOpen: false/);
  assert.match(app, /const menu = state\.modeMenuOpen \?/);
});
