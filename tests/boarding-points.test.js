'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const H = require('../public/hype-services.js');
const F = require('../public/hx-features.js');
const C = require('../public/hx-cloud.js');

const POINTS = [
  { id: 'boarding-1', label: 'Puerto Marqués', zone: 'Diamante', lat: 16.815, lng: -99.835 },
  { id: 'boarding-2', label: 'Malecón del Zócalo', zone: 'Tradicional', lat: 16.845, lng: -99.902 }
];

let accountSeq = 0;
function account(email, name) {
  accountSeq += 1;
  return H.createPartnerAccount({ id: 'boarding-' + accountSeq, email, name });
}

function seaWolfOwner() {
  const owner = account('rebeca@example.com', 'Rebeca Arizmendi');
  H.addServiceLine(owner, 'mar-tours');
  H.setLineBoardingPoints(owner, 'mar-tours', POINTS);
  const added = H.addService(owner, {
    categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF', price: 3000,
    unit: 'por hora', cap: '15', from: '09:00', to: '18:00',
    days: H.WEEK_DAYS.slice(), boardingPoints: POINTS
  });
  assert.equal(added.ok, true, (added.errors || []).join('. '));
  return { owner, service: added.service };
}

test('abordaje: migración legacy conserva texto combinado y no inventa punto 2', () => {
  const migrated = H.migrateBoardingPoints({
    detail: 'Puerto Marques y Malecon del zocalo', zone: '', lat: 16.83, lng: -99.87
  });
  assert.equal(migrated.length, 2);
  assert.equal(migrated[0].label, 'Puerto Marques y Malecon del zocalo');
  assert.equal(migrated[0].lat, 16.83);
  assert.equal(migrated[1].label, '');
  assert.equal(migrated[1].lat, null);
  assert.equal(H.hasTwoBoardingPoints(migrated), false);
  assert.deepEqual(H.boardingPointErrors(migrated), [
    'Escribe el nombre del punto de abordaje 2',
    'Marca el pin del punto de abordaje 2 en el mapa'
  ]);
});

test('abordaje: validación exige nombres, pines válidos y distintos solo en Mar y Tours', () => {
  const owner = account('validacion@example.com', 'Validación');
  const samePin = H.addService(owner, {
    categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF', price: 3000,
    boardingPoints: [POINTS[0], { ...POINTS[1], lat: POINTS[0].lat, lng: POINTS[0].lng }]
  });
  assert.equal(samePin.ok, false);
  assert.match(samePin.errors.join('. '), /ubicaciones distintas/);

  const invalid = H.validateServiceInput({
    categoryId: 'mar-tours', type: 'Yates', name: 'SEA WOLF', price: 3000,
    boardingPoints: [POINTS[0], { ...POINTS[1], lat: 999, lng: -99.9 }]
  });
  assert.match(invalid.join('. '), /pin del punto de abordaje 2/);

  const restaurant = H.addService(owner, {
    categoryId: 'mesas-clubes', type: 'Restaurantes', name: 'Una ubicación',
    price: 250, detail: 'Centro', lat: 16.85, lng: -99.9
  });
  assert.equal(restaurant.ok, true, (restaurant.errors || []).join('. '));
  assert.deepEqual(restaurant.service.boardingPoints, []);
});

test('abordaje: guardar dos puntos deriva detail/lat/lng legacy del punto 1', () => {
  const { service } = seaWolfOwner();
  assert.equal(service.detail, 'Puerto Marqués');
  assert.equal(service.zone, 'Diamante');
  assert.equal(service.lat, POINTS[0].lat);
  assert.equal(service.lng, POINTS[0].lng);
  assert.equal(service.boardingPoints[1].label, 'Malecón del Zócalo');
});

test('abordaje: entrevista, checklist, progreso y anomalías exigen dos puntos', () => {
  const owner = account('entrevista@example.com', 'Entrevista');
  H.addServiceLine(owner, 'mar-tours');
  H.setLineAnswer(owner, 'mar-tours', 'dock', 'Puerto Marqués');
  H.setLineAnswer(owner, 'mar-tours', 'pinLat', String(POINTS[0].lat));
  H.setLineAnswer(owner, 'mar-tours', 'pinLng', String(POINTS[0].lng));
  assert.ok(H.lineChecklist(owner, 'mar-tours').missingQuestions.includes('boardingPoints'));
  const interview = H.buildInterview(owner);
  const step = interview.find(s => s.kind === 'boarding-points');
  assert.ok(step);
  assert.equal(step.done, false);
  assert.match(step.prompt, /dos puntos de abordaje/);
  owner.lines['mar-tours'].status = 'PENDING_REVIEW';
  assert.ok(F.adminAnomalies([owner]).some(a => a.kind === 'abordaje-incompleto'));
  assert.ok(F.collaboratorProgress(owner, H.CATEGORY_REQUIREMENTS)
    .missing.some(m => /Dos ubicaciones de abordaje/.test(m.label)));

  H.setLineBoardingPoints(owner, 'mar-tours', POINTS);
  assert.ok(!H.lineChecklist(owner, 'mar-tours').missingQuestions.includes('boardingPoints'));
  assert.equal(H.buildInterview(owner)
    .find(s => s.kind === 'boarding-points').done, true);
  const checklist = H.adminChecklist(owner, { kind: 'line', categoryId: 'mar-tours', line: owner.lines['mar-tours'] }).items;
  assert.equal(checklist.find(i => i.label === 'Punto de abordaje 1 con pin').ok, true);
  assert.equal(checklist.find(i => i.label === 'Punto de abordaje 2 con pin').ok, true);
});

test('abordaje: catálogo una tarjeta, mapa dos pines y pase guarda punto elegido', () => {
  const { owner, service } = seaWolfOwner();
  assert.equal(H.adminReviewService(owner, service.id, 'accept', { admin: 'One By Pro' }).ok, true);
  const cards = H.publicServiceCards([owner]);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].boardingPoints.length, 2);
  const pins = H.mapPins([owner]);
  assert.equal(pins.length, 2);
  assert.equal(new Set(pins.map(p => p.id)).size, 2);
  assert.ok(pins.every(p => p.cardId === cards[0].id));
  assert.deepEqual(pins.map(p => p.boardingPointLabel), ['Puerto Marqués', 'Malecón del Zócalo']);

  const explorer = account('explorador@example.com', 'Explorador');
  const pass = H.createPass([owner, explorer], explorer.id, cards[0], {
    paymentMethod: 'tarjeta', boardingPointId: 'boarding-2'
  });
  assert.equal(pass.ok, true);
  assert.equal(pass.pass.boardingPointId, 'boarding-2');
  assert.equal(pass.pass.boardingPointLabel, 'Malecón del Zócalo');
  assert.equal(pass.pass.boardingPointLat, POINTS[1].lat);
  const invalid = H.createPass([owner, explorer], explorer.id, cards[0], { boardingPointId: 'boarding-9' });
  assert.equal(invalid.ok, false);
  assert.match(invalid.error, /punto de abordaje válido/);
});

test('abordaje: legacy ACTIVE con un punto no inventa segundo y Aura busca por punto 2', () => {
  const legacy = account('legacy@example.com', 'Legacy');
  H.addServiceLine(legacy, 'mar-tours');
  legacy.lines['mar-tours'].status = 'ACTIVE';
  legacy.lines['mar-tours'].answers = {
    serviceName: 'SEA WOLF', dock: 'Puerto Marqués', zone: 'Diamante',
    pinLat: String(POINTS[0].lat), pinLng: String(POINTS[0].lng)
  };
  const legacyCards = H.publicServiceCards([legacy]);
  assert.equal(legacyCards[0].boardingPoints.length, 1);
  assert.equal(H.mapPins([legacy]).length, 1);

  const { owner, service } = seaWolfOwner();
  assert.equal(H.adminReviewService(owner, service.id, 'accept', { admin: 'One By Pro' }).ok, true);
  const cards = H.publicServiceCards([owner]);
  const aura = F.auraRecommendations(cards, 'yate en Malecón del Zócalo');
  assert.equal(aura.length, 1);
  assert.equal(aura[0].card.boardingPoints.length, 2);
  assert.ok(aura[0].reasons.some(r => /abordaje/.test(r)));
});

test('abordaje: nube ida/vuelta, catálogo ACTIVE y merge conserva versión completa', () => {
  const { owner, service } = seaWolfOwner();
  assert.equal(H.adminReviewService(owner, service.id, 'accept', { admin: 'One By Pro' }).ok, true);
  const explorer = account('nube-explorador@example.com', 'Explorador nube');
  const card = H.publicServiceCards([owner])[0];
  H.createPass([owner, explorer], explorer.id, card, { boardingPointId: 'boarding-2' });

  const docs = C.accountToCloudDocs(owner);
  assert.equal(docs.user.interview['mar-tours'].answers.boardingPoints.length, 2);
  assert.equal(docs.lines['mar-tours'].answersPublic.boardingPoints.length, 2);
  assert.equal(docs.services[service.id].boardingPoints[1].label, 'Malecón del Zócalo');
  const restored = C.cloudDocsToAccount(owner.id, docs);
  assert.equal(restored.services[0].boardingPoints.length, 2);
  assert.equal(restored.lines['mar-tours'].answers.boardingPoints[0].label, 'Puerto Marqués');

  const explorerDocs = C.accountToCloudDocs(explorer);
  const passDoc = explorerDocs.passes[0];
  assert.equal(passDoc.boardingPointLabel, 'Malecón del Zócalo');
  const catalogAccounts = C.catalogAccountsFromDocs([{
    uid: owner.id, ally: docs.ally, lines: docs.lines, services: docs.services, media: docs.media
  }]);
  const catalog = H.publicServiceCards(catalogAccounts);
  assert.equal(catalog.length, 1);
  assert.equal(catalog[0].boardingPoints.length, 2);

  const cloudIncomplete = JSON.parse(JSON.stringify(restored));
  cloudIncomplete.services[0].boardingPoints = [POINTS[0]];
  cloudIncomplete.lines['mar-tours'].answers.boardingPoints = [POINTS[0]];
  const merged = C.mergeLocalIntoCloud(cloudIncomplete, owner);
  assert.equal(merged.services[0].boardingPoints.length, 2);
  assert.equal(merged.lines['mar-tours'].answers.boardingPoints.length, 2);
});

test('visual: un avatar opaco, modo solo en Cuenta, barra y chips sin azul', () => {
  const app = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '../public/styles.css'), 'utf8');

  assert.match(app, /Ubicaciones de abordaje/);
  assert.match(app, /Marcar punto \$\{i \+ 1\}/);
  assert.match(app, /data-draft-boarding-map/);
  assert.match(app, /data-int-boarding-map/);
  assert.match(app, /data-boarding-choice/);
  assert.match(app, /Elige tu punto de abordaje/);

  const profileFn = app.slice(app.indexOf('function hxProfileHtml'), app.indexOf('function boardingPointsListHtml'));
  assert.doesNotMatch(profileFn, /hx-mode-menu|data-profile-mode/);
  assert.match(profileFn, /hx-avatar-initials/);
  assert.match(app, /hxModeSwitchHtml\(\)/);
  assert.doesNotMatch(app, /hxModeSwitchHtml\('(?:left|right)'\)/); // modo solo en Cuenta/perfil (Pedro 2026-12-21)
  assert.match(app, /hx-account-topbar/);
  assert.doesNotMatch(app, /hx-home-mode-row/);
  assert.match(app, /hx-admin-title-row/);

  assert.match(css, /\.hx-profile-avatar[\s\S]*background: linear-gradient\(145deg, #2c2c2e/);
  assert.match(css, /\.lg-night \.hx-profile-avatar[\s\S]*background: linear-gradient\(145deg, #ffffff/);
  assert.match(css, /\.hx-profile-avatar[\s\S]*border: 1\.5px solid/);
  assert.match(css, /\.hx-mode-switch-btn \{[\s\S]*min-height: 44px/);
  assert.match(css, /\.hx-mode-switch-btn \{[\s\S]*background: linear-gradient/);
  assert.match(css, /\.hx-profile-menu\.hx-mode-menu \{[\s\S]*z-index: 960/);
  assert.match(css, /\.hx-profile-menu\.hx-mode-menu \{[\s\S]*background: linear-gradient/);
  assert.match(css, /\.hx-account-topbar \.hx-profile-menu\.hx-mode-menu \{[\s\S]*position: relative/);
  assert.match(css, /\.hx-bottom-nav-wrap \{[\s\S]*left: 8px;[\s\S]*right: 8px;/);
  assert.match(css, /\.hx-bottom-nav \{[\s\S]*width: 100%;[\s\S]*overflow-x: auto;/);
  assert.match(css, /\.hx-bottom-nav-btn \{[\s\S]*flex: 1 1 0;[\s\S]*min-width: 0;/);
  assert.match(css, /\.draft-day-btn::selection[\s\S]*background: transparent/);
  assert.match(css, /-webkit-tap-highlight-color: transparent/);
});
