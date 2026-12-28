const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const F = require('../public/hx-features.js');
const H = require('../public/hype-services.js');
const C = require('../public/hx-cloud.js');

const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const app = read('public/app.js');
const index = read('public/index.html');
const css = read('public/styles.css');
const cloud = read('public/hx-cloud.js');
const rules = read('firestore.rules');
const storageRules = read('storage.rules');
const firebaseJson = JSON.parse(read('firebase.json'));

const card = (overrides = {}) => ({
  id: 'svc-1', ownerId: 'owner-1', status: 'ACTIVE',
  categoryId: 'mesas-clubes', categoryTitle: 'Mesas y Clubes',
  type: 'Restaurantes', name: 'Milk Shake', zone: 'Zócalo',
  schedule: 'Lun a Dom · 12:00–22:00', finalPrice: 110,
  reportPrice: 100, unit: 'por persona', lat: 16.85, lng: -99.90,
  ...overrides
});

test('Aura: solo ACTIVE, máximo 3, acentos e intención, sin inventos', () => {
  const cards = [
    card(),
    card({ id: 'svc-2', name: 'Cena Diamante', zone: 'Diamante', finalPrice: null }),
    card({ id: 'svc-3', name: 'Bar Zócalo', type: 'Bares' }),
    card({ id: 'svc-4', name: 'Restaurante Cuatro' }),
    card({ id: 'svc-pending', name: 'Restaurante Zócalo pendiente', status: 'PENDING_REVIEW' }),
    card({ id: 'svc-suspended', name: 'Restaurante Zócalo pausado', status: 'SUSPENDED' }),
    card({ id: 'taxi-1', categoryId: 'movilidad', categoryTitle: 'HYPE TAXI', type: 'HYPE GO', name: 'Taxi Zócalo' })
  ];
  const results = F.auraRecommendations(cards, 'quiero cenar en el zocalo');
  assert.equal(results.length, 3);
  assert.ok(results.every(r => r.card.status === 'ACTIVE'));
  assert.ok(!results.some(r => r.card.id === 'taxi-1'));
  assert.equal(results[0].card.id, 'svc-1');
  assert.equal(F.auraRecommendations(cards, 'zxqvbn').length, 0);
  assert.match(app, /auraRecommendations\(H\.publicServiceCards/);
  assert.match(app, /Precio por confirmar/);
  assert.match(app, /data-aura-open/);
});

test('carga diferida: MapLibre y QRCode no bloquean el arranque', () => {
  assert.doesNotMatch(index, /maplibre-gl[^"']*\.(?:js|css)/);
  assert.doesNotMatch(index, /<script[^>]+src="[^"]*qrcode/i);
  assert.match(app, /function loadMapLibre\(\)/);
  assert.match(app, /ensureMapProvider/);
  assert.match(app, /function loadQrCode\(\)/);
  assert.match(app, /pass-qr-code/);
  assert.match(index, /hx-features\.js\?v=20261228a/);
});

test('estados visibles en español y conexión honesta con reintento', () => {
  assert.equal(F.statusLabel('DRAFT'), 'Borrador');
  assert.equal(F.statusLabel('PENDING_REVIEW'), 'En revisión');
  assert.equal(F.statusLabel('ACTIVE'), 'Activo');
  assert.equal(F.statusLabel('SUSPENDED'), 'Pausado');
  assert.match(F.connectionLabel('sin-senal'), /Sin señal/);
  assert.match(F.connectionLabel('error-guardado'), /No se pudo guardar/);
  assert.doesNotMatch(app, /Solo líneas ACTIVE|está ACTIVE|esté ACTIVE|línea ACTIVE y En línea|quedó ACTIVO|quedó PAUSADO/);
  assert.match(app, /data-cloud-retry/);
  assert.match(app, /addEventListener\('offline'/);
  assert.match(app, /addEventListener\('online'/);
  assert.match(cloud, /error-guardado/);
  assert.match(cloud, /retrySave/);
});

test('precio taxi completo: tarifa + 5% y por confirmar sin tarifa real', () => {
  assert.deepEqual(F.taxiFareBreakdown(135), {
    fare: 135, commissionPct: 5, commissionAmount: 6.75,
    finalPrice: 141.75, driverAmount: 135, status: 'confirmado'
  });
  assert.deepEqual(F.taxiFareBreakdown(null), {
    fare: null, commissionPct: 5, commissionAmount: null,
    finalPrice: null, driverAmount: null, status: 'por-confirmar'
  });
  const trip = H.buildTripRequest({
    explorerUid: 'exp', serviceType: 'HYPE GO', originText: 'A', destText: 'B',
    fare: 135, now: 1000
  });
  assert.equal(trip.finalPrice, 141.75);
  assert.equal(trip.requestExpiresAt, 16000);
  assert.match(app, /fareBreakdownHtml\(fare, false\)/);
  assert.match(app, /El conductor recibe íntegra su tarifa/);
  assert.doesNotMatch(app, /MXN 110/);
});

test('descubribilidad de modos y sistema visual mínimo', () => {
  const hint = F.modeHint([{ label: 'Explorador' }, { label: 'Conductor' }], false);
  assert.match(hint.title, /desde tu perfil/);
  assert.match(hint.text, /Explorador y Conductor/);
  assert.equal(F.modeHint([{ label: 'Explorador' }], true), null);
  assert.match(app, /modeHintHtml\(\)/);
  assert.match(app, /hx_mode_hint_dismissed/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /font-size:\s*12px/);
  assert.match(css, /font-size:\s*14px/);
  assert.match(css, /hx-driver-glass/);
  assert.match(css, /hx-qr-camera/);
  assert.match(app, /hx-empty-action/);
});

test('conductor: 8 pasos, cuenta regresiva, espera, ganancias y calificación', () => {
  assert.equal(F.driverStep({ online: false }).step, 1);
  assert.equal(F.driverStep({ online: true }).step, 2);
  assert.equal(F.driverStep({ online: true, incomingTrip: { status: 'SOLICITADO' } }).step, 3);
  assert.equal(F.driverStep({ online: true, activeTrip: { status: 'EN_CAMINO' } }).step, 4);
  assert.equal(F.driverStep({ online: true, activeTrip: { status: 'LLEGO' } }).step, 5);
  assert.equal(F.driverStep({ online: true, activeTrip: { status: 'LLEGO' }, cameraOpen: true }).step, 6);
  assert.equal(F.driverStep({ online: true, activeTrip: { status: 'EN_VIAJE' } }).step, 7);
  assert.equal(F.driverStep({ online: true, completedTrip: { status: 'COMPLETADO' } }).step, 8);
  assert.equal(F.requestSecondsLeft({ requestExpiresAt: 16000 }, 1000), 15);
  assert.equal(F.waitingSeconds({ arrivedAt: 1000 }, 61000), 60);
  const earnings = F.driverEarnings([
    { status: 'COMPLETADO', fare: 135 },
    { status: 'COMPLETADO', fare: null },
    { status: 'EN_VIAJE', fare: 500 }
  ]);
  assert.equal(earnings.driverAmount, 135);
  assert.equal(earnings.commissionAmount, 6.75);
  assert.equal(earnings.unconfirmed, 1);
  assert.equal(F.ratingSummary([{ driverRatingByExplorer: 5 }, { driverRatingByExplorer: 4 }], 'driverRatingByExplorer').average, 4.5);
  assert.match(app, /Ya llegué/);
  assert.match(app, /Minimizar cámara/);
  assert.match(app, /No se presentó/);
  assert.match(app, /Mis datos de conductor/);
});

test('QR conductor: correcto inicia; incorrecto, usado, otro viaje y offline no', () => {
  const trip = {
    id: 'trip-1', status: 'LLEGO', driverUid: 'driver-1', passFolio: 'HX-ABC234'
  };
  const correct = 'HYPE-WALLET|HX-ABC234|trip:trip-1|driver-1|trip-1|driver-1';
  assert.equal(F.checkTripQr(trip, correct).ok, true);
  assert.equal(F.checkTripQr(trip, 'HYPE-WALLET|HX-XYZ789|trip:trip-1|driver-1|trip-1|driver-1').ok, false);
  assert.equal(F.checkTripQr({ ...trip, qrUsedAt: 123 }, correct).reason, 'usado');
  assert.equal(F.checkTripQr(trip, 'HYPE-WALLET|HX-ABC234|trip:trip-2|driver-1|trip-2|driver-1').reason, 'otro-viaje');
  const offline = F.checkTripQr(trip, correct, { online: false });
  assert.equal(offline.ok, false);
  assert.equal(offline.pendingSync, true);
  assert.match(app, /state\.driverQrCameraOpen = true/);
  assert.match(app, /recordTripEvent/);
  assert.match(rules, /qrVerifiedAt[^\n]*> 0/);
});

test('flotilla: permisos puros, staff con unidad y mapeo cloud', () => {
  assert.equal(F.canFleetAction({ isFleetOwner: true }, 'agregar-trabajador'), true);
  assert.equal(F.canFleetAction({}, 'aceptar-viaje', { role: 'conductor-flotilla', active: true }), true);
  assert.equal(F.canFleetAction({}, 'ver-ingresos-flotilla', { role: 'conductor-flotilla', active: true }), false);
  assert.equal(F.canFleetAction({}, 'escanear-qr', { role: 'staff-escaneo', active: true }), true);
  assert.equal(F.canFleetAction({}, 'aceptar-viaje', { role: 'staff-escaneo', active: true }), false);

  const owner = H.createPartnerAccount({ id: 'owner', name: 'Flotilla', email: 'fleet@example.com' });
  const added = H.addStaff(owner, {
    name: 'Luis', email: 'luis@example.com', role: 'conductor-flotilla',
    serviceType: 'HYPE GO', unitId: 'Unidad 1', vehicle: 'Vocho 2001', plates: 'ABC-123'
  });
  assert.equal(added.ok, true);
  const docs = C.accountToCloudDocs(owner);
  assert.equal(docs.fleetWorkers.length, 1);
  assert.equal(docs.fleetWorkers[0].id, 'luis@example.com');
  assert.deepEqual(docs.allyPrivate.scanStaffEmails, []);
  assert.ok(!('scanStaffEmails' in docs.ally) && !('whatsapp' in docs.ally));
  assert.match(rules, /fleetWorkers/);
  assert.match(app, /Conductor de flotilla/);
  assert.match(app, /Conductor \/ Viajes \/ Ganancias \/ Mis datos|driver:mis-datos/);
});

test('FCM: cliente, service worker, token por dispositivo y límite VAPID', () => {
  const sw = read('public/firebase-messaging-sw.js');
  const config = read('public/firebase-config.js');
  assert.match(cloud, /registerPushDevice/);
  assert.match(cloud, /collection\('devices'\)/);
  assert.match(sw, /firebase-messaging-compat/);
  assert.match(sw, /onBackgroundMessage/);
  assert.match(config, /HX_FCM_VAPID_KEY\s*=\s*''/);
  assert.equal(F.fcmReadiness({ supported: true, vapidKey: '' }).reason, 'falta-vapid');
  assert.match(app, /Activar notificaciones/);
  assert.match(rules, /match \/devices\/\{deviceId\}/);
  assert.ok(firebaseJson.hosting.some(h => h.target === 'lab'));
  assert.ok(firebaseJson.hosting.some(h => h.target === 'pilot'));
});

test('Storage: subida durable, fallback, reglas dueño/admin/público activo', () => {
  assert.match(cloud, /async uploadFile/);
  assert.match(cloud, /firebase-storage-compat/);
  assert.match(app, /uploadImageWithFallback/);
  assert.match(app, /Storage no está disponible todavía/);
  assert.match(storageRules, /private\/\{uid\}/);
  assert.match(storageRules, /public\/\{uid\}/);
  assert.match(storageRules, /tieneLineaActiva/);
  assert.equal(firebaseJson.storage.rules, 'storage.rules');

  const owner = H.createPartnerAccount({ id: 'owner', name: 'Ana', email: 'ana@example.com' });
  H.addServiceLine(owner, 'mesas-clubes');
  H.addMedia(owner, 'mesas-clubes', {
    name: 'local.jpg', kind: 'image',
    url: 'https://example.com/local.jpg', path: 'public/owner/galeria/local.jpg'
  });
  H.addLineEvidence(owner, 'mesas-clubes', 'licensePhoto', 'licencia.pdf', {
    name: 'licencia.pdf', url: 'https://example.com/licencia.pdf',
    path: 'private/owner/evidencia/licencia.pdf', kind: 'document'
  });
  const docs = C.accountToCloudDocs(owner);
  assert.equal(docs.media[0].url, 'https://example.com/local.jpg');
  assert.equal(docs.user.interview['mesas-clubes'].evidenceFiles.licensePhoto.url, 'https://example.com/licencia.pdf');
});

test('colaborador: progreso, corte, reserva pendiente y decisión', () => {
  const owner = H.createPartnerAccount({ id: 'owner', name: 'Ana', email: 'ana@example.com' });
  H.addServiceLine(owner, 'mesas-clubes');
  const progress = F.collaboratorProgress(owner, H.CATEGORY_REQUIREMENTS);
  assert.ok(progress.scorePct < 100);
  assert.ok(progress.missing.some(m => m.module === 'aura'));
  assert.ok(progress.missing.some(m => m.module === 'menu'));

  const cut = F.incomeCut({
    totalReport: 100, totalCommission: 10, totalFinal: 110, pendingCount: 1
  }, owner);
  assert.equal(cut.earned, 100);
  assert.equal(cut.hype, 10);
  assert.match(cut.payoutLabel, /por definir/);

  const pass = { folio: 'HX-1', status: 'Activo', decisionStatus: 'pendiente' };
  assert.equal(F.reservationDecision(pass, 'aceptada').ok, true);
  assert.equal(F.reservationDecision(pass, 'rechazada').pass.status, 'Cancelado');
  assert.equal(F.reservationDecision({ ...pass, decisionStatus: 'aceptada' }, 'rechazada').ok, false);
  assert.equal(C.canDecideReservation({ uid: 'owner' }, { ownerId: 'owner', decisionStatus: 'pendiente' }), true);
  const explorer = H.createPartnerAccount({ id: 'explorer', name: 'Eva' });
  explorer.passes.push(
    { folio: 'HX-PEND22', ownerId: 'owner', status: 'Activo', decisionStatus: 'pendiente', reportPrice: 100, commissionAmount: 10, finalPrice: 110, paymentMethod: 'efectivo', name: 'Mesa', type: 'Restaurantes', createdAt: new Date().toISOString() },
    { folio: 'HX-OK2345', ownerId: 'owner', status: 'Activo', decisionStatus: 'aceptada', reportPrice: 200, commissionAmount: 20, finalPrice: 220, paymentMethod: 'tarjeta', name: 'Mesa', type: 'Restaurantes', createdAt: new Date().toISOString() }
  );
  const analytics = H.collaboratorAnalytics([owner, explorer], 'owner');
  assert.equal(analytics.pendingCount, 1);
  assert.equal(analytics.totalReport, 200);
  assert.equal(analytics.totalCommission, 20);
  assert.equal(analytics.totalFinal, 220);
  assert.match(app, /data-reservation-decision/);
  assert.match(cloud, /decideReservation/);
  assert.match(rules, /decisionStatus/);
});

test('admin: urgencia, anomalías y timeline con datos existentes', () => {
  const alerts = [
    { id: 'a', kind: 'datos', title: 'Fotos 0/12', detail: 'sin fotos', entryKey: 'line:1:mesas-clubes' },
    { id: 'b', kind: 'decision', title: 'Decisión pendiente', detail: 'evidencia no visible', entryKey: 'line:1:mesas-clubes' }
  ];
  const entries = [{ key: 'line:1:mesas-clubes', status: 'PENDING_REVIEW', submittedAt: '2026-12-18T00:00:00.000Z' }];
  const ordered = F.adminUrgency(alerts, entries, Date.parse('2026-12-20T00:00:00.000Z'));
  assert.equal(ordered[0].id, 'b');
  assert.ok(ordered[0].urgencyScore > ordered[1].urgencyScore);

  const owner = H.createPartnerAccount({ id: 'owner', name: 'Ana' });
  H.addServiceLine(owner, 'mesas-clubes');
  owner.lines['mesas-clubes'].evidence.licensePhoto = 'licencia.pdf';
  owner.services.push({
    id: 'svc-zero', categoryId: 'mesas-clubes', type: 'Restaurantes',
    name: 'Sin precio', price: 0, from: '12:00', to: '12:00', open24: false, media: []
  });
  const anomalies = F.adminAnomalies([owner]);
  assert.ok(anomalies.some(a => a.kind === 'precio-cero'));
  assert.ok(anomalies.some(a => a.kind === 'fotos-faltantes'));
  assert.ok(anomalies.some(a => a.kind === 'horario-por-confirmar'));
  assert.ok(anomalies.some(a => a.kind === 'evidencia-no-visible'));

  const timeline = F.adminTimeline(owner, {
    passes: [{ folio: 'HX-1', name: 'Mesa', createdAt: '2026-12-19T00:00:00.000Z', decisionStatus: 'aceptada', decisionAt: '2026-12-19T01:00:00.000Z', status: 'Activo' }]
  });
  assert.ok(timeline.some(e => e.title === 'Reserva aceptada'));
  assert.match(app, /adminUrgency/);
  assert.match(app, /adminAnomalies/);
  assert.match(app, /adminTimeline/);
});

test('explorador: favoritos, repetir, estado en vivo y offline', () => {
  assert.deepEqual(F.toggleFavorite([], 'svc-1'), ['svc-1']);
  assert.deepEqual(F.toggleFavorite(['svc-1'], 'svc-1'), []);
  assert.equal(F.favoriteCards([card(), card({ id: 'svc-2', status: 'SUSPENDED' })], ['svc-1', 'svc-2']).length, 1);
  const repeat = F.repeatCandidates([
    { folio: 'HX-1', serviceId: 'svc-1', status: 'Usado', decisionStatus: 'aceptada', createdAt: '2026-12-19' },
    { folio: 'HX-2', serviceId: 'svc-off', status: 'Usado', decisionStatus: 'aceptada' }
  ], [card()]);
  assert.equal(repeat.length, 1);
  assert.equal(repeat[0].card.id, 'svc-1');
  assert.equal(F.liveReservation([], [{ status: 'EN_CAMINO' }]).kind, 'viaje');
  assert.equal(F.liveReservation([{ folio: 'HX-1', status: 'Activo', decisionStatus: 'pendiente' }], []).kind, 'reserva');
  assert.match(app, /hx_offline_snapshot_v1/);
  assert.match(app, /Sin señal: estás viendo tus pases guardados/);
  assert.match(app, /data-favorite-card/);
  assert.match(app, /Reservar otra vez/);
});

test('embudo: eventos saneados, resumen y reglas sin datos sensibles', () => {
  const event = F.sanitizeFunnelEvent({
    type: 'busca', sessionId: 'ses-1', accountUid: 'u1',
    categoryId: 'mesas-clubes', resultCount: 3,
    query: 'quiero cenar', email: 'a@example.com', phone: '7441234567'
  });
  assert.deepEqual(Object.keys(event).sort(), [
    'accountUid', 'at', 'categoryId', 'paymentMethod',
    'resultCount', 'serviceId', 'sessionId', 'type'
  ]);
  const summary = F.funnelSummary([
    { type: 'entra', sessionId: 's1' },
    { type: 'busca', sessionId: 's1', resultCount: 2 },
    { type: 'reserva', sessionId: 's1' },
    { type: 'paga', sessionId: 's1', paymentMethod: 'efectivo' },
    { type: 'repite', sessionId: 's1' }
  ]);
  assert.deepEqual(summary.map(r => r.count), [1, 1, 1, 1, 1]);
  assert.equal(summary[1].conversionFromPrev, 100);
  assert.match(app, /trackFunnel\('entra'/);
  assert.match(app, /trackFunnel\('busca'/);
  assert.match(app, /trackFunnel\('reserva'/);
  assert.match(app, /trackFunnel\('paga'/);
  assert.match(app, /trackFunnel\('repite'/);
  assert.match(rules, /funnelEvents/);
  assert.match(cloud, /recordFunnelEvent/);
});

test('mapeo cloud conserva favoritos, perfil conductor y media durable', () => {
  const owner = H.createPartnerAccount({ id: 'owner', name: 'Ana', email: 'ana@example.com' });
  owner.favorites = ['svc-1'];
  owner.driverProfile = { unitId: 'Unidad 1', vehicle: 'Vocho', plates: 'ABC-123' };
  owner.payoutSchedule = '';
  const docs = C.accountToCloudDocs(owner);
  assert.deepEqual(docs.user.favorites, ['svc-1']);
  assert.equal(docs.user.driverProfile.vehicle, 'Vocho');
  assert.match(cloud, /favorites/);
  assert.match(cloud, /driverProfile/);
  assert.match(cloud, /evidenceFiles/);
  assert.match(rules, /tripEvents/);
  assert.match(rules, /fleetWorkers/);
});
