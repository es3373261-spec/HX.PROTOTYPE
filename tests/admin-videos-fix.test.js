const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const F = require('../public/hx-features.js');

const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

function acc(id, name, categoryId, status, extra) {
  return {
    id, name, email: id + '@example.com', whatsapp: '7440000000',
    lines: { [categoryId]: { categoryId, status, commissionPct: 10,
      answers: { serviceName: name + ' Servicio', schedule: '12:00–12:00', pinLat: 16.85, pinLng: -99.9 },
      evidence: { a: 'ev1.jpg', b: 'ev2.jpg', c: 'ev3.jpg' }, evidenceFiles: {},
      declineReason: '', submittedAt: '2026-12-20T10:00:00Z', activatedAt: '' } },
    media: {}, services: [], passes: [], staff: [], menuItems: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: [], dataRequests: [],
    ...(extra || {})
  };
}

test('videos 1: toast admin temporal con auto-cierre, botón cerrar y limpieza al cambiar sección', () => {
  assert.match(app, /data-admin-notice-close/, 'botón cerrar del toast');
  assert.match(app, /hx-admin-toast/, 'toast, no tarjeta permanente');
  assert.match(app, /adminNoticeTimer = setTimeout\(/, 'auto-cierre programado'); assert.match(app, /4500/, 'auto-cierre 4.5 s');
  assert.match(app, /clearAdminNotice\(\)/, 'limpieza al navegar de sección');
  assert.doesNotMatch(app, /\$\{state\.adminNotice \? `<div class="hx-notice"/, 'ya no se pinta como tarjeta fija en cada sección');
});

test('videos 2: Aura Admin una sola fuente de conteo en ambas formas de preguntar', () => {
  const registry = [acc('a1', 'Guadalupe Tenorio', 'movilidad', 'PENDING_REVIEW'),
    acc('a2', 'Milk Shake', 'mesas-clubes', 'PENDING_REVIEW')];
  const q1 = H.adminAuraAnswer(registry, '¿Quién falta por decidir?');
  const q2 = H.adminAuraAnswer(registry, '¿Cuántos pendientes hay por decidir?');
  const q3 = H.adminAuraAnswer(registry, 'pendientes');
  const n = (t) => { const m = String(t).match(/(\d+)/); return m ? Number(m[1]) : null; };
  assert.equal(n(q1.text), 2);
  assert.equal(n(q2.text), n(q1.text), q2.text);
  assert.equal(n(q3.text), n(q1.text), q3.text);
  // Con filtro de categoría activo, Aura usa la misma cola filtrada que Pendientes.
  const filtered = H.adminAuraAnswer(registry, '¿Quién falta por decidir?',
    { filters: { category: 'movilidad', zone: 'todas', query: '' } });
  assert.equal(n(filtered.text), 1, filtered.text);
});

test('videos 4-6: alertas sin duplicados, agrupadas por colaborador, lenguaje claro', () => {
  const registry = [acc('a1', 'Guadalupe Tenorio', 'movilidad', 'ACTIVE'),
    acc('a1', 'Guadalupe Tenorio', 'movilidad', 'ACTIVE'),
    acc('a3', 'Alejandro', 'mar-tours', 'ACTIVE')];
  const alerts = H.adminAlerts(registry, {});
  const keys = alerts.map(a => a.accountId + '|' + a.title.toLowerCase());
  assert.equal(new Set(keys).size, keys.length, 'sin duplicados colaborador+tipo: ' + keys.join(' ; '));
  const anomalies = F.adminAnomalies(registry);
  const merged = H.dedupeAdminAlerts([...alerts, ...anomalies]);
  const mkeys = merged.map(a => a.accountId + '|' + a.title.toLowerCase());
  assert.equal(new Set(mkeys).size, mkeys.length, 'anomalías tampoco duplican: ' + mkeys.join(' ; '));
  const groups = H.adminAlertGroups(merged);
  assert.ok(groups.length >= 2 && groups.every(g => g.accountName && Array.isArray(g.alerts)));
  assert.ok(groups.every(g => g.summary && !/Urgencia|urgencyScore/.test(g.summary)));
  assert.ok(merged.every(a => a.plain && !/Urgencia/.test(a.plain)), 'lenguaje claro en cada alerta');
  assert.doesNotMatch(app, /Urgencia \$\{escHtml\(a\.severity/, 'UI sin texto técnico de urgencia');
  assert.match(app, /Marcar todas leídas/, 'acción por grupo');
});

test('videos 3: marca fuera del trato alerta visible sin pausar datos automáticamente', () => {
  const registry = [acc('r1', 'Rebeca Arizmendi', 'mar-tours', 'ACTIVE', { outOfDeal: true })];
  const alerts = H.adminAlerts(registry, {});
  assert.ok(alerts.some(a => /fuera del trato/i.test(a.title + a.detail) && /paus/i.test(a.plain || a.detail)),
    'alerta accionable: ' + JSON.stringify(alerts.map(a => a.title)));
  assert.equal(registry[0].lines['mar-tours'].status, 'ACTIVE', 'no se pausa solo');
});

test('videos 7-9: botones legibles, precio faltante guía, ceros colapsados, pedir evidencia de nuevo', () => {
  assert.match(css, /\.hx-decision-btn:disabled\s*\{[^}]*opacity:\s*\.85/, 'deshabilitado legible');
  assert.match(app, /data-admin-request-price|Pedir precio/, 'guía a pedir corrección sin precio');
  assert.match(app, /Sin ventas todavía/, 'ranking/embudo colapsado en ceros');
  assert.match(app, /<details[^>]*hx-zero-collapse/, 'expandible');
  assert.match(app, /Pedirla de nuevo/, 'modal evidencia pide de nuevo');
  assert.match(app, /data-admin-evidence-request/, 'crea requerimiento reusando dataRequests');
});

test('videos: assets alineados en una sola versión', () => {
  const versions = [...index.matchAll(/\?v=([0-9a-z]+)/g)].map(m => m[1]);
  assert.ok(versions.length > 5);
  assert.equal(new Set(versions).size, 1, versions.join(','));
  assert.notEqual(versions[0], '20270101d', 'versión nueva para que el teléfono no sirva caché viejo');
});
