const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const H = require('../public/hype-services.js');
const PUB = path.join(__dirname, '..', 'public');
const appSrc = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const rules = fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8');
const pass = (over) => ({ folio: 'HX-1', serviceId: 'svc1', ownerId: 'owner1',
  explorerId: 'exp1', categoryId: 'mesas-clubes', status: 'Usado',
  decisionStatus: 'aceptada', booking: { date: 'Hoy', people: 2 }, ...over });

test('boatbooker todas: disponibilidad mesas/camastros/eventos/estancias', () => {
  const mesas = H.availabilityForCategory(
    { id: 'svc1', categoryId: 'mesas-clubes', type: 'Restaurantes', tableBookingEnabled: true, tableCounts: { Terraza: 4 } },
    [pass({ booking: { date: 'Hoy', tableId: 'M1' } })]);
  assert.equal(mesas[0].label, 'Hoy');
  assert.deepEqual([mesas[0].total, mesas[0].available, mesas[0].unitLabel], [4, 3, 'mesas']);
  const playa = H.availabilityForCategory(
    { id: 'svc1', categoryId: 'playa-day-pass', type: 'Camastros', unitCounts: { 'Silla sola': 3 } },
    [pass({ categoryId: 'playa-day-pass', booking: { date: 'Hoy', unitId: 'S1' } })]);
  assert.ok(playa.some(r => r.unitLabel === 'camastros' && r.available === 2));
  const eventos = H.availabilityForCategory(
    { id: 'svc1', categoryId: 'eventos', cap: 100 },
    [pass({ categoryId: 'eventos', booking: { date: 'Hoy', people: 10 } })]);
  assert.deepEqual([eventos[0].available, eventos[0].unitLabel], [90, 'lugares']);
  const estancias = H.availabilityForCategory(
    { id: 'svc1', categoryId: 'estancias-villa', cap: 5 },
    [pass({ categoryId: 'estancias-villa' })]);
  assert.deepEqual([estancias[0].available, estancias[0].unitLabel], [4, 'unidades']);
});

test('boatbooker todas: sin capacidad configurada, vacío honesto', () => {
  for (const categoryId of H.REVIEW_CATEGORIES) {
    assert.deepEqual(H.availabilityForCategory({ id: 'svc1', categoryId }, []), [], categoryId);
  }
  assert.deepEqual(H.availabilityForCategory({ id: 'svc1', categoryId: 'movilidad', cap: 9 }, []), []);
});

test('boatbooker todas: reseña solo pase usado, toda categoría, no taxi', () => {
  for (const categoryId of H.REVIEW_CATEGORIES) {
    assert.equal(H.canReviewPass(pass({ categoryId }), 'exp1'), true, categoryId);
    assert.equal(H.canReviewPass(pass({ categoryId, status: 'Activo' }), 'exp1'), false, categoryId);
  }
  assert.equal(H.canReviewPass(pass({ categoryId: 'movilidad' }), 'exp1'), false);
  const acc = { id: 'exp1', name: 'Explorador', reviews: [] };
  const res = H.createReview(acc, pass({ categoryId: 'eventos' }), { stars: 5, text: 'Bien' });
  assert.equal(res.ok, true);
  assert.equal(res.review.categoryId, 'eventos');
});

test('boatbooker todas: ficha, campos colaborador y reglas generalizados', () => {
  assert.match(appSrc, /REVIEW_CATEGORIES\.includes\(card\.categoryId\)/);
  assert.doesNotMatch(appSrc, /inclusions: state\.draftCategory === 'mar-tours'/);
  assert.match(rules, /lineActive\(uid, resource\.data\.categoryId\)/);
  assert.match(rules, /categoryId in \['mesas-clubes', 'mar-tours', 'playa-day-pass', 'eventos', 'estancias-villa'\]/);
  assert.match(rules, /reviewPass\(\)\.categoryId == request\.resource\.data\.categoryId/);
  assert.match(rules, /reviewPass\(\)\.status == 'Usado'/);
});

test('pantalla negra: watchdog exige pintado real y splash fijo sin CSS', () => {
  assert.match(indexHtml, /__hxPainted/);
  assert.match(indexHtml, /if \(window\.__hxPainted\) return;/);
  assert.match(indexHtml, /id="hx-boot-splash" style="position:fixed;inset:0/);
  assert.match(indexHtml, /rel="preload" as="style"[^>]*mapbox-gl\.css|mapbox-gl\.css" rel="preload"/);
  const deferCount = (indexHtml.match(/<script defer src="\//g) || []).length;
  assert.ok(deferCount >= 12, 'scripts locales diferidos: ' + deferCount);
  assert.doesNotMatch(indexHtml, /<script src="\//);
});

test('pantalla negra: todo render protegido, recuperación y aviso', () => {
  assert.match(appSrc, /function renderAfterPhone\(\) \{[\s\S]*?renderAfterPhoneInner\(\);[\s\S]*?hxMarkPainted\(\);/);
  assert.match(appSrc, /sanitizeStateForBoot\(true\);\s*\n\s*renderAfterPhoneInner\(\);/, 'sanea conservando la pantalla pedida, sin caer en silencio a Explorar');
  assert.match(appSrc, /function hxBootNotice\(err\)/);
  assert.match(appSrc, /Algo no cargó en este dispositivo/);
});
