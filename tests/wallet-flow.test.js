const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const F = require('../public/hx-features.js');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const styles = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');

test('wallet: color por categoría y estado corto del pase', () => {
  assert.equal(F.passCategoryColor('movilidad'), '#16a34a');
  assert.equal(F.passCategoryColor('mar-tours'), '#0891b2');
  assert.equal(F.passCategoryColor('mesas-clubes'), '#d97706');
  assert.equal(F.passCategoryColor('eventos'), '#7c3aed');
  assert.equal(F.passShortStatus({ status: 'Activo', decisionStatus: 'aceptada' }), 'ACTIVO');
  assert.equal(F.passShortStatus({ status: 'Activo', decisionStatus: 'pendiente' }), 'PENDIENTE');
  assert.equal(F.passShortStatus({ status: 'Usado', decisionStatus: 'aceptada' }), 'USADO');
  assert.equal(F.passShortStatus({ status: 'Cancelado', decisionStatus: 'aceptada' }), 'CANCELADO');
  assert.equal(F.passShortStatus({ status: 'Activo', decisionStatus: 'rechazada' }), 'RECHAZADO');
});

test('wallet: próximos e historial separan usados y rechazados', () => {
  assert.equal(F.passBucket({ status: 'Activo', decisionStatus: 'pendiente' }), 'proximos');
  assert.equal(F.passBucket({ status: 'Activo', decisionStatus: 'aceptada' }), 'proximos');
  assert.equal(F.passBucket({ status: 'Usado', decisionStatus: 'aceptada' }), 'historial');
  assert.equal(F.passBucket({ status: 'Cancelado', decisionStatus: 'aceptada' }), 'historial');
  assert.equal(F.passBucket({ status: 'Activo', decisionStatus: 'rechazada' }), 'historial');
});

test('wallet: sección completa, no hoja sobre el mapa', () => {
  assert.match(app, /function walletSectionHtml\(\)/);
  assert.match(app, /class="hx-wallet-section"/);
  assert.match(styles, /\.hx-wallet-section \{[^}]*position: absolute; inset: 0;/s);
  const section = app.slice(app.indexOf('function walletSectionHtml()'), app.indexOf('function walletSheetHtml()'));
  assert.doesNotMatch(section, /hx-sheet-wrap|bg-black\/35|justify-end/);
  assert.match(section, /data-wallet-tab="proximos"/);
  assert.match(section, /data-wallet-tab="historial"/);
});

test('wallet: pases contraídos en pila con expandir y contraer', () => {
  assert.match(app, /walletContracted: true/);
  assert.match(app, /Expandir pases/);
  assert.match(app, /Contraer pases/);
  assert.match(app, /data-wallet-expand=/);
  assert.match(app, /data-wallet-open-pass=/);
  assert.match(app, /id="wallet-contract-pass"/);
  assert.match(styles, /\.hx-wallet-strip \+ \.hx-wallet-strip[^}]*margin-top: -8px;/s);
});

test('wallet: pase liquid glass translúcido con perforación y QR en placa blanca', () => {
  assert.match(app, /hx-pass-ticket/);
  assert.match(app, /hx-pass-perf/);
  assert.match(app, /hx-pass-notch-l/);
  assert.match(styles, /\.hx-pass-top, \.hx-pass-perf, \.hx-pass-stub \{[^}]*backdrop-filter: blur\(30px\) saturate\(165%\)/s);
  assert.match(styles, /\.lg-day \.hx-pass-top/);
  assert.match(styles, /\.pass-qr-box \{[^}]*background: #fff;/s);
});

test('wallet: corte de talón sin sello solo al pasar a usado', () => {
  assert.match(app, /function syncWalletPassTransitions\(\)/);
  assert.match(app, /prev !== 'Usado' && pass\.status === 'Usado'/);
  assert.match(app, /state\.walletOpen && state\.walletDetailFolio === pass\.folio/);
  assert.match(styles, /@keyframes hxPassTear/);
  assert.match(styles, /prefers-reduced-motion: reduce\) \{\s*\.hx-pass-tearing/);
  const card = app.slice(app.indexOf('function passCardHtml(pass)'), app.indexOf('let qrCodePromise'));
  assert.doesNotMatch(card, /sello|stamp/i);
  assert.match(card, /Pase usado\. Comprobante en Historial, sin reingreso\./);
});

test('wallet: al reservar se abre directo el detalle del pase', () => {
  assert.match(app, /state\.walletDetailFolio = res\.pass\.folio/);
});
