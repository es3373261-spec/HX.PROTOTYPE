const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '../public/styles.css'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');

function sliceBetween(start, end) {
  const a = app.indexOf(start);
  const b = app.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, `segmento ${start} .. ${end}`);
  return app.slice(a, b);
}

test('cambiar modo: una sola llamada y solo dentro de Cuenta/perfil', () => {
  assert.equal((app.match(/hxModeSwitchHtml\(/g) || []).length, 2); // definición + Cuenta
  assert.equal((app.match(/modeHintHtml\(/g) || []).length, 2); // definición + Cuenta
  const account = sliceBetween("if (state.screen === 'account')", "} else if (['auth'");
  assert.match(account, /modeHintHtml\(\)/);
  assert.match(account, /hxModeSwitchHtml\(\)/);
  assert.match(account, /Apariencia/);
  assert.match(account, /Ver mi perfil|Ocultar mi perfil/);
  assert.match(account, /Favoritos/);

  const switchFn = sliceBetween('function hxModeSwitchHtml()', 'function hxProfileHtml');
  assert.match(switchFn, /if \(state\.screen !== 'account'\) return '';/);
  const hintFn = sliceBetween('function modeHintHtml()', '// ===== Staff:');
  assert.match(hintFn, /if \(state\.screen !== 'account'\) return '';/);
});

test('cambiar modo: ausente en mapa, Taxi, Servicios, Wallet, Reservas, colaborador, conductor, staff y admin', () => {
  const operational = [
    sliceBetween('function servicesSheetHtml()', 'function taxiSheetHtml()'),
    sliceBetween('function taxiSheetHtml()', 'function walletSheetHtml()'),
    sliceBetween('function walletSheetHtml()', 'function renderHome(box)'),
    sliceBetween('function renderHome(box)', 'function renderAfterPhone()'),
    sliceBetween('const adminHeader = () =>', 'const header = (title, sub, showTitle)'),
    sliceBetween('const header = (title, sub, showTitle)', "if (state.screen === 'staff-invite'"),
    sliceBetween('const conductorView = `', 'const homeView = `'),
    sliceBetween('const homeView = `', 'box.innerHTML = `'),
  ].join('\n');
  assert.doesNotMatch(operational, /hxModeSwitchHtml|modeHintHtml|data-hx-mode-switch|data-profile-mode|Cambiar modo|hx-mode-hint/);
  assert.doesNotMatch(app, /hx-home-mode-row/);
  assert.doesNotMatch(css, /hx-home-mode-row/);
});

test('cambiar modo: avatar lleva a Cuenta, salir cierra menú y opciones son reales sin flechas', () => {
  const profileFn = sliceBetween('function hxProfileHtml', 'function boardingPointsListHtml');
  assert.doesNotMatch(profileFn, /hx-mode-menu|data-profile-mode|data-hx-mode-switch/);
  assert.match(app, /state\.accountViewMode = \{ explorer: 'Explorador', collaborator: 'Colaborador', driver: 'Conductor', staff: 'Staff', admin: 'Administrador' \}\[hxCurrentModeId\(\)\];\s+setScreen\('account'\);/);
  assert.match(app, /function setScreen\(scr\) \{\s+if \(scr !== 'account'\) state\.modeMenuOpen = false;/);

  const modesFn = sliceBetween('function hxCurrentModeId()', 'function hxModeSwitchHtml()');
  assert.match(modesFn, /state\.cloudIsAdmin[\s\S]*label: 'Explorador'[\s\S]*label: 'Administrador'/);
  assert.match(modesFn, /if \(isCollab\) modes\.push\(\{ id: 'collaborator', label: 'Colaborador'/);
  assert.match(modesFn, /staffMemberships[\s\S]*label: 'Staff'/);
  assert.match(modesFn, /hasDriverAccess\(acc\)[\s\S]*label: 'Conductor'/);
  assert.match(modesFn, /return modes\.length > 1 \? modes : \[\];/);

  const button = app.slice(app.indexOf('data-hx-mode-switch'), app.indexOf('data-hx-mode-switch') + 420);
  assert.doesNotMatch(button, /chevDown|ic\('swap'|↑|↓|⌄/);
  assert.match(css, /\.hx-mode-switch-btn \{[\s\S]*min-height: 44px/);
  assert.match(css, /\.hx-account-topbar \.hx-profile-menu\.hx-mode-menu \{[\s\S]*position: relative/);
  assert.match(index, /app\.js\?v=20261221g/);
  assert.match(index, /styles\.css\?v=20261221g/);
});
