const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Arranque resiliente (Pedro 2026-12-28): tras desplegar a587343 su
// teléfono mostró «Algo no cargó en este dispositivo»: el primer render
// tronaba con el estado guardado en su dispositivo, mientras un
// navegador limpio pintaba bien. Aquí se siembran estados locales
// corruptos/incompletos plausibles (cuenta, pases, notificaciones,
// preferencias, snapshot) y se exige que Explorar pinte igual, sin
// borrar la sesión ni los pases válidos. Arnés DOM mínimo compartido
// con boot-smoke.test.js.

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
    this._html = position === 'afterbegin' ? String(html) + this._html : this._html + String(html);
    this._found.clear();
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

function bootApp(search, seed) {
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
  return { byId, document, store };
}

const HypeServices = require('../public/hype-services.js');
const HXFeatures = require('../public/hx-features.js');

function baseAccount() {
  return {
    id: 'pedro', name: 'Pedro Maximiliano Salgado Tenorio', email: 'es3373261@gmail.com',
    whatsapp: '', lines: {}, services: [], staff: [], menuItems: [], favorites: [],
    media: {}, audit: [], profile: { photo: '', birthday: '', phone: '', allergies: [] },
    passes: [{ folio: 'HX-VRAQ49', name: 'Milk Shake', status: 'Activo',
      decisionStatus: 'pendiente', categoryId: 'mesas-clubes', createdAt: '2026-12-28' }]
  };
}
function seedWith(mutate, extra) {
  const acc = baseAccount();
  const registry = [acc];
  mutate(acc, registry);
  return {
    hx_partner_registry_v3: JSON.stringify(registry),
    hx_session_v1: JSON.stringify({ accountId: 'pedro' }),
    ...(extra || {})
  };
}
function assertPaints(seed, label) {
  const { byId, store } = bootApp('?native=1', seed);
  const box = byId.get('phone-native');
  const ui = box.querySelector('#home-ui-layer');
  const html = box.innerHTML + (ui ? ui.innerHTML : '');
  assert.doesNotMatch(html, /Algo no cargó/, label + ': sin aviso de fallo');
  assert.match(html, /aura-search-input/, label + ': Explorar pinta con Aura');
  assert.match(html, /hx-map-canvas/, label + ': lienzo del mapa presente');
  return { html, store };
}

const corruptVariants = [
  ['pase nulo junto a pase válido', seedWith(a => { a.passes.push(null); })],
  ['línea nula', seedWith(a => { a.lines = { 'mesas-clubes': null }; })],
  ['servicio nulo', seedWith(a => { a.services = [null]; })],
  ['staff nulo', seedWith(a => { a.staff = [null]; })],
  ['nombre numérico', seedWith(a => { a.name = 123; })],
  ['sin nombre', seedWith(a => { delete a.name; })],
  ['perfil string', seedWith(a => { a.profile = 'x'; })],
  ['líneas como arreglo', seedWith(a => { a.lines = [null]; })],
  ['cuenta nula en el registro', seedWith((a, r) => { r.push(null); })],
  ['string en el registro', seedWith((a, r) => { r.push('basura'); })],
  ['cuenta parcial de nube con línea nula', seedWith((a, r) => {
    r.push({ id: 'enrique', name: 'Milk Shake', _cloudPartial: true,
      lines: { 'mesas-clubes': null }, services: [] });
  })],
  ['snapshot con viaje nulo', seedWith(() => {}, {
    hx_offline_snapshot_v1: JSON.stringify({ myTrips: [null], driverTrips: [null] }) })],
  ['snapshot con myTrips objeto', seedWith(() => {}, {
    hx_offline_snapshot_v1: JSON.stringify({ myTrips: {}, driverTrips: 'x' }) })],
  ['snapshot JSON null', seedWith(() => {}, { hx_offline_snapshot_v1: 'null' })],
  ['preferencias de aviso JSON null', seedWith(() => {}, { hx_notice_prefs_v1: 'null' })],
  ['menú con nulo y línea activa', seedWith(a => {
    a.lines = { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'ACTIVE',
      answers: { serviceName: 'Milk Shake' } } };
    a.menuItems = [null];
  })],
  ['media con nulo y línea activa', seedWith(a => {
    a.lines = { 'mesas-clubes': { categoryId: 'mesas-clubes', status: 'ACTIVE',
      answers: { serviceName: 'Milk Shake' } } };
    a.media = { 'mesas-clubes': [null] };
  })],
  ['registro JSON corrupto', { hx_partner_registry_v3: '{roto', hx_session_v1: '{"accountId":"pedro"}' }],
  ['sesión string', seedWith(() => {}, { hx_session_v1: '"pedro"' })],
];

for (const [label, seed] of corruptVariants) {
  test('arranque con estado corrupto pinta Explorar: ' + label, () => {
    assertPaints(seed, label);
  });
}

test('arranque corrupto conserva sesión y pase válido en el dispositivo', () => {
  const { store } = assertPaints(
    seedWith(a => { a.passes.push(null); a.lines = { 'mesas-clubes': null }; }),
    'conservación');
  assert.equal(store.get('hx_session_v1'), JSON.stringify({ accountId: 'pedro' }),
    'la sesión guardada no se borra');
  assert.match(store.get('hx_partner_registry_v3'), /HX-VRAQ49/,
    'el pase válido sigue en el registro guardado');
});

test('ensureAccountShape descarta la pieza inválida y conserva lo válido', () => {
  const acc = baseAccount();
  acc.passes.push(null, 'basura');
  acc.lines = { 'mesas-clubes': null, 'mar-tours': { categoryId: 'mar-tours', status: 'ACTIVE', answers: null } };
  acc.services = [null];
  acc.name = 123;
  const out = HypeServices.ensureAccountShape(acc);
  assert.equal(out.passes.length, 1);
  assert.equal(out.passes[0].folio, 'HX-VRAQ49');
  assert.equal(out.lines['mesas-clubes'], undefined);
  assert.deepEqual(out.lines['mar-tours'].answers.boardingPoints.length, 2);
  assert.equal(out.services.length, 0);
  assert.equal(out.name, '');
  assert.equal(HypeServices.ensureAccountShape(null), null);
  assert.equal(HypeServices.ensureAccountShape('basura'), 'basura');
});

test('liveReservation ignora pases/viajes nulos y encuentra el válido', () => {
  const live = HXFeatures.liveReservation(
    [null, { folio: 'HX-1', name: 'Milk Shake', status: 'Activo', createdAt: '2026-12-28' }],
    [null, 'basura']);
  assert.equal(live.kind, 'reserva');
  assert.equal(live.pass.folio, 'HX-1');
  assert.equal(HXFeatures.liveReservation(null, {}), null);
  assert.equal(HXFeatures.liveReservation([null], [null]), null);
});
