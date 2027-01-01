const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const styles = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

test('nube: nada invasivo sobre Explorar al iniciar, conteo en la campana', () => {
  const explore = app.slice(app.indexOf('uiLayer.innerHTML = `'), app.indexOf('syncMap(mapCanvas);'));
  assert.doesNotMatch(explore, /cloudStatusHtml\(/);
  assert.match(explore, /hxBellHtml\('explorar'\)/);
  assert.doesNotMatch(app, /class="hx-cloud-dot"/);
  assert.match(styles, /\.hx-bell-badge \{[^}]*position: absolute;/s);
});

test('nube: panel completo sin truncar en Cuenta y tarjeta en Wallet, con Reintentar', () => {
  assert.match(app, /hx-cloud-card lg-float-card/);
  assert.match(app, /data-cloud-retry/);
  assert.doesNotMatch(styles, /\.hx-cloud-card[^{]*\{[^}]*text-overflow:ellipsis/s);
  const cuenta = app.slice(app.indexOf('function renderAfterScreens'), app.indexOf('hx-account-card'));
  assert.match(cuenta, /notificationsPanelHtml\('cuenta'\)/);
  assert.doesNotMatch(cuenta, /liveStatusHtml\(\)|cloudStatusHtml\('cuenta'\)/);
  const wallet = app.slice(app.indexOf('function walletSectionHtml()'), app.indexOf('function walletSheetHtml()'));
  assert.match(wallet, /cloudStatusHtml\('(cuenta|wallet)'\)/);
  // Sin error ni aviso no se pinta nada: no se finge estado.
  assert.match(app, /if \(!isError && !state\.cloudNotice\) return '';/);
});

test('nube: arranque normal no escribe; solo cuenta nueva, migración o registro', () => {
  assert.match(app, /let needsCloudSave = !account\._existsInCloud;/);
  assert.match(app, /if \(needsCloudSave\) \{\s*await cloud\.saveAccount\(account/);
  assert.match(app, /savePartnerRegistry\(\{ localOnly: true \}\);/);
  assert.match(app, /!\(opts && opts\.localOnly\)/);
  const auth = app.slice(app.indexOf('async function handleCloudUser'), app.indexOf('function refreshCloudData()'));
  assert.doesNotMatch(auth, /^\s*savePartnerRegistry\(\);/m);
});

test('wallet: armonía monocromática, AMOLED en oscuro y claro coherente', () => {
  const section = styles.slice(styles.indexOf('.hx-wallet-section {'), styles.indexOf('.hx-wallet-scroll {'));
  assert.match(section, /background: #000000;/);
  assert.match(section, /\.lg-day \.hx-wallet-section \{ color: #000; background: #f2f2f7; \}/);
  assert.doesNotMatch(section, /radial-gradient|34,211,238|245,158,11|#164e63/);
  assert.match(styles, /\.hx-wallet-strip \{[^}]*rgba\(28,28,30,\.82\)[^}]*saturate\(165%\)/s);
  assert.match(styles, /\.hx-pass-notch \{[^}]*background: #000000;/s);
  assert.match(styles, /\.lg-day \.hx-pass-notch \{ background: #f2f2f7; \}/);
  // Acento de categoría solo en el pase; perforación y QR blanco intactos.
  assert.match(styles, /\.hx-wallet-strip::before[^{]*\{[^}]*background: var\(--pass-color\);/s);
  assert.match(styles, /\.pass-qr-box \{[^}]*background: #fff;/s);
  assert.match(app, /hx-pass-perf/);
});

test('assets alineados en una sola versión', () => {
  const versions = [...index.matchAll(/\?v=([0-9a-z]+)/g)].map(m => m[1]);
  assert.ok(versions.length > 5);
  assert.deepEqual([...new Set(versions)], ['20270101c']);
});
