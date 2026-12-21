const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
const aura = fs.readFileSync(path.join(__dirname, '..', 'public', 'aura-ai.js'), 'utf8');

function registryWith(card, menuItems) {
  const owner = { id: 'owner1', name: 'Negocio Real', lines: {}, services: [], passes: [], menuItems: menuItems || [] };
  const svc = { status: 'ACTIVE', ownerId: 'owner1', price: 1000, unit: 'por mesa', ...card };
  owner.services.push(svc);
  owner.lines[svc.categoryId] = { categoryId: svc.categoryId, status: 'ACTIVE', answers: {} };
  const explorer = { id: 'exp1', name: 'Explorador', lines: {}, services: [], passes: [], menuItems: [] };
  return { registry: [owner, explorer], svc };
}

test('v15 taxonomía: sin Boletos QR, con Antros, Club de playa único', () => {
  const byId = Object.fromEntries(H.SERVICE_CATEGORIES.map(c => [c.id, c]));
  assert.deepEqual(byId['eventos'].items, ['Conciertos', 'Fiestas']);
  assert.deepEqual(byId['mesas-clubes'].items, ['Restaurantes', 'Bares', 'Antros']);
  assert.deepEqual(byId['playa-day-pass'].items, ['Camastros', 'Acceso por día', 'Club de playa']);
  assert.ok(!JSON.stringify(H.SERVICE_CATEGORIES).includes('Boletos QR'));
  assert.ok(!aura.includes('Boletos QR') && aura.includes('Antros'));
  assert.deepEqual(H.EXPLORER_CATEGORIES.map(c => c.title),
    ['Mesas y Clubes', 'Mar y Tours', 'Playa y Day Pass', 'Eventos', 'Estancias y Villa']);
});

test('v15 Cover Flow: píldora única en negritas, servicio fino en mayúsculas, sin × ni botones de categoría', () => {
  assert.match(app, /cf-catpill/);
  assert.match(css, /\.cf-catpill \{[^}]*font-weight: 800/);
  assert.match(css, /\.cf-svc-name \{[^}]*text-transform: uppercase;[^}]*font-weight: 250/);
  const sheet = app.slice(app.indexOf('function servicesSheetHtml'), app.indexOf('function taxiSheetHtml'));
  assert.ok(!sheet.includes('svc-cat-btn'), 'sin botones de categoría');
  assert.ok(!sheet.includes('close-services'), 'sin × de cierre');
  assert.match(sheet, /cf-dragzone/);
  assert.match(app, /cf-dragzone[\s\S]*?translateY/);
});

test('v15 swipe cambia de categoría con tarjeta girada y regresa al frente', () => {
  assert.equal(H.nextExplorerCategory('mesas-clubes', 1).id, 'mar-tours');
  assert.equal(H.nextExplorerCategory('mesas-clubes', -1).id, 'estancias-villa');
  assert.equal(H.nextExplorerCategory('estancias-villa', 1).id, 'mesas-clubes');
  const bind = app.slice(app.indexOf('Hoja Servicios Cover Flow'), app.indexOf('Hoja HYPE WALLET'));
  assert.match(bind, /setCategory[\s\S]*?state\.cfFlippedId = ''/);
  assert.match(bind, /pointerup[\s\S]*?setCategory\(dx < 0 \? 1 : -1\)/);
  assert.ok(!/flipped[^)]*return/.test(bind.split('pointerup')[1].slice(0, 400)),
    'el swipe no se bloquea con la tarjeta girada');
});

test('v15 instructivo solo al presionar «?», nunca automático', () => {
  assert.match(app, /cfHints: false/);
  assert.match(app, /state\.cfHints && !state\.cfFlippedId/);
  assert.match(app, /cf-hints-btn[\s\S]*?state\.cfHints = !state\.cfHints/);
  assert.match(app, /cf-minicard/);
  assert.match(app, /toca y gira/);
});

test('v15 barra de 3 centrada, nombre a la derecha y Taxi fuera de la barra', () => {
  const nav = app.slice(app.indexOf('function hxNavItems'), app.indexOf('function hxChromeHtml'));
  const explorerBlock = nav.slice(nav.lastIndexOf('return { active, items:'));
  assert.match(explorerBlock, /Explorar/);
  assert.match(explorerBlock, /Servicios/);
  assert.match(explorerBlock, /Wallet/);
  assert.ok(!explorerBlock.includes("label: 'Taxi'"), 'Taxi fuera de la barra');
  assert.ok(!explorerBlock.includes("label: 'Cuenta'"), 'Cuenta fuera de la barra');
  assert.match(app, /id="taxi-fab"/);
  assert.match(css, /\.hx-taxi-fab \{[^}]*border-radius: 999px/s);
  assert.match(css, /\.hx-bottom-nav-btn \{[^}]*display: inline-flex; align-items: center/);
  assert.match(css, /\.hx-bottom-nav-btn\.is-active \.hx-nav-label \{ max-width:/);
  assert.doesNotMatch(app, /hx-zone-labels/);
  assert.equal(H.ACAPULCO_ZONES.length, 4, 'zonas internas se conservan sin pintarse en Explorar');
  assert.match(app, /placeholder="¿Qué plan buscas\?"/);
});

test('v15 carta solo con datos reales y vacío honesto, precio del negocio sin comisión', () => {
  const menu = [
    { id: 'd1', name: 'Burger Clasica', price: 149, category: 'Platos fuertes', available: true },
    { id: 'd2', name: 'Frappe Oreo', price: 129, category: 'Bebidas', available: true },
    { id: 'd3', name: 'Oculto', price: 999, category: 'Otros', available: false }
  ];
  const { registry } = registryWith(
    { id: 'svc1', categoryId: 'mesas-clubes', type: 'Restaurantes', name: 'Milk Shake' }, menu);
  const card = H.publicServiceCards(registry)[0];
  const sections = H.menuSectionsFor(card);
  assert.equal(sections.eligible, true);
  assert.equal(sections.hasMenu, true);
  const flat = sections.sections.flatMap(s => s.items);
  assert.deepEqual(flat.map(i => i.name), ['Burger Clasica', 'Frappe Oreo']);
  assert.equal(flat[0].price, 149, 'precio del negocio, sin comisión sumada');
  const empty = H.menuSectionsFor({ type: 'Bares', menuItems: [] });
  assert.equal(empty.hasMenu, false);
  assert.match(app, /aún no cargó su carta/);
  assert.equal(H.menuSectionsFor({ type: 'Yates', menuItems: menu }).eligible, false);
});

test('v15 plano de mesas solo si el negocio habilita, elección en reserva y pase', () => {
  const off = H.tablePlanFor({ type: 'Restaurantes', tableBookingEnabled: false, tableCounts: { Terraza: 2 } });
  assert.equal(off.enabled, false);
  const { registry, svc } = registryWith({
    id: 'svc1', categoryId: 'mesas-clubes', type: 'Antros', name: 'Antro Real',
    tableBookingEnabled: true, tableCounts: { VIP: 2, Pista: 1, Barra: 1 }, tableCapacity: 6
  });
  const card = H.publicServiceCards(registry)[0];
  const plan = H.tablePlanFor(card, []);
  assert.deepEqual(plan.zones, ['VIP', 'Pista', 'Barra']);
  assert.equal(plan.tables.length, 4);
  assert.equal(plan.tables[0].cap, 6);
  const res = H.createPass(registry, 'exp1', card, {
    paymentMethod: 'efectivo',
    booking: { date: 'Hoy', time: '21:00', people: 4, allergies: ['Nueces'], tableId: 'M1' }
  });
  assert.equal(res.ok, true);
  assert.equal(res.pass.booking.tableId, 'M1');
  assert.equal(res.pass.booking.tableZone, 'VIP');
  assert.match(res.pass.bookingSummary, /Mesa M1/);
  const dup = H.createPass(registry, 'exp1', card, {
    paymentMethod: 'efectivo', booking: { date: 'Hoy', tableId: 'M1' }
  });
  assert.equal(dup.ok, false, 'mesa ocupada en la misma fecha no se duplica');
  const bad = H.normalizeBooking(card, { tableId: 'M99' }, registry);
  assert.equal(bad.ok, false);
  assert.equal(svc.tableBookingEnabled, true);
});

test('v15 mapa de camastros por tipo, filtros y elección por ubicación', () => {
  const { registry } = registryWith({
    id: 'svc1', categoryId: 'playa-day-pass', type: 'Camastros', name: 'Playa Real',
    unitCounts: { 'Silla sola': 2, 'Sombrilla + mesa': 1, 'Toldo': 1 }
  });
  const card = H.publicServiceCards(registry)[0];
  const plan = H.camastroUnitsFor(card, ['S1']);
  assert.deepEqual(plan.types, ['Silla sola', 'Sombrilla + mesa', 'Toldo']);
  assert.equal(plan.units.length, 4);
  assert.equal(plan.units.find(u => u.id === 'S1').occupied, true);
  assert.equal(plan.units.find(u => u.id === 'T1').type, 'Toldo');
  const res = H.createPass(registry, 'exp1', card, {
    paymentMethod: 'tarjeta', booking: { date: 'Mañana', time: '11:00', people: 2, unitId: 'U1' }
  });
  assert.equal(res.ok, true);
  assert.match(res.pass.bookingSummary, /U1 · Sombrilla \+ mesa/);
  const empty = H.camastroUnitsFor({ type: 'Camastros', unitCounts: {}, units: [] }, []);
  assert.equal(empty.units.length, 0);
  assert.match(app, /aún no marcó sus camastros/);
  assert.match(app, /data-cf-unitfilter/);
});

test('v15 ubicación con pin del proveedor y campos por categoría', () => {
  const loc = H.serviceLocationFor({ categoryId: 'eventos', type: 'Conciertos', detail: 'Forum', zone: 'Diamante', lat: 16.79, lng: -99.85 });
  assert.equal(loc.eligible, true);
  assert.equal(loc.hasPin, true);
  assert.equal(loc.kind, 'venue');
  assert.equal(H.serviceLocationFor({ categoryId: 'eventos', type: 'Fiestas' }).hasPin, false);
  assert.deepEqual(H.bookingFieldsFor('mesas-clubes', 'Restaurantes').fields,
    ['fecha', 'hora', 'personas', 'alergias', 'carta', 'mesas']);
  assert.equal(H.bookingFieldsFor('eventos', 'Conciertos').peopleLabel, 'Boletos');
  assert.ok(H.bookingFieldsFor('estancias-villa', 'Hoteles').fields.includes('noches'));
  assert.ok(H.bookingFieldsFor('mar-tours', 'Yates').fields.includes('abordaje'));
  assert.ok(H.bookingFieldsFor('mar-tours', 'Kayak').fields.includes('nivel'));
});

test('v15 pase QR individual en Wallet al confirmar cualquier reserva', () => {
  const { registry } = registryWith({
    id: 'svc1', categoryId: 'eventos', type: 'Conciertos', name: 'Concierto Real'
  });
  const card = H.publicServiceCards(registry)[0];
  const res = H.createPass(registry, 'exp1', card, {
    paymentMethod: 'tarjeta', booking: { date: 'Hoy', time: '20:00', people: 2, zone: 'VIP' }
  });
  assert.equal(res.ok, true);
  assert.ok(res.pass.folio);
  assert.equal(registry[1].passes.length, 1);
  assert.match(H.passQrPayload(res.pass), new RegExp(res.pass.folio));
  assert.match(app, /data-cf-confirm/);
  assert.match(app, /bookingSummary/);
});
