const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const HV = require('../public/hype-view.js');
const config = require('../public/hype-view-config.js');
const app = fs.readFileSync('public/app.js', 'utf8');
const css = fs.readFileSync('public/styles.css', 'utf8');
const index = fs.readFileSync('public/index.html', 'utf8');

test('swipe: en el mapa solo desde el borde, sin romper pane/zoom', () => {
  assert.strictEqual(HV.isFaceSwipe('map', 10, 390, 90, 10), true);
  assert.strictEqual(HV.isFaceSwipe('map', 380, 390, -90, 10), true);
  assert.strictEqual(HV.isFaceSwipe('map', 195, 390, 90, 10), false, 'centro = pane del mapa');
  assert.strictEqual(HV.isFaceSwipe('map', 10, 390, 30, 5), false, 'muy corto');
  assert.strictEqual(HV.isFaceSwipe('map', 10, 390, 90, 80), false, 'diagonal');
});

test('swipe: en Hype View cualquier horizontal claro regresa; alterna caras', () => {
  assert.strictEqual(HV.isFaceSwipe('hypeview', 195, 390, -90, 10), true);
  assert.strictEqual(HV.nextFace('map'), 'hypeview');
  assert.strictEqual(HV.nextFace('hypeview'), 'map');
});

test('config de stream: vacío por defecto, vacío honesto sin inventar señal', () => {
  assert.strictEqual(config.streamUrl, '');
  assert.strictEqual(config.placeName, '');
  assert.strictEqual(HV.streamKind(config.streamUrl), 'none');
  assert.match(app, /Sin señal configurada todavía/);
  assert.match(app, /exploreFace/);
  assert.match(app, /data-hx-face="hypeview"/);
  assert.match(app, /bindHypeViewSwipe/);
});

test('streamKind: HLS y YouTube en sus formatos, resto inválido', () => {
  assert.strictEqual(HV.streamKind('https://ejemplo.com/cam/playlist.m3u8'), 'hls');
  assert.strictEqual(HV.streamKind('https://www.youtube.com/watch?v=abc123XYZ_-'), 'youtube');
  assert.strictEqual(HV.streamKind('https://youtu.be/abc123XYZ_-'), 'youtube');
  assert.strictEqual(HV.streamKind('https://www.youtube.com/live/abc123XYZ_-'), 'youtube');
  assert.strictEqual(HV.streamKind('https://ejemplo.com/otra-cosa'), 'invalid');
  assert.match(HV.youtubeEmbedUrl('https://youtu.be/abc123XYZ_-'), /youtube-nocookie\.com\/embed\/abc123XYZ_-/);
});

test('panel de análisis: filas reales o «Por conectar», sin cifras inventadas', () => {
  const rows = HV.analysisRows(config);
  assert.deepStrictEqual(rows.map(r => r.label),
    ['Afluencia', 'Tráfico', 'Ambiente', 'Recomendación cercana']);
  assert.ok(rows.every(r => r.value === 'Por conectar'));
  const conDatos = HV.analysisRows({ analysis: { afluencia: 'Alta' } });
  assert.strictEqual(conDatos[0].value, 'Alta');
  assert.strictEqual(conDatos[1].value, 'Por conectar');
});

test('assets de Hype View registrados y versión alineada', () => {
  assert.match(index, /hype-view-config\.js\?v=20261226b/);
  assert.match(index, /hype-view\.js\?v=20261226b/);
  const versions = [...index.matchAll(/\?v=([0-9a-z]+)/g)].map(m => m[1]);
  assert.ok(versions.length >= 12);
  assert.strictEqual(new Set(versions).size, 1, 'una sola versión de assets');
  assert.match(css, /\.hx-hype-view \{/);
  assert.match(css, /\.hx-face-indicator button\.is-active/);
});
