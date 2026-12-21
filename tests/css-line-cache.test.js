const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const css = fs.readFileSync('public/styles.css', 'utf8');
const app = fs.readFileSync('public/app.js', 'utf8');
const fb = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));

test('styles.css: llaves balanceadas, nada queda dentro de un @media sin cerrar', () => {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.strictEqual((clean.match(/{/g) || []).length, (clean.match(/}/g) || []).length);
  // Taxi y Cover Flow deben estar a nivel raíz, no anidados en @media
  let depth = 0; const topLevel = [];
  for (const line of clean.split('\n')) {
    if (depth === 0 && /^\.(hx-taxi-fab|hx-cover-sheet|cf-deck|hx-notice-compact)\b/.test(line.trim())) topLevel.push(line.trim());
    depth += (line.match(/{/g) || []).length - (line.match(/}/g) || []).length;
  }
  assert.ok(topLevel.some(l => l.startsWith('.hx-taxi-fab')), 'taxi pill a nivel raíz');
  assert.ok(topLevel.some(l => l.startsWith('.hx-cover-sheet')), 'cover sheet a nivel raíz');
  assert.ok(topLevel.some(l => l.startsWith('.cf-deck')), 'cf-deck a nivel raíz');
});

test('firebase.json: HTML sin caché en ambos targets para recibir assets nuevos', () => {
  for (const h of fb.hosting) {
    const html = h.headers.find(x => x.source === '**/*.html');
    assert.ok(html, 'header html en ' + h.target);
    assert.match(html.headers[0].value, /no-cache/);
  }
});

test('avisos compactos y descartables, sin tarjeta que tape el mapa', () => {
  assert.match(app, /hx-notice-compact/);
  assert.match(app, /data-cloud-dismiss/);
  assert.match(app, /data-live-dismiss/);
  assert.doesNotMatch(app, /Ver en HYPE WALLET<\/button>\s*<\/div>`;\s*}\s*return `<div class="lg-float-card rounded-3xl p-3\.5 space-y-2 pointer-events-auto" role="status">\s*<div class="font-bold">Viaje completado/);
});
