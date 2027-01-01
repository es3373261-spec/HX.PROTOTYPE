const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Prueba de arranque (smoke), etapa 1 Calidad QA, aprobada por Pedro
// 2026-12-17: las pruebas de lógica no detectaban una pantalla vacía
// (fallo 2026-12-15: renderAfterPhone no definido, archivos entregados
// pero la app no pintaba). Esta prueba ejecuta la app real (index +
// hype-services + app.js) en un DOM simulado mínimo, sin dependencias,
// para invitado (?native=1) y admin (?native=1&admin=1), y exige
// pintado real: si el contenedor queda vacío o falta un elemento clave,
// falla. Firebase/Mapbox quedan fuera a propósito: sin nube la app debe
// pintar igual en modo local.

const PUB = path.join(__dirname, '..', 'public');
const indexHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const servicesSrc = fs.readFileSync(path.join(PUB, 'hype-services.js'), 'utf8');
const featuresSrc = fs.readFileSync(path.join(PUB, 'hx-features.js'), 'utf8');
const staffSrc = fs.readFileSync(path.join(PUB, 'hx-staff.js'), 'utf8');
const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');

// --- DOM simulado mínimo -------------------------------------------------
// Solo lo que app.js usa al arrancar: getElementById, querySelector(All)
// por #id/.clase/[data-*], innerHTML, classList, dataset, addEventListener.
class El {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.dataset = {};
    this.style = {};
    this._html = '';
    this._text = '';
    this._classes = new Set();
    this._found = new Map(); // selectores ya resueltos dentro de innerHTML
    this.value = '';
    this.checked = false;
    this.scrollTop = 0;
    this.scrollHeight = 0;
    this.clientHeight = 600;
    this.clientWidth = 390;
    this._listeners = {};
    const classes = this._classes;
    this.classList = {
      add: (...c) => c.forEach(x => classes.add(x)),
      remove: (...c) => c.forEach(x => classes.delete(x)),
      toggle: (c, force) => { if (force === undefined ? !classes.has(c) : force) classes.add(c); else classes.delete(c); },
      contains: (c) => classes.has(c),
    };
  }
  set className(v) { this._classes = new Set(String(v).split(/\s+/).filter(Boolean)); const s = this._classes; this.classList.contains = c => s.has(c); }
  get className() { return [...this._classes].join(' '); }
  set innerHTML(v) { this._html = String(v); this._found.clear(); }
  get innerHTML() { return this._html; }
  set textContent(v) { this._text = String(v); }
  get textContent() { return this._text || this._html.replace(/<[^>]*>/g, ' '); }
  addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); }
  removeEventListener() {}
  setPointerCapture() {}
  closest() { return null; }
  appendChild(child) { this.children.push(child); return child; }
  insertAdjacentHTML(position, html) {
    // Como en el DOM real, los elementos ya creados (con sus listeners)
    // sobreviven a insertar HTML vecino; solo innerHTML los reemplaza.
    // Limpiar la caché aquí recreaba botones sin listeners y un clic de
    // prueba no ejecutaba nada (hueco que dejó pasar el panel admin
    // inalcanzable del video 2027-01-01).
    this._html = position === 'afterbegin' ? String(html) + this._html : this._html + String(html);
  }
  remove() {}
  contains() { return false; }
  setAttribute(k, v) { if (k === 'id') this.id = v; if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = v; }
  getAttribute(k) { return k === 'id' ? (this.id || null) : null; }
  focus() {}
  click() {
    const event = { target: this, preventDefault() {}, stopPropagation() {} };
    (this._listeners.click || []).slice().forEach(fn => fn(event));
  }
  dispatchEvent() { return true; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    if (this._found.has(sel)) return this._found.get(sel);
    const out = [];
    const html = this._html;
    const push = (attrs) => {
      const el = new El();
      const id = attrs.match(/\bid="([^"]+)"/); if (id) el.id = id[1];
      const cls = attrs.match(/\bclass="([^"]+)"/); if (cls) el.className = cls[1];
      for (const m of attrs.matchAll(/\bdata-([\w-]+)="([^"]*)"/g)) {
        el.dataset[m[1].replace(/-(\w)/g, (_, c) => c.toUpperCase())] = m[2];
      }
      const val = attrs.match(/\bvalue="([^"]*)"/); if (val) el.value = val[1];
      out.push(el);
    };
    if (sel.startsWith('#')) {
      const m = html.match(new RegExp('<[^>]*\\bid="' + sel.slice(1) + '"[^>]*>'));
      if (m) push(m[0]);
    } else if (sel.startsWith('.')) {
      const cls = sel.slice(1);
      for (const m of html.matchAll(/<[^>]*\bclass="([^"]*)"[^>]*>/g)) {
        if (m[1].split(/\s+/).includes(cls)) push(m[0]);
      }
    } else if (sel.startsWith('[data-')) {
      const attr = sel.slice(1, -1).split('=')[0];
      for (const m of html.matchAll(new RegExp('<[^>]*\\b' + attr + '(?:="[^"]*")?[^>]*>', 'g'))) push(m[0]);
    }
    this._found.set(sel, out);
    return out;
  }
}

function bootApp(search, seed, opts) {
  // Registro de elementos del index.html real (ids y clases del shell).
  const byId = new Map();
  const body = new El('body');
  body.innerHTML = indexHtml;
  for (const m of indexHtml.matchAll(/<(\w+)[^>]*\bid="([^"]+)"[^>]*>/g)) {
    const el = new El(m[1]);
    el.id = m[2];
    const cls = m[0].match(/\bclass="([^"]*)"/);
    if (cls) el.className = cls[1];
    byId.set(m[2], el);
  }
  const document = {
    body,
    head: new El('head'),
    documentElement: new El('html'),
    getElementById: (id) => byId.get(id) || body.querySelector('#' + id),
    querySelector: (sel) => body.querySelector(sel),
    querySelectorAll: (sel) => body.querySelectorAll(sel),
    createElement: (tag) => new El(tag),
    addEventListener() {},
  };
  const store = new Map(Object.entries(seed || {}));
  const sandbox = {
    console,
    document,
    navigator: { onLine: true },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    location: { search, hash: '', origin: 'https://hx-prototype.web.app', pathname: '/', href: 'https://hx-prototype.web.app/' + search },
    history: { replaceState() {} },
    URLSearchParams,
    Event: class { constructor(type) { this.type = type; } },
    requestAnimationFrame: (fn) => { fn(); return 0; },
    // Timers inertes: el arranque no debe depender de ellos y un
    // setInterval real mantendría vivo el proceso de pruebas.
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
  };
  if (opts && opts.cloudAdmin !== undefined) {
    const adminAccount = { id: 'admin-uid', name: 'Pedro Admin', email: 'admin@example.com', whatsapp: '',
      lines: {}, services: [], passes: (opts && opts.adminPasses) || [], staff: [], menuItems: [], favorites: [],
      media: {}, audit: [], profile: { photo: '', birthday: '', phone: '', allergies: [] },
      _existsInCloud: true, _issuedPasses: [] };
    sandbox.HX_CLOUD_ENABLED = true;
    sandbox.HXCloud = {
      findLocalToMigrate: () => null,
      mergePasses: (a, b) => (a || []).concat(b || []),
      accountsToSave: () => [],
      cloud: new Proxy({
        onStatus() {}, onReadStatus() {},
        loadPublicCatalog: async () => [],
        subscribeDriverLocations: () => () => {},
        subscribeMyTrips: () => () => {},
        subscribeDriverTrips: () => () => {},
        subscribeMyPasses: () => () => {},
        subscribeIssuedPasses: () => () => {},
        loadAccount: async () => JSON.parse(JSON.stringify(adminAccount)),
        loadAllAccounts: async () => JSON.parse(JSON.stringify((opts && opts.accounts) || [])),
        registerPushDevice: async () => ({ ok: false, reason: 'falta-vapid',
          message: 'Falta configurar la clave pública VAPID Web Push en Firebase Console; todavía no se puede registrar este dispositivo.' }),
        loadMyStaffMemberships: async () => [],
        loadFleetAssignment: async () => null,
        onAuth(cb) { cb({ uid: 'admin-uid', email: 'admin@example.com', emailVerified: true }, !!opts.cloudAdmin); }
      }, { get: (t, k) => t[k] || (async () => null) })
    };
  }
  sandbox.addEventListener = () => {};
  sandbox.removeEventListener = () => {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  // Mismo orden que index.html, sin CDN ni nube: hype-services y app.
  vm.runInContext(servicesSrc, sandbox, { filename: 'hype-services.js' });
  vm.runInContext(staffSrc, sandbox, { filename: 'hx-staff.js' });
  vm.runInContext(featuresSrc, sandbox, { filename: 'hx-features.js' });
  vm.runInContext(appSrc, sandbox, { filename: 'app.js' });
  return { byId, document };
}

test('arranque invitado (?native=1): pinta mapa, Aura y navegación, sin pantalla vacía', () => {
  const { byId } = bootApp('?native=1');
  const box = byId.get('phone-native');
  assert.ok(box, 'existe #phone-native en index.html');
  // renderHome pinta el lienzo del mapa en el contenedor y la interfaz
  // en la capa #home-ui-layer; el pintado real es la suma de ambas.
  const uiLayer = box.querySelector('#home-ui-layer');
  assert.ok(uiLayer, 'capa de interfaz #home-ui-layer pintada');
  const html = box.innerHTML + uiLayer.innerHTML;
  assert.ok(html.length > 500, 'contenedor con contenido visible, no vacío (len=' + html.length + ')');
  assert.match(html, /hx-map-canvas/, 'lienzo del mapa presente');
  assert.match(html, /aura-search-input/, 'barra de Aura presente');
  assert.match(html, /go-account-btn|hx-bottom-nav|home-nav/, 'navegación/cuenta presente');
});

test('arranque admin (?native=1&admin=1): pinta acceso/cola de revisión, sin pantalla vacía', () => {
  const { byId } = bootApp('?native=1&admin=1');
  const box = byId.get('phone-native');
  assert.ok(box, 'existe #phone-native en index.html');
  const html = box.innerHTML;
  assert.ok(html.length > 500, 'contenedor con contenido visible, no vacío (len=' + html.length + ')');
  assert.match(html, /Admin One By Pro|Cola de revisión|Pendientes|Resumen/, 'panel admin o su acceso presente');
});

// Etapa 1 Calidad QA (2026-12-24, aprobada 2026-12-25): Servicios, Wallet
// y Taxi nunca se renderizaban en pruebas; un fallo de pintado como el del
// 21-dic (Servicios invisible/texto suelto con suite verde) lo detectaba
// Pedro en el teléfono. Aquí se siembra sesión local de explorador y se
// disparan clics reales de navegación exigiendo anclas de pintado.
test('explorador con sesión: Servicios, Wallet y Taxi pintan al navegar con clics reales', () => {
  const account = {
    id: 'exp-smoke', name: 'Exploradora Smoke', email: 'smoke@example.com', whatsapp: '',
    lines: {}, services: [], passes: [], staff: [], menuItems: [], favorites: [],
    media: {}, audit: [], profile: { photo: '', birthday: '', phone: '', allergies: [] }
  };
  const { byId } = bootApp('?native=1', {
    hx_partner_registry_v3: JSON.stringify([account]),
    hx_session_v1: JSON.stringify({ accountId: 'exp-smoke' })
  });
  const box = byId.get('phone-native');
  const uiLayer = () => box.querySelector('#home-ui-layer');
  const html = () => box.innerHTML + (uiLayer() ? uiLayer().innerHTML : '');
  const clickNav = (id) => {
    const btn = uiLayer().querySelectorAll('[data-hx-nav]').find(b => b.dataset.hxNav === id);
    assert.ok(btn, 'botón de navegación ' + id + ' presente');
    btn.click();
  };

  clickNav('explorer:servicios');
  assert.match(html(), /id="cf-deck"/, 'Servicios pinta el deck Cover Flow');
  assert.match(html(), /Mesas y Clubes/, 'categoría inicial visible en la píldora');
  // Píldora de categoría tocable (etapa 6): avanza sin swipe.
  const pill = uiLayer().querySelector('#cf-cat-name');
  assert.ok(pill, 'píldora de categoría presente');
  pill.click();
  assert.match(html(), /Mar y Tours/, 'tocar la píldora avanza a la siguiente categoría');
  assert.match(html(), /id="cf-deck"/, 'Servicios sigue pintando tras cambiar de categoría');

  clickNav('explorer:wallet');
  assert.match(html(), /data-wallet-tab="proximos"/, 'Wallet pinta su sección con Próximos');
  assert.match(html(), /data-wallet-tab="historial"/, 'Wallet pinta Historial');

  clickNav('explorer:explorar');
  const taxiFab = uiLayer().querySelector('#taxi-fab');
  assert.ok(taxiFab, 'botón Taxi presente en Explorar');
  taxiFab.click();
  assert.match(html(), /id="taxi-confirm"|HYPE GO/, 'Taxi pinta su panel');
});

// Regresión 2027-01-01 (foto de Pedro): Explorar tronaba con
// «Cannot read properties of undefined (reading 'fare')» en
// liveStatusHtml. Causa: con una reserva activa y el interruptor de
// avisos de Reservas apagado, el flujo caía a la tarjeta de viaje
// completado sin que existiera viaje completado (completed undefined).
// Además un viaje activo/completado heredado sin fare debe pintar
// «Precio por confirmar», nunca tronar ni inventar tarifa.
test('Explorar pinta con reserva activa y avisos de Reservas apagados, sin viaje completado', () => {
  const account = {
    id: 'exp-fare', name: 'Explorador Fare', email: 'fare@example.com', whatsapp: '',
    lines: {}, services: [], staff: [], menuItems: [], favorites: [],
    media: {}, audit: [], profile: { photo: '', birthday: '', phone: '', allergies: [] },
    passes: [{ id: 'p1', folio: 'HX-FARE1', ownerId: 'owner-1', categoryId: 'mesas-clubes',
      name: 'Milk Shake', status: 'Activo', decisionStatus: 'pendiente',
      createdAt: '2027-01-01T00:00:00' }]
  };
  const { byId } = bootApp('?native=1', {
    hx_partner_registry_v3: JSON.stringify([account]),
    hx_session_v1: JSON.stringify({ accountId: 'exp-fare' }),
    hx_notice_prefs_v1: JSON.stringify({ reservas: false, viajes: true, guardado: true })
  });
  const box = byId.get('phone-native');
  const uiLayer = box.querySelector('#home-ui-layer');
  assert.ok(uiLayer, 'capa de interfaz pintada');
  const html = box.innerHTML + uiLayer.innerHTML;
  assert.match(html, /hx-map-canvas/, 'Explorar pinta el mapa');
  assert.match(html, /aura-search-input/, 'Explorar pinta Aura');
  assert.doesNotMatch(html, /Algo no cargó/, 'sin aviso de error de arranque');
  assert.doesNotMatch(html, /Viaje completado/, 'sin tarjeta de viaje completado fantasma');
});

test('Explorar pinta viaje activo y completado heredados sin fare: Precio por confirmar', () => {
  const account = {
    id: 'exp-fare2', name: 'Explorador Fare', email: 'fare@example.com', whatsapp: '',
    lines: {}, services: [], passes: [], staff: [], menuItems: [], favorites: [],
    media: {}, audit: [], profile: { photo: '', birthday: '', phone: '', allergies: [] }
  };
  const seed = (trips) => ({
    hx_partner_registry_v3: JSON.stringify([account]),
    hx_session_v1: JSON.stringify({ accountId: 'exp-fare2' }),
    hx_offline_snapshot_v1: JSON.stringify({ myTrips: trips, driverTrips: [] })
  });
  const htmlOf = ({ byId }) => {
    const box = byId.get('phone-native');
    const uiLayer = box.querySelector('#home-ui-layer');
    assert.ok(uiLayer, 'capa de interfaz pintada');
    return box.innerHTML + uiLayer.innerHTML;
  };
  const activo = htmlOf(bootApp('?native=1', seed([
    { id: 't1', status: 'EN_CAMINO', serviceType: 'HYPE GO', originText: 'Costera', destText: 'Zócalo' }
  ])));
  assert.match(activo, /Precio por confirmar/, 'viaje activo sin fare muestra precio por confirmar');
  assert.doesNotMatch(activo, /Algo no cargó/, 'sin aviso de error con viaje activo sin fare');
  const completado = htmlOf(bootApp('?native=1', seed([
    { id: 't2', status: 'COMPLETADO', serviceType: 'HYPE GO', originText: 'Costera', destText: 'Zócalo' }
  ])));
  assert.match(completado, /Viaje completado/, 'tarjeta de viaje completado presente');
  assert.match(completado, /Precio por confirmar/, 'completado sin fare muestra precio por confirmar');
  assert.doesNotMatch(completado, /Algo no cargó/, 'sin aviso de error con completado sin fare');
});


// Perfil según modo (Pedro 2027-01-01): su cuenta especial en
// Administrador ve perfil One By Pro en Cuenta, no el de explorador;
// el cambio de modo repinta en Cuenta y nadie más ve Administrador.
test('Cuenta admin: perfil One By Pro sin secciones de explorador, cambio de modo repinta', async () => {
  const { byId } = bootApp('?native=1', {}, { cloudAdmin: true });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  const uiLayer = () => box.querySelector('#home-ui-layer');
  const html = () => box.innerHTML + (uiLayer() ? uiLayer().innerHTML : '');
  const avatar = uiLayer().querySelectorAll('[data-hx-profile]')[0];
  assert.ok(avatar, 'avatar presente en Explorar');
  avatar.click();
  assert.match(html(), /Favoritos/, 'modo Explorador conserva Actividad');
  assert.match(html(), /Alergias alimentarias/, 'modo Explorador conserva Alergias');
  const switchBtn = box.querySelectorAll('[data-hx-mode-switch]')[0];
  assert.ok(switchBtn, 'botón de modo en encabezado de Cuenta');
  switchBtn.click();
  const adminBtn = box.querySelectorAll('[data-profile-mode]').find(b => b.dataset.profileMode === 'admin');
  assert.ok(adminBtn, 'opción Administrador para la cuenta especial');
  adminBtn.click();
  assert.match(html(), /Administrador One By Pro/, 'perfil administrador pintado en Cuenta');
  assert.match(html(), /Pendientes por revisar/, 'pendientes admin visibles');
  assert.match(html(), /Comisión Hype/, 'resumen admin visible');
  assert.match(html(), /data-admin-profile-go="corte"/, 'acceso directo a Corte');
  assert.doesNotMatch(html(), /Favoritos|Alergias alimentarias|Reservar otra vez|Quiero colaborar/,
    'sin secciones de explorador en modo admin');
  assert.match(html(), /Cerrar sesión/, 'Cerrar sesión presente en modo admin');
  const goPanel = box.querySelectorAll('[data-admin-profile-go]').find(b => b.dataset.adminProfileGo === 'pendientes');
  goPanel.click();
  assert.match(html(), /Pendientes|Resumen/, 'botón del perfil abre el panel admin');
  const backAvatar = box.querySelectorAll('[data-hx-profile]')[0];
  assert.ok(backAvatar, 'avatar en panel admin');
  backAvatar.click();
  assert.match(html(), /Administrador One By Pro/, 'volver del panel conserva perfil admin');
  const switch2 = box.querySelectorAll('[data-hx-mode-switch]')[0];
  switch2.click();
  const expBtn = box.querySelectorAll('[data-profile-mode]').find(b => b.dataset.profileMode === 'explorer');
  expBtn.click();
  assert.match(html(), /Favoritos/, 'regreso a Explorador repinta Cuenta de explorador');
});

test('usuario no admin nunca ve Administrador aunque el modo guardado lo diga', async () => {
  const { byId } = bootApp('?native=1', { hx_account_view_mode: 'Administrador' }, { cloudAdmin: false });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  const uiLayer = box.querySelector('#home-ui-layer');
  const avatar = uiLayer.querySelectorAll('[data-hx-profile]')[0];
  avatar.click();
  const html = box.innerHTML;
  assert.doesNotMatch(html, /Administrador One By Pro|data-profile-mode="admin"/,
    'sin perfil ni opción Administrador para no admin');
  assert.match(html, /Favoritos/, 'Cuenta de explorador intacta');
});

// Video de Pedro 2027-01-01 02:37: en Cuenta Administrador, «Abrir panel
// One By Pro» y Pendientes/Resumen/Expediente/Operación/Corte llevaban a
// Explorar/mapa, igual «Revisar» de notificaciones. Con registro realista
// y piezas heredadas incompletas (cuenta sin perfil, pases/auditoría con
// nulos, coordenadas texto, viaje con fecha inválida) cada botón debe
// pintar su sección del panel, nunca caer al mapa en silencio.
test('panel admin: cada acceso de Cuenta pinta su sección con datos heredados incompletos', async () => {
  const messy = [
    { id: 'colab-1', name: 'Enrique Iglesias', email: 'enrique@example.com', whatsapp: '7441234567',
      lines: { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'PENDING_REVIEW',
        answers: { businessName: 'Milk Shake', zone: 'Tradicional', scheduleFrom: '12:00', scheduleTo: '12:00' },
        evidence: {}, evidenceFiles: {} } },
      services: [{ id: 'svc-1', categoryId: 'mesas-clubes', name: 'Milk Shake', type: 'Restaurante',
        status: 'PENDING_REVIEW', price: 0, zone: 'Tradicional', media: [null] }],
      passes: [null, { folio: 'HX-1', ownerId: 'colab-1', categoryId: 'mesas-clubes', name: 'Milk Shake',
        status: 'Activo', decisionStatus: 'pendiente', createdAt: '2027-01-01T00:00:00' }],
      media: { 'mesas-clubes': [null, { name: 'foto.jpg' }] }, audit: [null, { categoryId: 'mesas-clubes', decision: 'correction', at: '2026-12-30T10:00:00' }] },
    { id: 'colab-2', name: 'Reservas Arizmendi', email: '', whatsapp: '',
      lines: { 'mar-tours': { categoryId: 'mar-tours', status: 'PENDING_REVIEW',
        answers: { serviceName: 'SEA WOLF', zone: 'Diamante', pinLat: '16.85', pinLng: '-99.9',
          boardingPoints: [{ label: 'Puerto Marqués', zone: 'Diamante', lat: '16.85', lng: '-99.9' }, { label: '', lat: null, lng: null }] },
        evidence: { matricula: 'matricula.pdf' }, evidenceFiles: {} } },
      services: [], passes: [], media: {}, audit: [] },
    // Video Pedro 2027-01-01 (7a2c676): cuenta heredada con solo
    // borradores -> entries vacío -> ranking leía entries[0].key y
    // todo el panel caía a «Algo no cargó».
    { id: 'colab-borrador', name: 'Solo Borrador', email: 'borrador@example.com', whatsapp: '',
      lines: { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'DRAFT', answers: {}, evidence: {} },
               'categoria-rara': { categoryId: 'categoria-rara', status: 'DRAFT', answers: null } },
      services: [{ id: 'svc-draft', categoryId: 'eventos', name: 'Borrador', status: 'DRAFT' }, null],
      passes: [], media: {}, audit: [] },
    null,
    { id: 'parcial', name: 42, lines: null, services: 'nope', passes: [null] }
  ];
  const { byId } = bootApp('?native=1', {
    hx_offline_snapshot_v1: JSON.stringify({ myTrips: [
      { id: 't-malo', status: 'COMPLETADO', driverUid: 'colab-1', createdAt: 'no-es-fecha', originText: 'A', destText: 'B' }
    ], driverTrips: [] })
  }, { cloudAdmin: true, accounts: messy });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  const uiLayer = () => box.querySelector('#home-ui-layer');
  const html = () => box.innerHTML + (uiLayer() ? uiLayer().innerHTML : '');
  const goAccountAdmin = () => {
    const avatar = (uiLayer() ? uiLayer().querySelectorAll('[data-hx-profile]') : box.querySelectorAll('[data-hx-profile]'))[0];
    assert.ok(avatar, 'avatar para entrar a Cuenta');
    avatar.click();
    if (!/Administrador One By Pro/.test(html())) {
      box.querySelectorAll('[data-hx-mode-switch]')[0].click();
      box.querySelectorAll('[data-profile-mode]').find(b => b.dataset.profileMode === 'admin').click();
    }
    assert.match(html(), /Administrador One By Pro/, 'perfil admin en Cuenta');
  };
  goAccountAdmin();
  const anchors = {
    pendientes: /Tipo de pendiente|hx-alert-list/,
    resumen: /Ranking|Colaboradores/,
    expediente: /hx-entry-picker|Checklist del expediente/,
    operacion: /Operación por colaborador/,
    corte: /Detalle del corte|admin-export-csv/
  };
  for (const [section, anchor] of Object.entries(anchors)) {
    const btn = box.querySelectorAll('[data-admin-profile-go]').find(b => b.dataset.adminProfileGo === section);
    assert.ok(btn, 'acceso ' + section + ' en Cuenta admin');
    btn.click();
    assert.match(html(), anchor, 'sección ' + section + ' pinta en el panel');
    assert.match(html(), new RegExp('data-hx-nav="admin:' + section + '"'), 'barra admin presente en ' + section);
    assert.match(html(), /id="admin-aura-input"/, 'Aura Administrador sobre la barra en ' + section);
    assert.doesNotMatch(html(), /¿Qué plan buscas/, 'no cae a Explorar al abrir ' + section);
    assert.doesNotMatch(html(), /Algo no cargó/, 'sin aviso de error en ' + section);
    goAccountAdmin();
  }
  // Expediente completo alcanzable: contacto, evidencia, historial,
  // comisión editable y decisión con estado en español.
  goAccountAdmin();
  box.querySelectorAll('[data-admin-profile-go]').find(b => b.dataset.adminProfileGo === 'expediente').click();
  for (const label of ['Llamar', 'WhatsApp', 'Correo', 'Mapa', 'Evidencia', 'Historial',
    'Checklist del expediente', 'Comisión y decisión', 'Aceptar y publicar', 'Declinar']) {
    assert.match(html(), new RegExp(label), 'expediente muestra ' + label);
  }
  assert.match(html(), /EN REVISIÓN|ACTIVO/, 'estado en español en expediente');
  assert.match(html(), /id="admin-search"/, 'buscador admin presente sobre el panel');
  // Fila/alerta abre su expediente.
  goAccountAdmin();
  box.querySelectorAll('[data-admin-profile-go]').find(b => b.dataset.adminProfileGo === 'pendientes').click();
  const alertBtn = box.querySelectorAll('[data-admin-open]')[0];
  assert.ok(alertBtn, 'alerta tocable en Pendientes');
  alertBtn.click();
  assert.match(html(), /hx-entry-picker|Checklist del expediente/, 'alerta abre el expediente');
  assert.match(html(), /id="admin-aura-input"/, 'alerta abre expediente con Aura Administrador');
  // «Revisar» del aviso de pendientes abre Pendientes del panel.
  goAccountAdmin();
  const bell = box.querySelectorAll('[data-hx-bell]')[0];
  assert.ok(bell, 'campana en Cuenta admin');
  bell.click();
  const revisar = box.querySelectorAll('[data-notif-admin]')[0];
  assert.ok(revisar, 'botón Revisar en notificaciones');
  revisar.click();
  assert.match(html(), anchors.pendientes, 'Revisar abre Pendientes del panel');
  assert.match(html(), /id="admin-aura-input"/, 'Revisar abre Pendientes con Aura Administrador');
});

// Mismo video: conteo de campana 1→2→3 al tocar interruptores, aviso
// técnico VAPID visible en modo Explorador y título duplicado
// «Reserva reserva pendiente de aceptación».
test('campana: conteo estable y único, sin VAPID en Explorador, título sin duplicar', async () => {
  const accounts = [{ id: 'colab-1', name: 'Enrique Iglesias', email: 'e@example.com', whatsapp: '',
    lines: { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'PENDING_REVIEW',
      answers: { businessName: 'Milk Shake', zone: 'Tradicional' }, evidence: {}, evidenceFiles: {} } },
    services: [], passes: [], media: {}, audit: [],
    profile: { photo: '', birthday: '', phone: '', allergies: [] } }];
  const adminPasses = [{ id: 'p1', folio: 'HX-VRAQ49', ownerId: 'colab-1', categoryId: 'mesas-clubes',
    name: 'Milk Shake', status: 'Activo', decisionStatus: 'pendiente', createdAt: '2027-01-01T00:00:00' }];
  const { byId } = bootApp('?native=1', {}, { cloudAdmin: true, accounts, adminPasses });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  const uiLayer = () => box.querySelector('#home-ui-layer');
  const html = () => box.innerHTML + (uiLayer() ? uiLayer().innerHTML : '');
  const bellCount = () => {
    const m = html().match(/Notificaciones, (\d+) aviso/);
    return m ? Number(m[1]) : 0;
  };
  // Activar notificaciones en modo Explorador: mensaje llano, sin VAPID.
  uiLayer().querySelectorAll('[data-hx-profile]')[0].click();
  assert.match(html(), /Favoritos/, 'modo Explorador');
  box.querySelectorAll('[data-enable-notifications]')[0].click();
  await new Promise(r => setImmediate(r));
  assert.doesNotMatch(html(), /VAPID|Firebase Console/, 'sin detalle técnico en Explorador');
  // Campana: reserva + pendientes admin = 2, título sin duplicar.
  const before = bellCount();
  box.querySelectorAll('[data-hx-bell]')[0].click();
  assert.match(html(), /Reserva pendiente de aceptación/, 'título correcto');
  assert.doesNotMatch(html(), /Reserva reserva/, 'sin título duplicado');
  assert.doesNotMatch(html(), /VAPID/, 'panel sin VAPID en Explorador');
  const rows = (html().match(/hx-notif-row/g) || []).length;
  assert.equal(before, rows, 'conteo = avisos visibles');
  box.querySelectorAll('[data-notif-close]')[0].click();
  // Tocar interruptores ida y vuelta no crea avisos: mismo conteo.
  for (const key of ['reservas', 'viajes', 'guardado']) {
    const sw = () => box.querySelectorAll('[data-notice-pref]').find(b => b.dataset.noticePref === key);
    sw().click(); sw().click();
    assert.equal(bellCount(), before, 'interruptor ' + key + ' ida y vuelta no cambia el conteo');
  }
  // En modo Administrador el detalle técnico sí se muestra una vez.
  box.querySelectorAll('[data-hx-mode-switch]')[0].click();
  box.querySelectorAll('[data-profile-mode]').find(b => b.dataset.profileMode === 'admin').click();
  box.querySelectorAll('[data-enable-notifications]')[0].click();
  await new Promise(r => setImmediate(r));
  box.querySelectorAll('[data-hx-bell]')[0].click();
  assert.equal((html().match(/VAPID/g) || []).length, 1, 'VAPID una sola vez en modo Administrador');
});

// Mismo video: la barra inferior tapaba «Cerrar sesión» en Cuenta.
test('Cuenta: espacio inferior real para que Cerrar sesión no quede bajo la barra', async () => {
  const { byId } = bootApp('?native=1', {}, { cloudAdmin: true });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  box.querySelector('#home-ui-layer').querySelectorAll('[data-hx-profile]')[0].click();
  assert.match(box.innerHTML, /id="acc-logout"[\s\S]*hx-account-bottom-spacer/,
    'espaciador inferior después de Cerrar sesión');
  const css = fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');
  assert.match(css, /\.hx-account-bottom-spacer\s*\{[^}]*height:\s*calc\(1[2-9]\dpx/,
    'espaciador con altura mayor que la barra flotante');
  assert.match(css, /\.hx-account-screen\s*\{[^}]*min-height:\s*0/,
    'contenedor de Cuenta puede encoger y desplazar hasta el final');
});

// Videos Pedro 2027-01-01: toast pegajoso y notificaciones duplicadas.
test('panel admin: toast de comisión se cierra y Pendientes agrupa sin duplicados', async () => {
  const dup = { id: 'guadalupe-1', name: 'Guadalupe Tenorio', email: 'g@example.com', whatsapp: '7440000000',
    lines: { movilidad: { categoryId: 'movilidad', status: 'PENDING_REVIEW', commissionPct: 5,
      answers: { serviceName: 'HYPE TAXI', zone: 'Diamante', scheduleFrom: '12:00', scheduleTo: '12:00' },
      evidence: { licencia: 'lic.jpg' }, evidenceFiles: {}, submittedAt: '2026-12-28T10:00:00Z' } },
    services: [], passes: [], media: {}, audit: [], dataRequests: [] };
  const { byId, document } = bootApp('?native=1', {}, { cloudAdmin: true, accounts: [dup, JSON.parse(JSON.stringify(dup))] });
  await new Promise(r => setImmediate(r));
  const box = byId.get('phone-native');
  const uiLayer = () => box.querySelector('#home-ui-layer');
  const html = () => box.innerHTML + (uiLayer() ? uiLayer().innerHTML : '');
  const avatar = (uiLayer() ? uiLayer().querySelectorAll('[data-hx-profile]') : box.querySelectorAll('[data-hx-profile]'))[0];
  avatar.click();
  if (!/Administrador One By Pro/.test(html())) {
    box.querySelectorAll('[data-hx-mode-switch]')[0].click();
    box.querySelectorAll('[data-profile-mode]').find(b => b.dataset.profileMode === 'admin').click();
  }
  box.querySelectorAll('[data-admin-profile-go]').find(b => b.dataset.adminProfileGo === 'pendientes').click();
  assert.match(html(), /hx-alert-group/, 'alertas agrupadas por colaborador');
  assert.match(html(), /Marcar todas leídas/, 'acción de grupo presente');
  assert.doesNotMatch(html(), /Urgencia (alta|media|baja)/, 'sin lenguaje técnico de urgencia');
  const fotoAlerts = (html().match(/Faltan fotos del lugar/g) || []).length;
  assert.ok(fotoAlerts <= 2, 'fotos no duplicadas por cuenta repetida (resumen+fila): ' + fotoAlerts);
  // Guardar comisión -> toast -> cerrar con botón -> no reaparece en otra sección.
  box.querySelectorAll('[data-admin-open]')[0].click();
  assert.match(html(), /Comisión y decisión/, 'expediente abierto');
  assert.match(html(), /id="admin-commission"/, 'input de comisión pintado');
  const step = box.querySelectorAll('[data-admin-commission-step]').find(b => b.dataset.adminCommissionStep === '1')
    || box.querySelectorAll('[data-admin-commission-step]')[0];
  assert.ok(step, 'botón de comisión tocable');
  step.click();
  assert.match(html(), /hx-admin-toast/, 'toast visible tras guardar comisión');
  assert.match(html(), /Comisión guardada: \d+%/, 'texto del toast');
  const close = box.querySelectorAll('[data-admin-notice-close]')[0];
  assert.ok(close, 'botón cerrar del toast');
  close.click();
  assert.doesNotMatch(html(), /Comisión guardada/, 'toast cerrado con botón');
  const navResumen = box.querySelectorAll('[data-hx-nav]').find(b => b.dataset.hxNav === 'admin:resumen');
  if (navResumen) { navResumen.click(); assert.doesNotMatch(html(), /Comisión guardada/, 'toast no sobrevive cambio de sección'); }
});
