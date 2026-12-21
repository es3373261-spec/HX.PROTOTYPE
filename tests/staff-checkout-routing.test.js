const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const H = require('../public/hype-services.js');

const PUB = path.join(__dirname, '..', 'public');
const indexHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const servicesSrc = fs.readFileSync(path.join(PUB, 'hype-services.js'), 'utf8');
const staffSrc = fs.readFileSync(path.join(PUB, 'hx-staff.js'), 'utf8');
const featuresSrc = fs.readFileSync(path.join(PUB, 'hx-features.js'), 'utf8');

class El {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.dataset = {};
    this.style = {};
    this._html = '';
    this._text = '';
    this._classes = new Set();
    this._found = new Map();
    this._listeners = new Map();
    this.value = '';
    this.checked = false;
    this.scrollTop = 0;
    this.scrollHeight = 0;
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
  addEventListener(type, fn) {
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    this._listeners.get(type).push(fn);
  }
  removeEventListener() {}
  appendChild(child) { this.children.push(child); return child; }
  insertAdjacentHTML(position, html) {
    this._html = position === 'afterbegin' ? String(html) + this._html : this._html + String(html);
    this._found.clear();
  }
  remove() {}
  contains() { return false; }
  setAttribute(k, v) { if (k === 'id') this.id = v; }
  getAttribute(k) { return k === 'id' ? (this.id || null) : null; }
  focus() {}
  click() { (this._listeners.get('click') || []).forEach(fn => fn({ stopPropagation() {}, target: this })); }
  dispatchEvent() { return true; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) {
    if (this._found.has(sel)) return this._found.get(sel);
    if (sel.includes(',')) {
      const out = sel.split(',').flatMap(part => this.querySelectorAll(part.trim()));
      this._found.set(sel, out);
      return out;
    }
    const out = [];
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
      const m = this._html.match(new RegExp('<[^>]*\\bid="' + sel.slice(1) + '"[^>]*>'));
      if (m) push(m[0]);
    } else if (sel.startsWith('.')) {
      const cls = sel.slice(1);
      for (const m of this._html.matchAll(/<[^>]*\bclass="([^"]*)"[^>]*>/g)) {
        if (m[1].split(/\s+/).includes(cls)) push(m[0]);
      }
    } else if (sel.startsWith('[data-')) {
      const attr = sel.slice(1, -1).split('=')[0];
      for (const m of this._html.matchAll(new RegExp('<[^>]*\\b' + attr + '(?:="[^"]*")?[^>]*>', 'g'))) push(m[0]);
    }
    this._found.set(sel, out);
    return out;
  }
}

function bootApp({ search = '?native=1', hash = '', store = new Map() } = {}) {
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
  const sandbox = {
    console,
    document,
    navigator: { onLine: true },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    location: { search, hash, origin: 'https://onebypro-b0d7d.web.app', pathname: '/', href: 'https://onebypro-b0d7d.web.app/' + search + hash },
    history: { replaceState() {} },
    URLSearchParams,
    Event: class { constructor(type) { this.type = type; } },
    requestAnimationFrame: (fn) => { fn(); return 0; },
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
  };
  sandbox.addEventListener = () => {};
  sandbox.removeEventListener = () => {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(servicesSrc, sandbox, { filename: 'hype-services.js' });
  vm.runInContext(staffSrc, sandbox, { filename: 'hx-staff.js' });
  vm.runInContext(featuresSrc, sandbox, { filename: 'hx-features.js' });
  vm.runInContext(app, sandbox, { filename: 'app.js' });
  return { byId, box: byId.get('phone-native') };
}

test('staff invitación por enlace pinta Invitación staff, nunca Confirmar reservación', () => {
  const { box } = bootApp({ hash: '#staffInvite=token-de-prueba' });
  assert.match(box.innerHTML, /Invitación staff|Entrar como staff|Cargando invitación segura/);
  assert.match(box.innerHTML, /data-hx-nav="staff:invitacion"/);
  assert.doesNotMatch(box.innerHTML, /Confirmar reservación|Prepago consumo|Mesa bloqueada/);
});

test('dueño entra a Panel → Staff y permanece configurando staff, sin checkout', () => {
  const account = H.createPartnerAccount({
    id: 'owner-rebeca', name: 'Rebeca Arizmendi', email: 'rebeca@ejemplo.mx'
  });
  account.lines['mar-tours'] = {
    categoryId: 'mar-tours', status: 'ACTIVE',
    answers: { serviceName: 'SEA WOLF', schedule: '09:00–18:00' }
  };
  account.services = [{
    id: 'svc-sea-wolf', categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF',
    status: 'ACTIVE', price: 3000, unit: 'por hora', media: []
  }];
  const store = new Map([
    ['hx_partner_registry_v3', JSON.stringify([account])],
    ['hx_session_v1', JSON.stringify({ accountId: account.id })]
  ]);
  const { box } = bootApp({ search: '?native=1&screen=partner-dashboard', store });
  const staffNav = box.querySelectorAll('[data-hx-nav]').find(el => el.dataset.hxNav === 'collab:staff');
  assert.ok(staffNav, 'barra del colaborador incluye Staff');
  staffNav.click();
  assert.match(box.innerHTML, /Tu staff y flotilla|Crear invitación compartible|Staff y escaneo/);
  assert.doesNotMatch(box.innerHTML, /Confirmar reservación|Prepago consumo|Mesa bloqueada/);
});

test('rutas staff/admin/colaborador limpian checkout y checkout no es fallback genérico', () => {
  assert.match(app, /\['auth', 'partner-interview', 'admin-review', 'partner-dashboard', 'ally-profile', 'staff-invite', 'staff-space'\]/);
  assert.match(app, /function clearCheckoutIntent\(\)/);
  assert.match(app, /function beginCheckoutIntent\(/);
  assert.match(app, /function hasValidCheckoutIntent\(/);
  assert.match(app, /if \(\['staff-invite', 'staff-space', 'admin-review', 'partner-dashboard', 'partner-interview'\]\.includes\(scr\)\) clearCheckoutIntent\(\);/);
  assert.match(app, /\} else if \(state\.screen === 'checkout'\) \{/);
  assert.doesNotMatch(app, /\} else \{\s*\/\/ SCREEN 4: FLOATING LIQUID GLASS CHECKOUT/);
});

test('invitación staff tiene prioridad post-login y reserva explícita conserva retorno válido', () => {
  const nav = app.slice(app.indexOf('function navigateAfterCloudAuth()'), app.indexOf('async function handleCloudUser'));
  assert.match(nav, /pending\.staffInvite[\s\S]*clearCheckoutIntent\(\)[\s\S]*setScreen\('staff-invite'\)/);
  assert.match(nav, /hasValidCheckoutIntent\(\)[\s\S]*resumeCheckoutIntent\(\)/);
  assert.match(app, /pick-detail-slot[\s\S]*openCheckout\('detalle-restaurante'\)/);
  assert.match(app, /confirm-booking-btn[\s\S]*beginCheckoutIntent\('mesa'\)[\s\S]*setScreen\('auth'\)/);
});
