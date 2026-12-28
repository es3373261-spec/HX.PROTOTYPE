const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Encabezado de Cuenta compacto (Pedro 2026-12-28): una fila, flecha
// a la izquierda, título «Cuenta» centrado, campana y modo a la derecha.
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const account = app.slice(app.indexOf("if (state.screen === 'account')"),
  app.indexOf("document.getElementById('acc-verify-email')"));

test('Cuenta: encabezado con flecha, título centrado y modo, antes de los avisos', () => {
  const header = account.slice(account.indexOf('hx-account-header'),
    account.indexOf('notificationsPanelHtml'));
  assert.ok(header.length > 0, 'encabezado existe antes de los avisos');
  const order = [
    header.indexOf('id="account-back-btn"'),
    header.indexOf('>Cuenta</h1>'),
    header.indexOf("hxBellHtml('cuenta')"),
    header.indexOf('hxModeSwitchHtml()'),
  ];
  assert.ok(order.every(i => i >= 0), 'flecha, título, campana y modo presentes');
  assert.deepEqual(order, [...order].sort((a, b) => a - b), 'izquierda, centro, derecha');
  assert.match(header, /aria-label="Volver a Explorar"/);
  assert.match(header, /ic\('arrowLeft'/);
  // Título una sola vez en la pantalla.
  assert.equal((account.match(/>Cuenta<\/h1>/g) || []).length, 1);
});

test('Cuenta: flecha regresa a Explorar y cierra menús', () => {
  assert.match(app, /getElementById\('account-back-btn'\)\?\.addEventListener\('click', \(\) => \{\s+state\.modeMenuOpen = false;[\s\S]*?setScreen\('home'\);/);
});

test('Cuenta: botón de modo único en encabezado, fuera de la tarjeta de perfil', () => {
  assert.equal((app.match(/hxModeSwitchHtml\(\)/g) || []).length, 2, 'definición + una sola llamada');
  const card = account.slice(account.indexOf('hx-account-card'),
    account.indexOf('>Actividad</div>'));
  assert.ok(!card.includes('hxModeSwitchHtml'), 'sin duplicar en la tarjeta');
  assert.ok(!card.includes('data-hx-mode-switch'), 'sin botón de modo en la tarjeta');
  assert.match(card, /Apariencia/, 'la tarjeta conserva Apariencia');
  // Sigue viviendo solo en Cuenta.
  const switchFn = app.slice(app.indexOf('function hxModeSwitchHtml()'),
    app.indexOf('function hxProfileHtml'));
  assert.match(switchFn, /if \(state\.screen !== 'account'\) return '';/);
});

test('Cuenta: encabezado compacto fijo, flecha 44px y menú flotante', () => {
  assert.match(css, /\.hx-account-header \{[\s\S]*?position: sticky;[\s\S]*?min-height: 56px;/);
  assert.match(css, /\.hx-account-back \{[\s\S]*?width: 44px;[\s\S]*?height: 44px;[\s\S]*?border-radius: 50%;/);
  assert.match(css, /\.lg-night \.hx-account-back \{/);
  assert.match(css, /\.hx-account-title \{[\s\S]*?left: 50%;[\s\S]*?text-align: center;/);
  // El menú flota: abrirlo ya no infla el encabezado a media pantalla.
  assert.match(css, /\.hx-account-header \.hx-profile-menu\.hx-mode-menu \{[\s\S]*?position: absolute;/);
  assert.doesNotMatch(css, /hx-account-topbar/);
  assert.doesNotMatch(app, /hx-account-topbar/);
});
