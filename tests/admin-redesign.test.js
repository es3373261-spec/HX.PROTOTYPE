const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');

const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

function registryFixture() {
  const owner = {
    id: 'owner-1', name: 'Ana "La Bahía", Tours', email: 'ana@example.com', whatsapp: '7440000000',
    lines: {
      'mar-tours': {
        categoryId: 'mar-tours', status: 'PENDING_REVIEW', commissionPct: 10,
        answers: { serviceName: 'Lancha Uno', dock: 'Malecón del Zócalo', capacity: '15', schedule: '12:00–12:00', pinLat: 16.845, pinLng: -99.902 },
        evidence: { boatPhotos: 'lancha.jpg' }, declineReason: '', submittedAt: '2026-12-16T10:00:00Z', activatedAt: ''
      }
    },
    media: { 'mar-tours': [] }, services: [], passes: [], staff: [], menuItems: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: []
  };
  const explorer = {
    id: 'explorer-1', name: 'Explorador', email: 'ex@example.com', whatsapp: '',
    lines: {}, media: {}, services: [], staff: [], menuItems: [],
    profile: { photo: '', phone: '', allergies: [] }, audit: [],
    passes: [
      { id: 'p1', folio: 'HX-1', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 1000, commissionAmount: 100, finalPrice: 1100, paymentMethod: 'tarjeta', status: 'Usado', createdAt: '2026-12-17T10:00:00' },
      { id: 'p2', folio: 'HX-2', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 500, commissionAmount: 50, finalPrice: 550, paymentMethod: 'efectivo', status: 'Activo', createdAt: '2026-12-16T10:00:00' },
      { id: 'p3', folio: 'HX-3', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 999, commissionAmount: 99, finalPrice: 1098, paymentMethod: 'tarjeta', status: 'Cancelado', createdAt: '2026-12-17T11:00:00' }
    ]
  };
  return [owner, explorer];
}

test('admin: estado visible y zona derivada de datos reales', () => {
  assert.equal(H.adminStatusLabel('PENDING_REVIEW'), 'EN REVISIÓN');
  assert.equal(H.adminStatusLabel('ACTIVE'), 'ACTIVO');
  assert.equal(H.adminZoneFor('Malecón del Zócalo'), 'Tradicional');
  assert.equal(H.adminZoneFor('Todo Acapulco'), 'Todo Acapulco');
  assert.equal(H.adminZoneFor({ lng: -99.97 }), 'Pie de la Cuesta');
  assert.equal(H.adminZoneFor({ lng: -99.90 }), 'Tradicional');
  assert.equal(H.adminZoneFor({ lng: -99.85 }), 'Dorada');
  assert.equal(H.adminZoneFor({ lng: -99.78 }), 'Diamante');
  assert.equal(H.adminZoneFor(''), 'Sin zona registrada');
});

test('admin analytics: pases reales, filtros, ranking, gráfica y ceros honestos', () => {
  const registry = registryFixture();
  const now = new Date('2026-12-17T12:00:00');
  const month = H.adminAnalytics(registry, { period: 'mes', category: 'todas', zone: 'todas', query: '' }, now);
  assert.equal(month.totals.sales, 1650);
  assert.equal(month.totals.reservations, 2);
  assert.equal(month.totals.collaboratorIncome, 1500);
  assert.equal(month.totals.commission, 150);
  assert.equal(month.totals.cash, 550);
  assert.equal(month.totals.card, 1100);
  assert.equal(month.totals.used, 1);
  assert.equal(month.totals.cancellations, 1);
  assert.equal(month.ranking[0].name, 'Ana "La Bahía", Tours');
  assert.ok(month.series.some(x => x.sales === 1650));

  const today = H.adminAnalytics(registry, { period: 'hoy' }, now);
  assert.equal(today.totals.sales, 1100);
  assert.equal(today.totals.reservations, 1);

  const filtered = H.adminAnalytics(registry, { period: 'mes', category: 'mar-tours', zone: 'Tradicional', query: 'lancha' }, now);
  assert.equal(filtered.collaborators.length, 1);
  const empty = H.adminAnalytics(registry, { period: 'mes', zone: 'Diamante' }, now);
  assert.equal(empty.totals.sales, 0);
  assert.equal(empty.collaborators.length, 0);
  assert.ok(empty.series.every(x => x.sales === 0));
});

test('admin analytics: pase pendiente no suma ventas ni comisión, se cuenta aparte', () => {
  // Etapa 2 Datos (2026-12-25): admin contaba como venta una reserva aún
  // pendiente de aceptación; colaborador ya la excluía. Una sola verdad.
  const registry = registryFixture();
  const explorer = registry[1];
  explorer.passes = [
    { id: 'pp', folio: 'HX-P', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 3000, commissionAmount: 300, finalPrice: 3300, paymentMethod: 'tarjeta', status: 'Activo', decisionStatus: 'pendiente', createdAt: '2026-12-17T09:00:00' },
    { id: 'pa', folio: 'HX-A', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 1000, commissionAmount: 100, finalPrice: 1100, paymentMethod: 'efectivo', status: 'Activo', decisionStatus: 'aceptada', createdAt: '2026-12-17T10:00:00' },
    { id: 'pc', folio: 'HX-C', ownerId: 'owner-1', categoryId: 'mar-tours', name: 'Lancha Uno', reportPrice: 500, commissionAmount: 50, finalPrice: 550, paymentMethod: 'tarjeta', status: 'Cancelado', decisionStatus: 'rechazada', createdAt: '2026-12-17T11:00:00' }
  ];
  const now = new Date('2026-12-17T12:00:00');
  const month = H.adminAnalytics(registry, { period: 'mes' }, now);
  assert.equal(month.totals.sales, 1100, 'solo el aceptado suma ventas');
  assert.equal(month.totals.reservations, 1);
  assert.equal(month.totals.commission, 100);
  assert.equal(month.totals.cash, 1100);
  assert.equal(month.totals.card, 0, 'pendiente en tarjeta no suma');
  assert.equal(month.totals.pendingCount, 1, 'pendiente contado aparte');
  assert.equal(month.totals.cancellations, 1);
  assert.equal(month.ranking[0].sales, 1100);
  assert.equal(month.ranking[0].pendingPasses, 1);
  assert.ok(month.series.every(x => x.sales <= 1100), 'la gráfica tampoco incluye el pendiente');
  assert.ok(month.series.some(x => x.sales === 1100 && x.reservations === 1));
  // Alineado con collaboratorAnalytics sobre los mismos pases.
  const collab = H.collaboratorAnalytics(registry, 'owner-1', now);
  assert.equal(collab.totalFinal, month.totals.sales);
  assert.equal(collab.pendingCount, month.totals.pendingCount);
});

test('admin alertas: decisión, evidencia, fotos 0/12 y horario ambiguo', () => {
  const alerts = H.adminAlerts(registryFixture(), {});
  assert.ok(alerts.some(a => a.kind === 'decision'));
  assert.ok(alerts.some(a => a.kind === 'datos' && /evidencia faltante/.test(a.title)));
  assert.ok(alerts.some(a => /0\/12/.test(a.title)));
  assert.ok(alerts.some(a => /horario por confirmar/.test(a.title)));
});

test('admin CSV: encabezado, total y escape de comillas/comas', () => {
  const analytics = H.adminAnalytics(registryFixture(), { period: 'mes' }, new Date('2026-12-17T12:00:00'));
  const csv = H.adminCsv(analytics, { period: 'mes', category: 'todas', zone: 'todas' });
  assert.match(csv, /"Colaborador","Negocio","Categoría","Zona","Estado","Reservas","Ventas MXN"/);
  assert.match(csv, /"Ana ""La Bahía"", Tours"/);
  assert.match(csv, /"TOTAL","","","","","2","1650\.00","1500\.00","150\.00"/);
});

test('rediseño: píldora negra, activo expandido, sin títulos duplicados ni marca en rail', () => {
  assert.match(app, /hx-bottom-nav/);
  assert.match(app, /adminSection: 'pendientes'/); // flujo 4 v2: Pendientes es la entrada
  for (const label of ['Resumen', 'Expediente', 'Operación', 'Corte', 'Pendientes']) assert.match(app, new RegExp(label));
  // Título: arriba en el mapa inicial, sobre el buscador solo en admin (Pedro 2026-12-18 16:32)
  assert.match(app, /flex-1 flex justify-center[^>]*><div class="hx-home-title lg-float-island/);
  assert.match(app, /hx-admin-title lg-float-island[\s\S]{0,400}id="admin-search"/);
  assert.equal((app.match(/hx-home-title/g) || []).length, 1);
  assert.equal((app.match(/class="hx-admin-title lg-float-island"/g) || []).length, 1);
  assert.match(css, /\.hx-bottom-nav \{[^}]*rgba\(0,0,0/);
  assert.match(css, /\.hx-bottom-nav-btn\.is-active \{[^}]*rgba\(255,255,255/);
  assert.match(css, /\.hx-nav-label \{[^}]*max-width: 0/);
  assert.match(css, /\.hx-bottom-nav-btn\.is-active \.hx-nav-label \{[^}]*opacity: 1/);
  // Sin rail lateral ni botón de flechas: tema y perfil una sola vez por pantalla
  assert.doesNotMatch(app, /hx-rail|data-hx-rail|hx-switch-btn/);
  assert.doesNotMatch(css, /\.hx-rail/);
  assert.doesNotMatch(app, /data-hx-control="theme"/); // claro/oscuro solo en perfil (Pedro 2026-12-21)
  assert.match(app, /function hxProfileHtml/);
  assert.match(app, /data-profile-mode="\$\{m\.id\}"/);
  assert.match(app, /label: 'Administrador'/);
  assert.match(app, /label: 'Colaborador'/);
  assert.match(css, /\.hx-profile-menu\{/);
});

test('rediseño: aceptar y declinar comparten diseño, solo cambia verde/rojo', () => {
  assert.match(app, /hx-decision-btn is-accept/);
  assert.match(app, /hx-decision-btn is-decline/);
  assert.match(css, /\.hx-decision-btn \{[^}]*min-height: 48px/);
  assert.match(css, /\.hx-decision-btn\.is-accept \{ color: var\(--hx-green\)/);
  assert.match(css, /\.hx-decision-btn\.is-decline \{ color: var\(--hx-red\)/);
  assert.match(app, /Pedir corrección genera la lista exacta de faltantes/);
});

test('admin buscador: colaborador, negocio, categoría, zona, correo y teléfono', () => {
  const registry = registryFixture();
  for (const query of ['Ana', 'Lancha Uno', 'Mar y Tours', 'Tradicional', 'ana@example.com', '7440000000']) {
    const found = H.adminAnalytics(registry, { period: 'mes', query }, new Date('2026-12-17T12:00:00'));
    assert.equal(found.collaborators.length, 1, 'busca por ' + query);
  }
  const none = H.adminAnalytics(registry, { period: 'mes', query: 'no-existe-xyz' }, new Date('2026-12-17T12:00:00'));
  assert.equal(none.collaborators.length, 0, 'sin resultados honestos');
});

test('rediseño: assets versionados y sin paneles nativos nuevos', () => {
  assert.match(index, /styles\.css\?v=20270101d/);
  assert.match(index, /app\.js\?v=20270101d/);
  assert.doesNotMatch(app, /<select[\s>]/);
  assert.doesNotMatch(app, /PENDING_REVIEW<\/span>/);
});

test('admin analytics: cuenta solo-borrador no rompe ranking (entries[0].key)', () => {
  const registry = [...registryFixture(),
    { id: 'draft-1', name: 'Solo Borrador', email: 'd@example.com', whatsapp: '',
      lines: { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'DRAFT', answers: {}, evidence: {} } },
      services: [{ id: 's-draft', categoryId: 'eventos', name: 'Borrador', status: 'DRAFT' }],
      passes: [], media: {}, staff: [], menuItems: [], profile: { photo: '', phone: '', allergies: [] }, audit: [] },
    null, { id: 'parcial', name: 42, lines: null, services: 'nope', passes: [null] }];
  const a = H.adminAnalytics(registry, { period: 'mes' }, new Date('2026-12-17T12:00:00'));
  assert.ok(a.ranking.length >= 1);
  for (const row of a.ranking) {
    assert.ok(row.entries.length > 0, 'toda fila del ranking tiene expediente');
    assert.equal(typeof row.entries[0].key, 'string');
  }
  assert.ok(!a.ranking.some(r => r.account.id === 'draft-1'), 'solo-borrador fuera del ranking');
  assert.ok(!a.collaborators.some(r => r.account.id === 'draft-1'));
});
