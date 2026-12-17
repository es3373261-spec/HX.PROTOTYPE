const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');

const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');
const index = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

// Instrucción de Pedro (2026-12-16): TODOS los paneles llevan el diseño de
// la página; ningún selector nativo de Android (select/fecha/hora/diálogos).
test('sin paneles nativos: select, date/time, alert/confirm/prompt', () => {
  for (const [name, src] of [['app.js', app], ['index.html', index]]) {
    assert.doesNotMatch(src, /<select[\s>]/, name + ': <select> nativo');
    assert.doesNotMatch(src, /<option[\s>]/, name + ': <option> nativo');
    assert.doesNotMatch(src, /type=["'](date|time|datetime-local|month|week)["']/, name + ': input fecha/hora nativo');
    assert.doesNotMatch(src, /\b(alert|confirm|prompt)\s*\(/, name + ': diálogo nativo');
  }
});

test('unidad de cobro: botón liquid glass + input hidden draft-unit con las opciones de SERVICE_UNITS', () => {
  assert.match(app, /pickerButton\('unit', 'draft-unit', state\.draftFields\.unit/);
  // El overlay ofrece exactamente H.SERVICE_UNITS, sin opciones inventadas.
  assert.match(app, /pk\.kind === 'unit'[\s\S]*?H\.SERVICE_UNITS\.map\(u =>/);
  assert.ok(H.SERVICE_UNITS.length > 0);
  // pickerButton conserva id/valor en input hidden y closePicker dispara
  // input/change, que es lo que syncDraftFields escucha al guardar.
  assert.match(app, /<input id="\$\{target\}" type="hidden"/);
  assert.match(app, /dispatchEvent\(new Event\('input'/);
  assert.match(app, /dispatchEvent\(new Event\('change'/);
});
