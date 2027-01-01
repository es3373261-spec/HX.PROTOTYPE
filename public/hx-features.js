// HX.PROTOTYPE — funciones puras de áreas de oportunidad aprobadas por
// Pedro el 2026-12-20. Sin DOM, sin red y sin datos inventados: Aura solo
// ordena tarjetas ACTIVE reales, el taxi solo calcula si existe tarifa y
// las métricas solo resumen eventos/datos ya existentes.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXFeatures = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const TAXI_COMMISSION_PCT = 5;
  const FUNNEL_EVENTS = ['entra', 'busca', 'reserva', 'paga', 'repite'];
  const STATUS_LABELS = {
    DRAFT: 'Borrador',
    PENDING_REVIEW: 'En revisión',
    ACTIVE: 'Activo',
    SUSPENDED: 'Pausado',
    Activo: 'Activo',
    Usado: 'Usado',
    Cancelado: 'Cancelado',
    Rechazado: 'Rechazado'
  };
  const TRIP_LABELS = {
    SOLICITADO: 'Buscando conductor',
    EN_CAMINO: 'Tu taxi viene en camino',
    LLEGO: 'Tu taxi llegó',
    EN_VIAJE: 'Viaje en curso',
    COMPLETADO: 'Viaje completado',
    CANCELADO: 'Viaje cancelado'
  };

  const round2 = (n) => Math.round(Number(n) * 100) / 100;
  const isNum = (v) => v != null && v !== '' && Number.isFinite(Number(v));

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function tokens(value) {
    return normalizeText(value).split(/\s+/).filter(Boolean);
  }
  function statusLabel(status) {
    return STATUS_LABELS[status] || 'Por confirmar';
  }
  function tripStatusLabel(status) {
    return TRIP_LABELS[status] || 'Estado por confirmar';
  }
  function passStatusLabel(pass) {
    if (!pass) return 'Por confirmar';
    if (pass.decisionStatus === 'pendiente') return 'Reserva pendiente de aceptación';
    if (pass.decisionStatus === 'rechazada' || pass.status === 'Rechazado') return 'Reserva rechazada';
    if (pass.status === 'Cancelado') return 'Reserva cancelada';
    if (pass.status === 'Usado') return 'Pase usado';
    if (pass.decisionStatus === 'aceptada') return 'Reserva aceptada';
    return statusLabel(pass.status);
  }
  // HYPE Wallet: color por categoría, pestaña y estado corto del pase.
  const PASS_CATEGORY_COLORS = {
    'movilidad': '#16a34a', 'mesas-clubes': '#d97706', 'mar-tours': '#0891b2',
    'playa-day-pass': '#c2a15c', 'eventos': '#7c3aed', 'estancias-villa': '#475569'
  };
  function passCategoryColor(categoryId) {
    return PASS_CATEGORY_COLORS[categoryId] || '#64748b';
  }
  function passBucket(pass) {
    if (!pass) return 'proximos';
    if (pass.status === 'Usado' || pass.status === 'Cancelado' || pass.status === 'Rechazado'
      || pass.decisionStatus === 'rechazada') return 'historial';
    return 'proximos';
  }
  function passShortStatus(pass) {
    if (!pass) return 'POR CONFIRMAR';
    if (pass.decisionStatus === 'pendiente') return 'PENDIENTE';
    if (pass.decisionStatus === 'rechazada' || pass.status === 'Rechazado') return 'RECHAZADO';
    if (pass.status === 'Cancelado') return 'CANCELADO';
    if (pass.status === 'Usado') return 'USADO';
    return 'ACTIVO';
  }
  function connectionLabel(status) {
    return {
      local: 'Modo local: tus cambios viven en este dispositivo.',
      conectando: 'Conectando con la nube…',
      guardando: 'Guardando en la nube…',
      guardado: 'Guardado en la nube · disponible en cualquier dispositivo.',
      'sin-senal': 'Sin señal: tus datos quedan guardados en este dispositivo y se sincronizarán al volver la conexión.',
      'sin-conexion': 'Sin señal: tus datos quedan guardados en este dispositivo y se sincronizarán al volver la conexión.',
      'error-guardado': 'No se pudo guardar en la nube. Tus datos siguen en este dispositivo; toca Reintentar.',
      'error-lectura': 'No se pudo leer la información de la nube. Lo que ves puede estar incompleto; toca Reintentar.'
    }[status] || 'Conectando con la nube…';
  }

  // ---------- Aura fundamentada ----------
  const AURA_INTENTS = [
    { categoryId: 'mesas-clubes', terms: ['cenar', 'cena', 'comer', 'comida', 'restaurante', 'restaurantes', 'mesa', 'bar', 'bares', 'club', 'clubes', 'antro', 'copas', 'mariscos', 'desayuno', 'cafe'] },
    { categoryId: 'mar-tours', terms: ['yate', 'yates', 'lancha', 'embarcacion', 'embarcaciones', 'roqueta', 'jet', 'ski', 'jetski', 'banana', 'buceo', 'snorkel', 'kayak', 'paddle', 'paracaidas', 'tour', 'tours', 'paseo', 'esquiar'] },
    { categoryId: 'playa-day-pass', terms: ['playa', 'camastro', 'camastros', 'day', 'pass', 'club de playa', 'alberca'] },
    { categoryId: 'eventos', terms: ['evento', 'eventos', 'concierto', 'conciertos', 'fiesta', 'fiestas', 'boleto', 'boletos', 'dj'] },
    { categoryId: 'estancias-villa', terms: ['hotel', 'hoteles', 'villa', 'villas', 'casa', 'casas', 'departamento', 'departamentos', 'hospedaje', 'dormir', 'estancia', 'estancias'] },
    { categoryId: 'movilidad', terms: ['taxi', 'traslado', 'transporte', 'conductor', 'chofer'] }
  ];
  const AURA_STOP = new Set(['quiero', 'busco', 'necesito', 'una', 'uno', 'un', 'para', 'con', 'por', 'favor', 'en', 'de', 'del', 'la', 'el', 'los', 'las', 'y', 'o', 'que', 'plan', 'algo', 'hoy', 'manana', 'acapulco', 'hype', 'aura', 'me', 'te', 'se', 'al', 'a']);
  const ZONE_TERMS = ['diamante', 'dorada', 'tradicional', 'caleta', 'caletilla', 'roqueta', 'zocalo', 'costera', 'condesa', 'icacos', 'puerto marques', 'pie de la cuesta', 'malecon', 'centro'];

  function auraIntent(query) {
    const q = ' ' + normalizeText(query) + ' ';
    const categories = [];
    const types = [];
    for (const intent of AURA_INTENTS) {
      if (intent.terms.some(term => q.includes(' ' + normalizeText(term) + ' ') || q.includes(' ' + normalizeText(term)))) {
        categories.push(intent.categoryId);
      }
    }
    const typeTerms = [
      ['Restaurantes', ['restaurante', 'cenar', 'cena', 'comer', 'mesa']],
      ['Bares', ['bar', 'bares', 'copas', 'antro']],
      ['Yates', ['yate', 'yates']],
      ['Paseo en lancha', ['lancha']],
      ['Jet ski', ['jet ski', 'jetski']],
      ['Banana', ['banana']],
      ['Buceo', ['buceo']],
      ['Snorkel', ['snorkel']],
      ['Kayak', ['kayak']],
      ['Paddle', ['paddle']],
      ['Paracaídas', ['paracaidas']],
      ['Camastros', ['camastro', 'camastros']],
      ['Club de playa', ['club de playa']],
      ['Hoteles', ['hotel', 'hoteles']],
      ['Villas', ['villa', 'villas']],
      ['Casas', ['casa', 'casas']],
      ['Departamentos', ['departamento', 'departamentos']],
      ['Conciertos', ['concierto', 'conciertos']],
      ['Fiestas', ['fiesta', 'fiestas']]
    ];
    for (const [type, terms] of typeTerms) {
      if (terms.some(term => q.includes(normalizeText(term)))) types.push(type);
    }
    const zones = ZONE_TERMS.filter(z => q.includes(normalizeText(z)));
    return { categories: [...new Set(categories)], types: [...new Set(types)], zones };
  }

  function haversineKm(a, b) {
    if (!a || !b || !isNum(a.lat) || !isNum(a.lng) || !isNum(b.lat) || !isNum(b.lng)) return null;
    const rad = (d) => Number(d) * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  function boardingPointsOf(record) {
    const r = record || {};
    const raw = Array.isArray(r.boardingPoints) ? r.boardingPoints
      : Array.isArray((r.answers || {}).boardingPoints) ? r.answers.boardingPoints : [];
    return raw.slice(0, 2).map((p, i) => ({
      id: i === 0 ? 'boarding-1' : 'boarding-2',
      label: String((p && (p.label || p.name)) || '').trim(),
      name: String((p && (p.label || p.name)) || '').trim(),
      zone: String((p && p.zone) || '').trim(),
      lat: p && p.lat != null && p.lat !== '' ? Number(p.lat) : null,
      lng: p && p.lng != null && p.lng !== '' ? Number(p.lng) : null
    }));
  }
  function completeBoardingPointsOf(record) {
    return boardingPointsOf(record).filter(p => p.label.length >= 2
      && Number.isFinite(p.lat) && Number.isFinite(p.lng) && p.lat !== 0 && p.lng !== 0
      && p.lat >= -90 && p.lat <= 90 && p.lng >= -180 && p.lng <= 180);
  }
  function hasTwoBoardingPointsOf(record) {
    const points = completeBoardingPointsOf(record);
    return points.length === 2
      && !(Math.abs(points[0].lat - points[1].lat) < 0.000001
        && Math.abs(points[0].lng - points[1].lng) < 0.000001);
  }

  function auraRecommendations(cards, query, opts) {
    const o = opts || {};
    const max = Math.max(1, Math.min(3, Number(o.max) || 3));
    const intent = auraIntent(query);
    const queryTokens = tokens(query).filter(t => !AURA_STOP.has(t) && t.length > 2);
    const favoriteIds = new Set(o.favoriteIds || []);
    const repeatIds = new Set(o.repeatIds || []);
    const scored = [];
    for (const card of cards || []) {
      if (!card || card.status !== 'ACTIVE') continue;
      if (card.categoryId === 'movilidad' && !intent.categories.includes('movilidad') && !o.includeTaxi) continue;
      let score = 0;
      const reasons = [];
      const name = normalizeText(card.name);
      const type = normalizeText(card.type);
      const category = normalizeText(card.categoryTitle || card.categoryId);
      const boardingPoints = completeBoardingPointsOf(card);
      const hay = normalizeText([
        card.name, card.type, card.categoryTitle, card.categoryId, card.desc,
        card.detail, card.zone, card.schedule, card.ownerName,
        ...boardingPoints.map(p => [p.label, p.zone].join(' ')),
        ...(card.menuItems || []).map(m => [m.name, m.desc, m.category].join(' '))
      ].filter(Boolean).join(' '));
      if (intent.categories.includes(card.categoryId)) { score += 45; reasons.push('categoría buscada'); }
      if (intent.types.some(t => normalizeText(t) === type)) { score += 35; reasons.push('tipo buscado'); }
      for (const zone of intent.zones) {
        if (hay.includes(normalizeText(zone))) { score += 22; reasons.push('zona buscada'); break; }
      }
      for (const token of queryTokens) {
        if (name === token) score += 55;
        else if (name.includes(token)) score += 30;
        else if (type.includes(token)) score += 22;
        else if (category.includes(token)) score += 16;
        else if (hay.includes(token)) score += 10;
      }
      if (queryTokens.length && queryTokens.every(t => hay.includes(t))) score += 18;
      if (card.finalPrice != null) score += 4;
      if (card.cover || (card.media || []).length) score += 3;
      if ((card.menuItems || []).length) score += 3;
      if (favoriteIds.has(card.id)) { score += 14; reasons.push('favorito'); }
      if (repeatIds.has(card.id)) { score += 10; reasons.push('ya lo reservaste'); }
      if (boardingPoints.length && intent.zones.some(zone => boardingPoints.some(p =>
        normalizeText(p.label + ' ' + p.zone).includes(normalizeText(zone))))) {
        reasons.push('punto de abordaje buscado');
      }
      const distances = [haversineKm(o.userCoords, card),
        ...boardingPoints.map(p => haversineKm(o.userCoords, p))].filter(v => v != null);
      const km = distances.length ? Math.min(...distances) : null;
      if (km != null) score += Math.max(0, 12 - Math.min(12, km));
      // Sin intención ni coincidencia textual no se recomienda al azar.
      const hasSignal = intent.categories.length || intent.types.length || intent.zones.length || queryTokens.some(t => hay.includes(t));
      if (!hasSignal || score <= 0) continue;
      if (intent.categories.length && !intent.categories.includes(card.categoryId)
          && !queryTokens.some(t => name.includes(t))) continue;
      scored.push({ card, score, reasons: [...new Set(reasons)], distanceKm: km });
    }
    return scored.sort((a, b) => b.score - a.score
      || String(a.card.name || '').localeCompare(String(b.card.name || ''))
      || String(a.card.id).localeCompare(String(b.card.id))).slice(0, max);
  }

  // ---------- Taxi: tarifa + 5%, conductor íntegro ----------
  function taxiFareBreakdown(fare) {
    if (!isNum(fare) || Number(fare) <= 0) {
      return { fare: null, driverAmount: null, commissionPct: TAXI_COMMISSION_PCT,
        commissionAmount: null, finalPrice: null, status: 'por-confirmar' };
    }
    const base = round2(fare);
    const commissionAmount = round2(base * TAXI_COMMISSION_PCT / 100);
    return { fare: base, driverAmount: base, commissionPct: TAXI_COMMISSION_PCT,
      commissionAmount, finalPrice: round2(base + commissionAmount), status: 'confirmado' };
  }
  function tripFareFields(fare) {
    const b = taxiFareBreakdown(fare);
    return { fare: b.fare, commissionPct: b.commissionPct,
      commissionAmount: b.commissionAmount, finalPrice: b.finalPrice, fareStatus: b.status };
  }
  function requestSecondsLeft(trip, now) {
    if (!trip) return 0;
    const expires = Number(trip.requestExpiresAt) || (Number(trip.createdAt) || 0) + 15000;
    return Math.max(0, Math.ceil((expires - (now || Date.now())) / 1000));
  }
  function waitingSeconds(trip, now) {
    if (!trip || !trip.arrivedAt) return 0;
    return Math.max(0, Math.floor(((now || Date.now()) - Number(trip.arrivedAt)) / 1000));
  }

  // ---------- QR ----------
  function parseQrPayload(payload) {
    const raw = String(payload || '').trim();
    const parts = raw.split('|');
    if (parts[0] === 'HYPE-WALLET' && parts.length >= 4) {
      return { ok: /^HX-[A-Z2-9]{6}$/.test(parts[1] || ''), folio: parts[1] || '',
        serviceId: parts[2] || '', ownerId: parts[3] || '', tripId: parts[4] || '',
        driverUid: parts[5] || '', raw };
    }
    const folio = raw.toUpperCase();
    return { ok: /^HX-[A-Z2-9]{6}$/.test(folio), folio, serviceId: '', ownerId: '', tripId: '', driverUid: '', raw };
  }
  function checkTripQr(trip, payload, opts) {
    const o = opts || {};
    const parsed = parseQrPayload(payload);
    if (!trip) return { ok: false, reason: 'sin-viaje', message: 'No hay un viaje esperando verificación.' };
    if (!parsed.ok) return { ok: false, reason: 'formato', message: 'Ese código no tiene el formato de un pase Hype.' };
    if (trip.status !== 'LLEGO') return { ok: false, reason: 'estado', message: 'El viaje todavía no está en espera del explorador.' };
    if (trip.qrUsedAt || trip.qrVerifiedAt) return { ok: false, reason: 'usado', message: 'Ese QR ya fue usado para este viaje. No se puede reutilizar.' };
    if (!trip.passFolio || parsed.folio !== trip.passFolio) {
      return { ok: false, reason: 'otro-viaje', message: 'Ese QR no corresponde a este viaje. El viaje no se inició.' };
    }
    if (parsed.tripId && parsed.tripId !== trip.id) {
      return { ok: false, reason: 'otro-viaje', message: 'Ese QR pertenece a otro viaje. El viaje no se inició.' };
    }
    if (parsed.driverUid && trip.driverUid && parsed.driverUid !== trip.driverUid) {
      return { ok: false, reason: 'otro-conductor', message: 'Ese QR es para otro conductor. El viaje no se inició.' };
    }
    if (o.pass) {
      if (o.pass.status === 'Usado') return { ok: false, reason: 'usado', message: 'Ese pase ya fue usado. El viaje no se inició.' };
      if (['Cancelado', 'Rechazado'].includes(o.pass.status) || o.pass.decisionStatus === 'rechazada') {
        return { ok: false, reason: 'cancelado', message: 'Ese pase está cancelado. El viaje no se inició.' };
      }
      if (o.pass.tripId && o.pass.tripId !== trip.id) {
        return { ok: false, reason: 'otro-viaje', message: 'Ese QR pertenece a otro viaje. El viaje no se inició.' };
      }
    }
    if (o.online === false) {
      return { ok: false, reason: 'sin-senal', pendingSync: true,
        message: 'Sin señal: la verificación quedó pendiente de sincronizar y el viaje no se marcó como verificado.' };
    }
    return { ok: true, reason: 'verificado', folio: parsed.folio,
      message: 'QR correcto. Ya puedes iniciar el viaje.' };
  }
  function checkPassQr(pass, payload, opts) {
    const o = opts || {};
    const parsed = parseQrPayload(payload);
    if (!parsed.ok) return { ok: false, reason: 'formato', message: 'Ese código no tiene el formato de un pase Hype.' };
    if (!pass || pass.folio !== parsed.folio) return { ok: false, reason: 'no-existe', message: 'Pase no válido. Ese folio no existe en HYPE WALLET.' };
    if (parsed.serviceId && pass.serviceId && parsed.serviceId !== pass.serviceId) {
      return { ok: false, reason: 'otro-servicio', message: 'Ese QR no corresponde a este servicio.' };
    }
    if (parsed.ownerId && pass.ownerId && parsed.ownerId !== pass.ownerId) {
      return { ok: false, reason: 'otro-colaborador', message: 'Ese QR no corresponde a este colaborador.' };
    }
    if (o.ownerId && pass.ownerId !== o.ownerId && !o.isAdmin && !o.isStaff) {
      return { ok: false, reason: 'sin-permiso', message: 'Ese pase pertenece a otro colaborador.' };
    }
    if (pass.decisionStatus === 'pendiente') return { ok: false, reason: 'pendiente', message: 'La reserva aún está pendiente de aceptación del colaborador.' };
    if (pass.decisionStatus === 'rechazada' || pass.status === 'Rechazado') return { ok: false, reason: 'rechazado', message: 'La reserva fue rechazada; el pase no da acceso.' };
    if (pass.status === 'Cancelado') return { ok: false, reason: 'cancelado', message: 'Ese pase está cancelado; no da acceso.' };
    if (pass.status === 'Usado') return { ok: false, reason: 'usado', message: 'Este pase ya fue usado. No se permite un segundo acceso.' };
    return { ok: true, reason: 'verificado', message: 'Acceso verificado.' };
  }

  // ---------- Conductor / flotilla ----------
  function driverStep(input) {
    const i = input || {};
    if (i.completedTrip && !i.activeTrip && !i.incomingTrip) return { step: 8, id: 'completado', label: 'Completado' };
    if (!i.online) return { step: 1, id: 'fuera-de-linea', label: 'Fuera de línea' };
    if (i.incomingTrip) return { step: 3, id: 'solicitud', label: 'Solicitud' };
    const active = i.activeTrip;
    if (!active) return { step: 2, id: 'buscando', label: 'Buscando viajes' };
    if (active.status === 'EN_CAMINO') return { step: 4, id: 'en-camino', label: 'En camino' };
    if (active.status === 'LLEGO' && !(active.qrVerifiedAt || i.qrVerified)) {
      return i.cameraOpen
        ? { step: 6, id: 'verificacion-qr', label: 'Verificación QR' }
        : { step: 5, id: 'esperando', label: 'Esperando al explorador' };
    }
    if (active.status === 'LLEGO') return { step: 6, id: 'verificacion-qr', label: 'QR verificado' };
    if (active.status === 'EN_VIAJE') return { step: 7, id: 'en-viaje', label: 'En viaje' };
    if (active.status === 'COMPLETADO') return { step: 8, id: 'completado', label: 'Completado' };
    return { step: 2, id: 'buscando', label: 'Buscando viajes' };
  }
  function canFleetAction(actor, action, assignment) {
    const a = actor || {};
    if (a.isAdmin) return true;
    if (a.isFleetOwner) {
      return ['ver-ingresos-flotilla', 'agregar-trabajador', 'quitar-trabajador',
        'asignar-unidad', 'pausar-linea', 'editar-precios', 'editar-fotos',
        'ponerse-en-linea', 'aceptar-viaje', 'escanear-qr', 'ver-viajes-propios',
        'ver-ganancias-propias', 'ver-mis-datos'].includes(action);
    }
    if (!assignment || assignment.active === false) return false;
    if (assignment.role === 'conductor-flotilla') {
      return ['ponerse-en-linea', 'aceptar-viaje', 'escanear-qr', 'ver-viajes-propios',
        'ver-ganancias-propias', 'ver-mis-datos'].includes(action);
    }
    if (assignment.role === 'staff-escaneo') return action === 'escanear-qr';
    return false;
  }
  function ratingSummary(trips, field) {
    const values = (trips || []).map(t => Number(t && t[field])).filter(v => v >= 1 && v <= 5);
    if (!values.length) return { average: null, count: 0, label: 'Sin calificaciones todavía' };
    const average = round2(values.reduce((a, b) => a + b, 0) / values.length);
    return { average, count: values.length, label: average.toFixed(1) + ' de 5 · ' + values.length + (values.length === 1 ? ' calificación' : ' calificaciones') };
  }
  function driverEarnings(trips) {
    let fare = 0, commission = 0, finalPrice = 0, completed = 0, unconfirmed = 0;
    for (const trip of trips || []) {
      if (!trip || trip.status !== 'COMPLETADO') continue;
      completed++;
      const b = taxiFareBreakdown(trip.fare);
      if (b.fare == null) { unconfirmed++; continue; }
      fare += b.fare; commission += b.commissionAmount; finalPrice += b.finalPrice;
    }
    return { completed, unconfirmed, fare: round2(fare), driverAmount: round2(fare),
      commissionAmount: round2(commission), finalPrice: round2(finalPrice) };
  }

  // ---------- Colaborador ----------
  function collaboratorProgress(account, requirements) {
    const acc = account || {};
    const reqs = requirements || {};
    const lines = [];
    let totalChecks = 0, doneChecks = 0;
    for (const line of Object.values(acc.lines && typeof acc.lines === 'object' ? acc.lines : {})) {
      if (!line || typeof line !== 'object') continue;
      const req = reqs[line.categoryId] || { questions: [], evidence: [] };
      const checks = [];
      const add = (key, label, ok, module) => checks.push({ key, label, ok: !!ok, module: module || 'servicios' });
      add('identidad', 'Nombre y contacto', acc.name && (acc.email || acc.whatsapp), 'panel');
      for (const [field, prompt] of req.questions || []) {
        if (line.categoryId === 'mar-tours' && field === 'dock') continue;
        add('pregunta:' + field, String(prompt || field).replace(/^¿|\?$/g, ''),
          String((line.answers || {})[field] || '').trim(), 'aura');
      }
      for (const [field, label] of req.evidence || []) {
        add('evidencia:' + field, label, String((line.evidence || {})[field] || '').trim(), 'aura');
      }
      const services = (acc.services || []).filter(s => s.categoryId === line.categoryId);
      if (line.categoryId === 'mar-tours') {
        add('boarding-points', 'Dos ubicaciones de abordaje con pin',
          hasTwoBoardingPointsOf(line.answers || {}) || services.some(hasTwoBoardingPointsOf), 'servicios');
      } else {
        add('pin', 'Pin en el mapa', Number((line.answers || {}).pinLat) && Number((line.answers || {}).pinLng), 'aura');
      }
      add('fotos', 'Fotos del servicio', ((acc.media || {})[line.categoryId] || []).length > 0, 'servicios');
      add('servicio', 'Servicio publicado con precio', services.some(s => Number(s.price) > 0), 'servicios');
      add('horario', 'Horario confirmado', services.some(s => s.from && s.to && (s.from !== s.to || s.open24))
        || ((line.answers || {}).schedule && !/por confirmar/i.test(String(line.answers.schedule))), 'servicios');
      if (line.categoryId === 'mesas-clubes') add('menu', 'Menú y platillos', (acc.menuItems || []).length > 0, 'menu');
      const done = checks.filter(c => c.ok).length;
      totalChecks += checks.length; doneChecks += done;
      lines.push({ categoryId: line.categoryId, status: line.status,
        scorePct: checks.length ? Math.round(done / checks.length * 100) : 0,
        complete: done === checks.length, checks, missing: checks.filter(c => !c.ok) });
    }
    return { scorePct: totalChecks ? Math.round(doneChecks / totalChecks * 100) : 0,
      complete: totalChecks > 0 && doneChecks === totalChecks, lines,
      missing: lines.flatMap(l => l.missing.map(m => ({ ...m, categoryId: l.categoryId }))) };
  }
  function incomeCut(analytics, account) {
    const a = analytics || {};
    const schedule = account && account.payoutSchedule;
    return {
      earned: round2(a.totalReport || 0),
      hype: round2(a.totalCommission || 0),
      finalPrice: round2(a.totalFinal || 0),
      payoutLabel: schedule ? String(schedule) : 'Fecha de pago por definir por One By Pro',
      payoutDefined: !!schedule
    };
  }
  function reservationDecision(pass, decision, opts) {
    const o = opts || {};
    if (!pass) return { ok: false, error: 'Reserva no encontrada' };
    if (pass.decisionStatus && pass.decisionStatus !== 'pendiente') {
      return { ok: false, error: 'Esta reserva ya fue ' + (pass.decisionStatus === 'aceptada' ? 'aceptada' : 'rechazada') };
    }
    if (!['aceptada', 'rechazada'].includes(decision)) return { ok: false, error: 'Decisión no válida' };
    const next = { ...pass, decisionStatus: decision,
      decisionAt: o.now || new Date().toISOString(), decisionReason: String(o.reason || '') };
    if (decision === 'rechazada') next.status = 'Cancelado';
    else if (next.status === 'Cancelado') next.status = 'Activo';
    return { ok: true, pass: next };
  }

  // ---------- Admin ----------
  function adminUrgency(alerts, entries, now) {
    const at = now || Date.now();
    const byKey = new Map((entries || []).map(e => [e.key, e]));
    return (alerts || []).map(alert => {
      const entry = byKey.get(alert.entryKey) || {};
      const line = entry.line || {};
      const service = entry.service || {};
      const submitted = new Date(line.submittedAt || service.createdAt || '').getTime();
      const ageHours = Number.isFinite(submitted) ? Math.max(0, (at - submitted) / 3600000) : 0;
      let score = 10;
      const reasons = [];
      if (alert.kind === 'decision' || entry.status === 'PENDING_REVIEW') { score += 50; reasons.push('decisión pendiente'); }
      if (/evidencia/i.test(alert.title + alert.detail)) { score += 25; reasons.push('evidencia faltante'); }
      if (/fotos 0\/12|sin fotos/i.test(alert.title + alert.detail)) { score += 15; reasons.push('sin fotos'); }
      if (/horario por confirmar/i.test(alert.title + alert.detail)) { score += 18; reasons.push('horario por confirmar'); }
      if (/precio.*(cero|sin|faltante|por definir)/i.test(alert.title + alert.detail)) { score += 30; reasons.push('precio no válido'); }
      if (/abordaje/i.test(alert.title + alert.detail)) { score += 24; reasons.push('abordaje incompleto'); }
      if (/evidencia.*(no visible|sin vista|no se ve)/i.test(alert.title + alert.detail)) { score += 22; reasons.push('evidencia no visible'); }
      score += Math.min(40, Math.floor(ageHours / 6) * 5);
      if (ageHours >= 24) reasons.push(Math.floor(ageHours / 24) + ' día(s) esperando');
      return { ...alert, urgencyScore: score, ageHours: round2(ageHours),
        severity: score >= 80 ? 'alta' : score >= 45 ? 'media' : 'baja',
        urgencyReasons: [...new Set(reasons)] };
    }).sort((a, b) => b.urgencyScore - a.urgencyScore || String(a.title).localeCompare(String(b.title)));
  }
  function adminAnomalies(registry, opts) {
    const o = opts || {};
    const anomalies = [];
    const push = (kind, title, detail, accountId, categoryId, entryKey) =>
      anomalies.push({ id: kind + ':' + (entryKey || accountId || title), kind, title, detail, accountId: accountId || '', categoryId: categoryId || '', entryKey: entryKey || '' });
    for (const acc of registry || []) {
      for (const svc of Array.isArray(acc.services) ? acc.services : []) {
      if (!svc || typeof svc !== 'object') continue;
        const key = 'svc:' + acc.id + ':' + svc.id;
        if (!(Number(svc.price) > 0)) push('precio-cero', svc.name + ' · precio cero o faltante', 'El precio a reportar debe ser mayor a $0 MXN.', acc.id, svc.categoryId, key);
        if (!(svc.media || []).length && !((acc.media || {})[svc.categoryId] || []).length) {
          push('fotos-faltantes', svc.name + ' · fotos faltantes', 'No hay fotos del servicio ni de la galería.', acc.id, svc.categoryId, key);
        }
        if (svc.from && svc.from === svc.to && !svc.open24) {
          push('horario-por-confirmar', svc.name + ' · horario por confirmar', 'Apertura igual a cierre sin confirmación de 24 horas.', acc.id, svc.categoryId, key);
        }
        if (svc.categoryId === 'mar-tours' && !hasTwoBoardingPointsOf(svc)) {
          const count = completeBoardingPointsOf(svc).length;
          push('abordaje-incompleto', svc.name + ' · abordaje incompleto',
            'Mar y Tours necesita dos ubicaciones de abordaje con nombre y pin distinto; completas: ' + count + '/2.',
            acc.id, svc.categoryId, key);
        }
      }
      for (const line of Object.values(acc.lines && typeof acc.lines === 'object' ? acc.lines : {})) {
      if (!line || typeof line !== 'object') continue;
        const key = 'line:' + acc.id + ':' + line.categoryId;
        const files = line.evidenceFiles || {};
        for (const [field, fileName] of Object.entries(line.evidence || {})) {
          if (fileName && !(files[field] && (files[field].url || files[field].dataUrl))) {
            push('evidencia-no-visible', (acc.name || 'Colaborador') + ' · evidencia no visible',
              'El archivo ' + fileName + ' está registrado, pero su vista previa aún no está en la nube.', acc.id, line.categoryId, key);
          }
        }
        if (!((acc.media || {})[line.categoryId] || []).length && line.status !== 'DRAFT') {
          push('fotos-faltantes', (acc.name || 'Colaborador') + ' · fotos 0/12', 'Todavía no hay fotos en la galería.', acc.id, line.categoryId, key);
        }
        if (line.categoryId === 'mar-tours' && line.status !== 'DRAFT'
            && !hasTwoBoardingPointsOf(line.answers || {})
            && !(acc.services || []).some(s => s.categoryId === 'mar-tours' && hasTwoBoardingPointsOf(s))) {
          const count = completeBoardingPointsOf(line.answers || {}).length;
          push('abordaje-incompleto', (acc.name || 'Colaborador') + ' · abordaje incompleto',
            'Mar y Tours necesita dos ubicaciones de abordaje con nombre y pin distinto; completas: ' + count + '/2.',
            acc.id, line.categoryId, key);
        }
      }
    }
    return anomalies;
  }
  function adminTimeline(account, opts) {
    const o = opts || {};
    const acc = account || {};
    const events = [];
    const add = (at, title, detail) => { if (at) events.push({ at, title, detail: detail || '' }); };
    for (const line of Object.values(acc.lines && typeof acc.lines === 'object' ? acc.lines : {})) {
      if (!line || typeof line !== 'object') continue;
      add(line.submittedAt, 'Línea enviada a revisión', line.categoryId + ' · ' + statusLabel(line.status));
      add(line.activatedAt, 'Línea activada', line.categoryId);
      if (line.declineReason) add(line.submittedAt, 'Corrección solicitada', line.declineReason);
    }
    for (const svc of Array.isArray(acc.services) ? acc.services : []) {
      if (!svc || typeof svc !== 'object') continue;
      add(svc.createdAt, 'Servicio creado', svc.name + ' · ' + statusLabel(svc.status));
      add(svc.activatedAt, 'Servicio activado', svc.name);
    }
    for (const audit of Array.isArray(acc.audit) ? acc.audit : []) {
      if (!audit || typeof audit !== 'object') continue;
      add(audit.at, 'Decisión de One By Pro', [audit.categoryId, audit.decision, audit.reason].filter(Boolean).join(' · '));
    }
    for (const pass of Array.isArray(o.passes) ? o.passes : []) {
      if (!pass || typeof pass !== 'object') continue;
      add(pass.createdAt, 'Reserva recibida', pass.name + ' · ' + pass.folio + ' · ' + passStatusLabel(pass));
      add(pass.decisionAt, pass.decisionStatus === 'rechazada' ? 'Reserva rechazada' : 'Reserva aceptada', pass.folio);
      add(pass.usedAt, 'Pase usado', pass.folio);
    }
    // Fecha heredada inválida (texto, objeto de Firestore) nunca truena
    // el expediente: ese evento simplemente no entra al historial.
    const isoOrEmpty = (v) => {
      if (!v) return '';
      const d = new Date(v);
      return Number.isFinite(d.getTime()) ? d.toISOString() : '';
    };
    for (const trip of Array.isArray(o.trips) ? o.trips : []) {
      if (!trip || typeof trip !== 'object') continue;
      add(isoOrEmpty(trip.createdAt), 'Viaje solicitado', trip.originText + ' → ' + trip.destText);
      add(isoOrEmpty(trip.acceptedAt), 'Viaje aceptado', trip.serviceType);
      add(isoOrEmpty(trip.completedAt), 'Viaje completado', trip.serviceType);
      add(isoOrEmpty(trip.noShowAt), 'Explorador no se presentó', trip.serviceType);
    }
    return events.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  }

  // ---------- Explorador ----------
  function toggleFavorite(favoriteIds, cardId) {
    const list = [...new Set(favoriteIds || [])];
    return list.includes(cardId) ? list.filter(id => id !== cardId) : list.concat([cardId]);
  }
  function favoriteCards(cards, favoriteIds) {
    const ids = new Set(favoriteIds || []);
    return (Array.isArray(cards) ? cards : []).filter(c => c && c.status === 'ACTIVE' && ids.has(c.id));
  }
  function repeatCandidates(passes, cards) {
    const byId = new Map((Array.isArray(cards) ? cards : []).filter(c => c && c.status === 'ACTIVE').map(c => [c.id, c]));
    const counts = new Map();
    for (const pass of passes || []) {
      if (!pass || ['Cancelado', 'Rechazado'].includes(pass.status) || pass.decisionStatus === 'rechazada') continue;
      const card = byId.get(pass.serviceId)
        || (Array.isArray(cards) ? cards : []).find(c => c && c.status === 'ACTIVE' && c.ownerId === pass.ownerId
          && c.categoryId === pass.categoryId && normalizeText(c.name) === normalizeText(pass.name));
      if (!card) continue;
      const row = counts.get(card.id) || { card, passCount: 0, lastPassAt: '' };
      row.passCount++;
      if (String(pass.createdAt || '') > row.lastPassAt) row.lastPassAt = pass.createdAt || '';
      counts.set(card.id, row);
    }
    return [...counts.values()].sort((a, b) => b.passCount - a.passCount || String(b.lastPassAt).localeCompare(String(a.lastPassAt)));
  }
  function liveReservation(passes, trips) {
    const trip = (Array.isArray(trips) ? trips : [])
      .find(t => t && typeof t === 'object' && ['SOLICITADO', 'EN_CAMINO', 'LLEGO', 'EN_VIAJE'].includes(t.status));
    if (trip) return { kind: 'viaje', trip, label: tripStatusLabel(trip.status) };
    const pass = (Array.isArray(passes) ? passes : [])
      .filter(p => p && typeof p === 'object' && p.status === 'Activo' && p.decisionStatus !== 'rechazada')
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))[0];
    return pass ? { kind: 'reserva', pass, label: passStatusLabel(pass) } : null;
  }
  function modeHint(modes, dismissed) {
    if (dismissed || !(modes || []).length) return null;
    return {
      title: 'Cambia de modo desde tu perfil',
      text: 'Usa el control de modo de esta sección para cambiar entre ' + modes.map(m => m.label).join(' y ') + '.',
      modes: modes.map(m => m.label)
    };
  }

  // ---------- Embudo sin datos sensibles ----------
  function sanitizeFunnelEvent(input) {
    const i = input || {};
    if (!FUNNEL_EVENTS.includes(i.type)) return null;
    const clean = (v, max) => String(v || '').replace(/[^\w\-:. ]/g, '').slice(0, max || 80);
    return {
      type: i.type,
      at: i.at || new Date().toISOString(),
      sessionId: clean(i.sessionId, 64),
      accountUid: clean(i.accountUid, 128),
      categoryId: clean(i.categoryId, 64),
      serviceId: clean(i.serviceId, 128),
      resultCount: isNum(i.resultCount) ? Math.max(0, Math.min(999, Number(i.resultCount))) : null,
      paymentMethod: ['efectivo', 'tarjeta'].includes(i.paymentMethod) ? i.paymentMethod : ''
    };
  }
  function funnelSummary(events) {
    const counts = Object.fromEntries(FUNNEL_EVENTS.map(e => [e, 0]));
    const actors = Object.fromEntries(FUNNEL_EVENTS.map(e => [e, new Set()]));
    for (const raw of events || []) {
      const event = sanitizeFunnelEvent(raw);
      if (!event) continue;
      counts[event.type]++;
      actors[event.type].add(event.accountUid || event.sessionId || 'anonimo');
    }
    return FUNNEL_EVENTS.map((type, idx) => ({
      type, count: counts[type], uniqueActors: actors[type].size,
      conversionFromPrev: idx === 0 || !counts[FUNNEL_EVENTS[idx - 1]] ? null
        : round2(counts[type] / counts[FUNNEL_EVENTS[idx - 1]] * 100),
      conversionFromFirst: !counts.entra ? null : round2(counts[type] / counts.entra * 100)
    }));
  }

  // ---------- Storage / FCM (solo rutas y límites, sin claves) ----------
  function storagePath(input) {
    const i = input || {};
    const clean = (v) => String(v || '').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'archivo';
    const visibility = i.visibility === 'public' ? 'public' : 'private';
    return [visibility, clean(i.ownerUid), clean(i.purpose || 'media'),
      clean(i.categoryId || 'general'), clean(i.fileName || 'archivo')].join('/');
  }
  function fcmReadiness(input) {
    const i = input || {};
    if (!i.supported) return { ready: false, reason: 'sin-soporte', message: 'Este navegador no permite notificaciones push web.' };
    if (!i.vapidKey) return { ready: false, reason: 'falta-vapid', message: 'Falta configurar la clave pública VAPID Web Push en Firebase Console; todavía no se puede registrar este dispositivo.' };
    if (i.permission === 'denied') return { ready: false, reason: 'permiso-denegado', message: 'Las notificaciones están bloqueadas en los ajustes del navegador.' };
    return { ready: true, reason: 'listo', message: 'Listo para activar notificaciones en este dispositivo.' };
  }

  return {
    TAXI_COMMISSION_PCT, FUNNEL_EVENTS, STATUS_LABELS, TRIP_LABELS,
    normalizeText, statusLabel, tripStatusLabel, passStatusLabel, passCategoryColor, passBucket, passShortStatus, connectionLabel,
    auraIntent, auraRecommendations, haversineKm,
    boardingPointsOf, completeBoardingPointsOf, hasTwoBoardingPointsOf,
    taxiFareBreakdown, tripFareFields, requestSecondsLeft, waitingSeconds,
    parseQrPayload, checkTripQr, checkPassQr,
    driverStep, canFleetAction, ratingSummary, driverEarnings,
    collaboratorProgress, incomeCut, reservationDecision,
    adminUrgency, adminAnomalies, adminTimeline,
    toggleFavorite, favoriteCards, repeatCandidates, liveReservation, modeHint,
    sanitizeFunnelEvent, funnelSummary, storagePath, fcmReadiness
  };
});
