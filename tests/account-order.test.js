const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Reordenamiento de Cuenta aprobado por Pedro 2026-12-27: avisos,
// perfil, Actividad, Preferencias, staff discreto y Cerrar sesión al
// final; barra inferior sin destino falso en Cuenta.
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const account = app.slice(app.indexOf("if (state.screen === 'account')"),
  app.indexOf("document.getElementById('acc-verify-email')"));

test('Cuenta: orden avisos → perfil → Actividad → Preferencias → staff → Cerrar sesión', () => {
  const order = [
    account.indexOf("hxBellHtml('cuenta')"),
    account.indexOf("notificationsPanelHtml('cuenta')"),
    account.indexOf('hx-account-card'),
    account.indexOf('>Actividad</div>'),
    account.indexOf('>Preferencias</div>'),
    account.indexOf('¿Te invitaron como staff?'),
    account.indexOf('id="acc-logout"'),
  ];
  assert.ok(order.every(i => i >= 0), 'todas las secciones existen');
  assert.deepEqual(order, [...order].sort((a, b) => a - b), 'en el orden aprobado');
  // Cerrar sesión es el último control de la plantilla de Cuenta.
  assert.ok(account.indexOf('id="acc-logout"') > account.indexOf('Alergias alimentarias'));
  assert.ok(account.indexOf('id="acc-logout"') > account.indexOf('id="acc-collab-cta"'));
});

test('Cuenta: Actividad agrupa Favoritos y Reservar otra vez; Preferencias, Notificaciones y Alergias', () => {
  const actividad = account.slice(account.indexOf('>Actividad</div>'), account.indexOf('>Preferencias</div>'));
  assert.match(actividad, /favoritesHtml\(acc\)/);
  assert.match(actividad, /repeatHtml\(acc\)/);
  const prefs = account.slice(account.indexOf('>Preferencias</div>'), account.indexOf('¿Te invitaron como staff?'));
  assert.match(prefs, /notificationHtml\(false\)/);
  assert.match(prefs, /Alergias alimentarias/);
  assert.match(prefs, /allergy-other-toggle/);
});

test('Cuenta: Quitar foto vive dentro de Ver mi perfil, no en la tarjeta', () => {
  const card = account.slice(account.indexOf('hx-account-card'), account.indexOf('Mi perfil'));
  assert.ok(!card.includes('profile-photo-remove'), 'fuera de la tarjeta de perfil');
  const perfil = account.slice(account.indexOf('Datos personales'), account.indexOf('Datos de pago'));
  assert.match(perfil, /id="profile-photo-remove"[^>]*>Quitar foto<\/button>/);
  assert.match(app, /getElementById\('profile-photo-remove'\)/);
});

test('barra inferior: en Cuenta ningún destino se marca activo; Explorar/Servicios/Wallet sí', () => {
  const nav = app.slice(app.indexOf('function hxNavItems'), app.indexOf('function hxChromeHtml'));
  assert.ok(!nav.includes("if (active === 'cuenta'"), 'ya no se finge Explorar');
  assert.match(nav, /state\.screen === 'account'\) active = 'cuenta'/);
  assert.match(nav, /state\.walletOpen\) active = 'wallet'/);
  assert.match(nav, /state\.hxDrawerOpen\) active = 'servicios'/);
  // 'cuenta' no coincide con ningún activeId de la barra exploradora.
  const explorer = nav.slice(nav.lastIndexOf('return { active, items:'));
  assert.ok(!explorer.includes("activeId: 'cuenta'"));
});

test('texto humano de reservas anteriores y aviso de reserva sin truncar', () => {
  assert.ok(!app.includes('reserva(s) anterior(es)'));
  assert.match(app, /reserva anterior' : 'reservas anteriores'/);
  assert.match(app, /hx-live-compact hx-notice-wrap/);
  assert.match(css, /\.hx-notice-wrap \.hx-notice-text \{[^}]*white-space: normal/s);
});

test('cámara circular, objetivos 44px y espacio inferior de Cuenta', () => {
  assert.match(css, /\.hx-account-avatar-wrap \.cam-badge \{[^}]*aspect-ratio: 1/s);
  assert.match(css, /\.hx-notice-btn \{ min-height: 44px/);
  assert.match(css, /\.hx-account-screen \{ padding-bottom: calc\(156px/);
});

test('jerarquía: secundarias en cristal oscuro, principal blanca por tarjeta', () => {
  assert.match(app, /id="theme-toggle-btn" class="[^"]*lg-fab/);
  assert.match(app, /data-enable-notifications class="[^"]*lg-fab/);
  assert.match(app, /data-repeat-card="[^"]*" class="[^"]*lg-fab/);
  assert.match(account, /id="profile-toggle" class="[^"]*lg-pill-active/);
  assert.match(app, /data-cloud-retry class="hx-notice-btn lg-pill-active"/);
});
