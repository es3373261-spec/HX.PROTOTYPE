(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HypeServices = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // Taxonomía aprobada 2026-12-15: 5 categorías en Servicios (solo símbolos)
  // + HYPE TAXI en su propio botón. Movilidad conserva su id interno porque
  // las líneas de verificación existentes lo usan.
  const SERVICE_CATEGORIES = [
    {
      id: 'movilidad', title: 'HYPE TAXI', icon: 'taxi',
      desc: 'Origen, destino y tipo de transporte.',
      items: ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO']
    },
    { id: 'mesas-clubes', title: 'Mesas y Clubes', icon: 'utensils',
      desc: 'Reserva tu mesa según el plan y la zona.',
      items: ['Restaurantes', 'Bares', 'Antros'] },
    { id: 'mar-tours', title: 'Mar y Tours', icon: 'waves',
      desc: 'Sal a la bahía con servicios verificados.',
      items: ['Yates', 'La Roqueta', 'Jet ski', 'Paracaídas', 'Banana', 'Buceo', 'Paseo en lancha', 'Esquiar', 'Snorkel', 'Kayak', 'Paddle'] },
    { id: 'playa-day-pass', title: 'Playa y Day Pass', icon: 'sun',
      desc: 'Acceso por día para disfrutar la playa.',
      items: ['Camastros', 'Acceso por día', 'Club de playa'] },
    { id: 'eventos', title: 'Eventos', icon: 'ticket',
      desc: 'Conciertos y fiestas; tu pase QR vive en HYPE Wallet.',
      items: ['Conciertos', 'Fiestas'] },
    { id: 'estancias-villa', title: 'Estancias y Villa', icon: 'bed',
      desc: 'Dónde quedarte en Acapulco.',
      items: ['Hoteles', 'Villas', 'Casas', 'Departamentos'] }
  ];

  // Categorías que el explorador ve en la hoja Servicios (sin taxi).
  const EXPLORER_CATEGORIES = SERVICE_CATEGORIES.filter(c => c.id !== 'movilidad');

  const SERVICE_OPTION_META = Object.freeze({
    'Restaurantes': 'Mesas en restaurantes colaboradores activos.',
    'Bares': 'Barra y mesas para la noche.',
    'Antros': 'Pista, barra y mesas VIP para la noche.',
    'Yates': 'Salidas en yate por la bahía.',
    'La Roqueta': 'Cruces y tours a la isla.',
    'Jet ski': 'Renta por tiempo en zonas autorizadas.',
    'Paracaídas': 'Vuelo sobre la bahía remolcado por lancha.',
    'Banana': 'Paseo en banana para grupo, con chaleco salvavidas.',
    'Buceo': 'Inmersión guiada con equipo incluido.',
    'Paseo en lancha': 'Recorrido en lancha por la bahía y sus playas.',
    'Esquiar': 'Esquí acuático remolcado por lancha.',
    'Snorkel': 'Visor y tubo para ver el fondo marino.',
    'Kayak': 'Remo tranquilo por la bahía y manglares.',
    'Paddle': 'Tabla de paddle para remar de pie.',
    'Camastros': 'Tu lugar reservado frente al mar.',
    'Acceso por día': 'Day pass con acceso a instalaciones.',
    'Club de playa': 'Camastros, alberca y mesa junto al mar, con alimentos y bebidas.',
    'Conciertos': 'Boletos y mesas para conciertos.',
    'Fiestas': 'Fiestas y eventos de productores.',
    'Hoteles': 'Habitaciones de hoteles colaboradores.',
    'Villas': 'Villas completas para tu grupo.',
    'Casas': 'Casas completas para tu grupo.',
    'Departamentos': 'Departamentos por noche o temporada.'
  });

  const TAXI_TYPES = Object.freeze([
    { id: 'HYPE GO', desc: 'Taxi verificado para moverte por la ciudad' },
    { id: 'HYPE CONFORT', desc: 'Unidad con A/C, cabina amplia y silenciosa' },
    { id: 'HYPE BY PRO', desc: 'Servicio privado de punto a punto o con chófer a disposición' }
  ]);

  // Formulario adaptativo del colaborador multiservicio: una sola cuenta,
  // cada servicio en su categoría con su detalle clave y capacidad propios.
  const COLLAB_SERVICE_CATEGORIES = Object.freeze({
    'mesas-clubes': { unit: 'por mesa', detailLabel: 'Tipo de cocina o ambiente', detailPlaceholder: 'Ej. Mariscos frente a la bahía', capLabel: 'Personas por mesa' },
    'mar-tours': { unit: 'por persona', detailLabel: 'Punto de salida', detailPlaceholder: 'Ej. Malecón, muelle principal', capLabel: 'Capacidad' },
    'playa-day-pass': { unit: 'por día', detailLabel: 'Qué incluye', detailPlaceholder: 'Ej. Camastro, alberca y mesa', capLabel: 'Personas' },
    'eventos': { unit: 'por boleto', detailLabel: 'Lugar del evento', detailPlaceholder: 'Ej. Forum Mundo Imperial', capLabel: 'Cupo' },
    'estancias-villa': { unit: 'por noche', detailLabel: 'Habitaciones y baños', detailPlaceholder: 'Ej. 3 habitaciones, 2 baños, alberca', capLabel: 'Huéspedes' },
    'movilidad': { unit: 'por viaje', detailLabel: 'Unidad y placas', detailPlaceholder: 'Ej. Suburban blanca, placas ABC-123', capLabel: 'Pasajeros' }
  });

  const SERVICE_UNITS = ['por persona', 'por mesa', 'por hora', 'por día', 'por noche', 'por viaje', 'por boleto', 'por grupo'];
  const WEEK_DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const BASE_ALLERGIES = ['Mariscos', 'Nueces', 'Gluten', 'Lactosa'];

  // Mar y Tours opera con DOS ubicaciones de abordaje. El modelo nuevo vive
  // en boardingPoints[2]; detail/zone/lat/lng heredados siempre derivan del
  // punto 1 para no romper tarjetas, mapa, admin ni datos anteriores. Al
  // migrar un registro viejo, el punto 2 queda vacío: nunca se inventa una
  // segunda ubicación ni se duplica el mismo pin.
  const BOARDING_POINT_IDS = ['boarding-1', 'boarding-2'];
  function validBoardingCoords(lat, lng) {
    const la = Number(lat), ln = Number(lng);
    return lat != null && lat !== '' && lng != null && lng !== ''
      && Number.isFinite(la) && Number.isFinite(ln)
      && la >= -90 && la <= 90 && ln >= -180 && ln <= 180
      && la !== 0 && ln !== 0;
  }
  function normalizeBoardingPoint(point, index) {
    const p = point || {};
    const label = String(p.label || p.name || p.detail || p.dock || '').trim();
    const lat = validBoardingCoords(p.lat, p.lng) ? Number(p.lat) : null;
    const lng = validBoardingCoords(p.lat, p.lng) ? Number(p.lng) : null;
    return {
      id: BOARDING_POINT_IDS[index] || ('boarding-' + (index + 1)),
      label,
      name: label,
      zone: String(p.zone || '').trim(),
      lat,
      lng
    };
  }
  function emptyBoardingPoint(index) {
    return normalizeBoardingPoint({}, index);
  }
  function boardingPointsFrom(source, opts) {
    const o = opts || {};
    const record = source || {};
    const answers = record.answers || {};
    const raw = Array.isArray(record.boardingPoints) ? record.boardingPoints
      : Array.isArray(answers.boardingPoints) ? answers.boardingPoints
      : Array.isArray(source) ? source : null;
    let points;
    if (raw) {
      points = raw.slice(0, 2).map((p, i) => normalizeBoardingPoint(p, i));
    } else {
      const legacyLabel = record.detail || record.dock || answers.dock || record.venue || answers.venue || '';
      const legacyLat = record.lat != null ? record.lat : (record.pinLat != null ? record.pinLat : answers.pinLat);
      const legacyLng = record.lng != null ? record.lng : (record.pinLng != null ? record.pinLng : answers.pinLng);
      const legacyZone = record.zone || answers.zone || '';
      points = (String(legacyLabel || '').trim() || validBoardingCoords(legacyLat, legacyLng) || String(legacyZone || '').trim())
        ? [normalizeBoardingPoint({ label: legacyLabel, zone: legacyZone, lat: legacyLat, lng: legacyLng }, 0)]
        : [];
    }
    if (o.twoSlots) {
      while (points.length < 2) points.push(emptyBoardingPoint(points.length));
    }
    return points;
  }
  function migrateBoardingPoints(source) {
    return boardingPointsFrom(source, { twoSlots: true });
  }
  function isCompleteBoardingPoint(point) {
    const p = normalizeBoardingPoint(point, point && point.id === 'boarding-2' ? 1 : 0);
    return p.label.length >= 2 && validBoardingCoords(p.lat, p.lng);
  }
  function boardingPointErrors(points) {
    const slots = boardingPointsFrom(points, { twoSlots: true });
    const errors = [];
    slots.forEach((point, i) => {
      if (point.label.length < 2) errors.push('Escribe el nombre del punto de abordaje ' + (i + 1));
      if (!validBoardingCoords(point.lat, point.lng)) {
        errors.push('Marca el pin del punto de abordaje ' + (i + 1) + ' en el mapa');
      }
    });
    if (validBoardingCoords(slots[0].lat, slots[0].lng)
        && validBoardingCoords(slots[1].lat, slots[1].lng)
        && Math.abs(slots[0].lat - slots[1].lat) < 0.000001
        && Math.abs(slots[0].lng - slots[1].lng) < 0.000001) {
      errors.push('Los dos puntos de abordaje no pueden compartir el mismo pin; marca ubicaciones distintas');
    }
    return errors;
  }
  function hasTwoBoardingPoints(source) {
    return boardingPointErrors(boardingPointsFrom(source, { twoSlots: true })).length === 0;
  }
  function completeBoardingPoints(source) {
    return boardingPointsFrom(source).filter(isCompleteBoardingPoint);
  }
  function selectBoardingPoint(card, selectedId) {
    const points = completeBoardingPoints(card);
    if (!points.length) return null;
    if (selectedId) return points.find(p => p.id === selectedId) || null;
    return points[0];
  }
  function setLineBoardingPoints(account, categoryId, points) {
    const line = account && account.lines && account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (!line.answers) line.answers = {};
    const slots = boardingPointsFrom(points, { twoSlots: true });
    line.answers.boardingPoints = slots;
    line.answers.dock = slots[0].label;
    line.answers.zone = slots[0].zone || line.answers.zone || '';
    line.answers.pinLat = slots[0].lat != null ? String(slots[0].lat) : '';
    line.answers.pinLng = slots[0].lng != null ? String(slots[0].lng) : '';
    line.answersUpdatedAt = new Date().toISOString();
    return { ok: true, boardingPoints: slots };
  }

  const VERIFICATION_STATUS = Object.freeze({
    DRAFT: 'DRAFT',
    PENDING_REVIEW: 'PENDING_REVIEW',
    ACTIVE: 'ACTIVE',
    SUSPENDED: 'SUSPENDED'
  });

  const PARTNER_TYPES = Object.freeze({
    venue: {
      id: 'venue', title: 'Negocio / Venue',
      fields: [
        ['businessName', 'Nombre del negocio'], ['category', 'Categoría'],
        ['gpsPin', 'Pin GPS en mapa'], ['schedule', 'Horario'],
        ['licensePhoto', 'Foto / licencia']
      ]
    },
    nautico: {
      id: 'nautico', title: 'Operador Turístico / Náutico',
      fields: [
        ['serviceName', 'Embarcación / servicio'], ['dock', 'Muelle de salida'],
        ['capacity', 'Capacidad'], ['registrationInsurance', 'Matrícula / seguro']
      ]
    },
    movilidad: {
      id: 'movilidad', title: 'Movilidad / Conductor',
      fields: [
        ['tier', 'Gama Go / Confort / By Pro'], ['plates', 'Placas'],
        ['model', 'Modelo'], ['license', 'Licencia'],
        ['permit', 'Tarjetón / concesión'], ['insurance', 'Seguro']
      ]
    },
    productor: {
      id: 'productor', title: 'Productor de Eventos / Villa',
      fields: [
        ['brand', 'Marca'], ['specialty', 'Especialidad'],
        ['zone', 'Zona'], ['ine', 'INE']
      ]
    },
    staff: {
      id: 'staff', title: 'Staff Operativo',
      fields: [
        ['inviteCode', 'Código QR / link de invitación'], ['allyName', 'Colaborador que invita']
      ]
    }
  });

  const normalize = (value) => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const PLACE_TERMS = [
    'cello', 'meztizza', 'la vela', 'marco', 'restaurante', 'mesa', 'beach club',
    'antro', 'bar 360', 'yate', 'roqueta', 'jet ski', 'pesca', 'snorkel', 'laguna',
    'camastro', 'day pass', 'quebrada', 'xtasea', 'hotel', 'villa', 'aeropuerto',
    'taxi', 'chofer', 'golf', 'boleto', 'evento'
  ];
  const AURA_TERMS = [
    'quiero', 'recomiend', 'plan', 'sorprend', 'romantic', 'celebrar', 'cumpleanos',
    'que hacemos', 'que me recomiendas', 'experiencia', 'ideal', 'algo', 'ayudame'
  ];

  function classifySearch(query) {
    const q = normalize(query);
    if (!q) return { kind: 'aura', query: q };
    const place = PLACE_TERMS.find(term => q.includes(normalize(term)));
    const aura = AURA_TERMS.some(term => q.includes(normalize(term)));
    if (place && !aura) return { kind: 'place', query: q, term: place };
    return { kind: 'aura', query: q };
  }

  function parseInvite(search) {
    const params = new URLSearchParams(String(search || '').replace(/^\?/, ''));
    const role = params.get('role') || '';
    let category = params.get('cat') || params.get('category') || '';
    if (role === 'staff') category = 'staff';
    if (category && !PARTNER_TYPES[category]) category = '';
    return {
      role,
      category,
      inviteCode: params.get('invite') || params.get('code') || '',
      claimBusiness: params.get('claim') || '',
      allyName: params.get('ally') || ''
    };
  }

  function buildInviteLink(baseUrl, invite) {
    const url = new URL(baseUrl);
    url.searchParams.set('role', invite.role || 'aliado');
    if (invite.category) url.searchParams.set('cat', invite.category);
    if (invite.inviteCode) url.searchParams.set('invite', invite.inviteCode);
    if (invite.claimBusiness) url.searchParams.set('claim', invite.claimBusiness);
    return url.toString();
  }

  function createPartnerDraft(seed) {
    const input = seed || {};
    return {
      status: VERIFICATION_STATUS.DRAFT,
      category: PARTNER_TYPES[input.category] ? input.category : 'venue',
      claimBusiness: input.claimBusiness || '',
      identity: { name: '', whatsapp: '', otp: '', provider: '', mode: 'aliado' },
      profile: input.inviteCode ? { inviteCode: input.inviteCode, allyName: input.allyName || '' } : {},
      payments: { method: 'clabe', clabe: '', stripeConnect: '', acceptsCommissions: false, tipsFree: true }
    };
  }

  function validatePartnerStep(draft, step) {
    const errors = [];
    if (!draft) return ['Borrador no encontrado'];
    if (step === 1) {
      if (!String(draft.identity?.name || '').trim()) errors.push('Escribe tu nombre');
      const hasProvider = ['google', 'facebook'].includes(draft.identity?.provider);
      const whatsapp = String(draft.identity?.whatsapp || '').replace(/\D/g, '');
      if (!hasProvider && whatsapp.length < 10) errors.push('Escribe un WhatsApp válido o continúa con Google/Facebook');
      if (!hasProvider && whatsapp.length >= 10 && !/^\d{6}$/.test(String(draft.identity?.otp || ''))) {
        errors.push('Escribe el OTP de 6 dígitos');
      }
      if (!['explorador', 'aliado'].includes(draft.identity?.mode)) errors.push('Selecciona Explorador o Colaborador');
    }
    if (step === 2) {
      const type = PARTNER_TYPES[draft.category];
      if (!type) errors.push('Selecciona el tipo de aliado');
      else {
        for (const [field, label] of type.fields) {
          if (!String(draft.profile?.[field] || '').trim()) {
            errors.push(draft.category === 'staff' && field === 'inviteCode'
              ? 'El Staff solo entra con QR o link de invitación'
              : `Completa: ${label}`);
          }
        }
      }
    }
    if (step === 3) {
      if (draft.category === 'staff') return errors; // Staff: sin acceso financiero.
      if (draft.payments?.method === 'clabe') {
        if (!/^\d{18}$/.test(String(draft.payments.clabe || '').replace(/\s/g, ''))) {
          errors.push('La CLABE debe tener 18 dígitos');
        }
      } else if (draft.payments?.method === 'stripe') {
        if (!String(draft.payments.stripeConnect || '').trim()) errors.push('Conecta tu cuenta de Stripe Connect');
      } else {
        errors.push('Selecciona CLABE (SPEI) o Stripe Connect');
      }
      if (!draft.payments?.acceptsCommissions) errors.push('Acepta el esquema de comisiones');
      if (draft.payments?.tipsFree !== true) errors.push('Las propinas deben quedar 100% libres');
    }
    return errors;
  }

  function submitPartnerDraft(draft) {
    const errors = [1, 2, 3].flatMap(step => validatePartnerStep(draft, step));
    if (errors.length) return { ...draft, status: VERIFICATION_STATUS.DRAFT, errors };
    return { ...draft, status: VERIFICATION_STATUS.PENDING_REVIEW, errors: [] };
  }

  function canAppearPublic(profile) {
    return profile?.status === VERIFICATION_STATUS.ACTIVE;
  }

  // ===== Aliado multicategoría: entrevista del agente + interruptor admin =====
  // Una cuenta puede operar todas las categorías; cada línea de servicio se
  // verifica por separado con evidencia. El agente entrevista y arma el
  // expediente; solo el administrador acepta, declina o pausa cada línea.
  const CATEGORY_REQUIREMENTS = Object.freeze({
    'movilidad': {
      questions: [['tier','¿Qué gama ofreces: Go, Confort o By Pro?'],['plates','¿Cuál es el número de placas de la unidad?'],['model','¿Marca, modelo y año de la unidad?'],['zone','¿En qué zona operas?']],
      evidence: [['unitPhotos','Fotos de la unidad (4 lados, placa visible)'],['license','Licencia de conducir'],['permit','Tarjetón / concesión'],['insurance','Seguro vigente']],
      modules: ['Viajes','Mi unidad','Estado en línea','Ganancias']
    },
    'mesas-clubes': {
      questions: [['businessName','¿Nombre del negocio?'],['schedule','¿Horario de servicio?'],['capacity','¿Capacidad de mesas y personas?'],['zone','¿Zona y referencia de ubicación?']],
      evidence: [['venuePhotos','Fotos reales del local'],['licensePhoto','Licencia / permiso de operación']],
      modules: ['Cocina','Mesas','Menú digital','Reservas de mesa']
    },
    'mar-tours': {
      questions: [['serviceName','¿Nombre de la embarcación o servicio?'],['dock','¿Cuáles son tus dos puntos de abordaje?'],['capacity','¿Capacidad de pasajeros?'],['schedule','¿Horarios de salida?']],
      evidence: [['boatPhotos','Fotos reales de la embarcación'],['registration','Matrícula'],['insurance','Seguro vigente']],
      modules: ['Salidas y muelle','Cupo por horario','Pases QR']
    },
    'playa-day-pass': {
      questions: [['businessName','¿Nombre del hotel o club de playa?'],['inventory','¿Cuántos camastros / accesos por día?'],['schedule','¿Horario del day pass?']],
      evidence: [['venuePhotos','Fotos del área de playa'],['agreement','Convenio o autorización del hotel']],
      modules: ['Inventario day pass','Camastros','Accesos del día']
    },
    'eventos': {
      questions: [['brand','¿Marca o nombre del evento?'],['venue','¿Recinto y zona?'],['capacity','¿Aforo total?'],['schedule','¿Fecha y horario?']],
      evidence: [['venuePermit','Permiso del recinto'],['flyer','Flyer / arte del evento']],
      modules: ['Pases QR','Aforo en vivo','Escáner de acceso']
    },
    'estancias-villa': {
      questions: [['businessName','¿Nombre de la propiedad?'],['capacity','¿Capacidad de huéspedes y recámaras?'],['zone','¿Zona de la propiedad?'],['rules','¿Reglas de la casa y check-in/out?']],
      evidence: [['propertyPhotos','Fotos reales de la propiedad'],['ownership','Prueba de propiedad o administración']],
      modules: ['Calendario de noches','Limpieza','Check-in / out']
    }
  });

  const BASE_DASHBOARD_MODULES = ['Servicios publicados','Reservas y calendario','Ingresos y analítica','Staff y escaneo'];

  function createPartnerAccount(seed) {
    const input = seed || {};
    return {
      id: input.id || ('acc-' + Math.random().toString(36).slice(2, 9)),
      name: input.name || '',
      email: String(input.email || '').trim().toLowerCase(),
      passwordHash: input.passwordHash || '',
      whatsapp: input.whatsapp || '',
      lines: {},
      media: {},
      services: [],
      passes: [],
      reviews: [],
      staff: [],
      menuItems: [],
      favorites: [],
      driverProfile: {},
      payoutSchedule: '',
      profile: { photo: '', birthday: '', phone: '', allergies: [] },
      termsVersion: input.termsVersion || '',
      termsAcceptedAt: input.termsVersion ? new Date().toISOString() : '',
      marketingOptIn: !!input.marketingOptIn,
      audit: []
    };
  }

  function addServiceLine(account, categoryId) {
    if (!CATEGORY_REQUIREMENTS[categoryId]) return { ok: false, error: 'Categoría no válida' };
    if (!account.lines[categoryId]) {
      account.lines[categoryId] = {
        categoryId, status: VERIFICATION_STATUS.DRAFT,
        answers: {}, evidence: {}, evidenceFiles: {}, declineReason: '', submittedAt: '', activatedAt: '', commissionPct: null
      };
    }
    return { ok: true, line: account.lines[categoryId] };
  }

  function removeServiceLine(account, categoryId) {
    const line = account.lines[categoryId];
    if (line && line.status === VERIFICATION_STATUS.DRAFT) delete account.lines[categoryId];
    return { ok: true };
  }

  function setLineAnswer(account, categoryId, field, value) {
    const line = account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (field === 'boardingPoints') return setLineBoardingPoints(account, categoryId, value);
    line.answers[field] = value;
    line.answersUpdatedAt = new Date().toISOString();
    if (categoryId === 'mar-tours' && ['dock', 'zone', 'pinLat', 'pinLng'].includes(field)) {
      const slots = migrateBoardingPoints(line.answers);
      if (field === 'dock') slots[0].label = slots[0].name = String(value || '').trim();
      if (field === 'zone' && !slots[0].zone) slots[0].zone = String(value || '').trim();
      if (field === 'pinLat' || field === 'pinLng') {
        const lat = field === 'pinLat' ? value : line.answers.pinLat;
        const lng = field === 'pinLng' ? value : line.answers.pinLng;
        slots[0].lat = validBoardingCoords(lat, lng) ? Number(lat) : null;
        slots[0].lng = validBoardingCoords(lat, lng) ? Number(lng) : null;
      }
      line.answers.boardingPoints = slots;
    }
    return { ok: true };
  }

  function addLineEvidence(account, categoryId, field, fileName, fileInfo) {
    const line = account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (!line.evidenceFiles) line.evidenceFiles = {};
    const info = typeof fileName === 'object' && fileName ? fileName : (fileInfo || null);
    const name = info ? (info.name || info.fileName || '') : fileName;
    if (name) {
      line.evidence[field] = name;
      if (info) line.evidenceFiles[field] = {
        name, url: info.url || info.src || '', path: info.path || '',
        kind: info.kind || '', uploadedAt: info.uploadedAt || new Date().toISOString()
      };
    } else {
      delete line.evidence[field];
      delete line.evidenceFiles[field];
    }
    return { ok: true };
  }

  function lineChecklist(account, categoryId) {
    const line = account.lines[categoryId];
    const req = CATEGORY_REQUIREMENTS[categoryId];
    if (!line || !req) return { complete: false, missingQuestions: [], missingEvidence: [] };
    const missingQuestions = req.questions.filter(([f]) => {
      if (categoryId === 'mar-tours' && f === 'dock') return !hasTwoBoardingPoints(line.answers);
      return !String(line.answers[f] || '').trim();
    }).map(([f]) => categoryId === 'mar-tours' && f === 'dock' ? 'boardingPoints' : f);
    const missingEvidence = req.evidence.filter(([f]) => !String(line.evidence[f] || '').trim()).map(([f]) => f);
    return { complete: !missingQuestions.length && !missingEvidence.length, missingQuestions, missingEvidence };
  }

  // La entrevista: pasos ordenados que el agente pregunta, categoría por categoría.
  function buildInterview(account) {
    const steps = [];
    for (const categoryId of Object.keys(account.lines)) {
      const req = CATEGORY_REQUIREMENTS[categoryId];
      const line = account.lines[categoryId];
      for (const [field, prompt] of req.questions) {
        const boarding = categoryId === 'mar-tours' && field === 'dock';
        steps.push({
          categoryId, field: boarding ? 'boardingPoints' : field, prompt,
          kind: boarding ? 'boarding-points' : 'question',
          done: boarding ? hasTwoBoardingPoints(line.answers) : !!String(line.answers[field] || '').trim()
        });
      }
      for (const [field, prompt] of req.evidence) {
        steps.push({ categoryId, field, prompt, kind: 'evidence', done: !!String(line.evidence[field] || '').trim() });
      }
    }
    return steps;
  }

  function submitServiceLine(account, categoryId, now) {
    const line = account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    const check = lineChecklist(account, categoryId);
    if (!check.complete) return { ok: false, ...check };
    // Reenviar/editar una línea ya validada no la regresa a revisión:
    // solo admin declina/pausa. SUSPENDED sí puede pedir reactivación.
    if (line.status !== VERIFICATION_STATUS.ACTIVE) {
      line.status = VERIFICATION_STATUS.PENDING_REVIEW;
    }
    line.declineReason = '';
    line.submittedAt = now || new Date().toISOString();
    return { ok: true, status: line.status };
  }

  // Interruptor del administrador: accept / decline / pause por línea.
  function adminReviewLine(account, categoryId, decision, opts) {
    const o = opts || {};
    const line = account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    const from = line.status;
    let to = '';
    if (decision === 'accept' && [VERIFICATION_STATUS.PENDING_REVIEW, VERIFICATION_STATUS.SUSPENDED].includes(from)) to = VERIFICATION_STATUS.ACTIVE;
    else if (decision === 'decline' && from === VERIFICATION_STATUS.PENDING_REVIEW) to = VERIFICATION_STATUS.DRAFT;
    else if (decision === 'pause' && from === VERIFICATION_STATUS.ACTIVE) to = VERIFICATION_STATUS.SUSPENDED;
    else return { ok: false, error: `No se puede ${decision} una línea en ${from}` };
    line.status = to;
    if (to === VERIFICATION_STATUS.ACTIVE && !line.activatedAt) line.activatedAt = o.now || new Date().toISOString();
    line.declineReason = decision === 'decline' ? String(o.reason || '') : '';
    account.audit.push({
      categoryId, decision, from, to,
      admin: o.admin || 'admin', reason: String(o.reason || ''),
      at: o.now || new Date().toISOString()
    });
    return { ok: true, status: to };
  }

  function publicServiceLines(account) {
    return Object.values(account.lines)
      .filter(line => line.status === VERIFICATION_STATUS.ACTIVE)
      .map(line => line.categoryId);
  }

  // Panel del colaborador: 4 módulos funcionales unificados (2026-12-15).
  function dashboardModules(account) {
    const modules = [...BASE_DASHBOARD_MODULES];
    for (const line of Object.values((account && account.lines) || {})) {
      if (line.status !== VERIFICATION_STATUS.ACTIVE) continue;
      for (const mod of (CATEGORY_REQUIREMENTS[line.categoryId] || {}).modules || []) {
        if (!modules.includes(mod)) modules.push(mod);
      }
    }
    return modules;
  }


  // ===== Cuentas desde cero: registro, sesión y oferta pública =====
  // Sin cuentas demo: los aliados registrados gestionan el servicio que se
  // oferta en la app, en cualquier categoría. Solo líneas ACTIVE se ofertan.
  function createRegistry() { return []; }

  function registerPartner(registry, input) {
    const data = input || {};
    const email = String(data.email || '').trim().toLowerCase();
    if (!String(data.name || '').trim()) return { ok: false, error: 'Escribe tu nombre o negocio' };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: 'Escribe un correo válido' };
    if (data.whatsapp && String(data.whatsapp).replace(/\D/g, '').length < 10) return { ok: false, error: 'Escribe un WhatsApp válido' };
    if (!data.passwordHash) return { ok: false, error: 'Crea una contraseña' };
    if (registry.some(a => a.email === email)) return { ok: false, error: 'Ya existe una cuenta con ese correo. Inicia sesión.' };
    const account = createPartnerAccount({ name: data.name.trim(), email, whatsapp: data.whatsapp, passwordHash: data.passwordHash, termsVersion: data.termsVersion, marketingOptIn: data.marketingOptIn });
    registry.push(account);
    return { ok: true, account, session: { accountId: account.id } };
  }

  function authenticatePartner(registry, email, passwordHash) {
    const account = registry.find(a => a.email === String(email || '').trim().toLowerCase());
    if (!account || !passwordHash || account.passwordHash !== passwordHash) {
      return { ok: false, error: 'Correo o contraseña incorrectos' };
    }
    return { ok: true, account, session: { accountId: account.id } };
  }

  function logoutSession() { return null; }

  function publicOffers(registry) {
    const offers = [];
    for (const account of registry) {
      for (const line of Object.values(account.lines)) {
        if (line.status !== VERIFICATION_STATUS.ACTIVE) continue;
        const cat = SERVICE_CATEGORIES.find(c => c.id === line.categoryId);
        offers.push({
          accountId: account.id, allyName: account.name,
          categoryId: line.categoryId, categoryTitle: cat ? cat.title : line.categoryId,
          answers: { ...line.answers },
          cover: (coverMedia(account, line.categoryId) || {}).dataUrl || ''
        });
      }
    }
    return offers;
  }


  // ===== Galería multimedia del aliado por categoría =====
  function mediaList(account, categoryId) {
    if (!account.media || typeof account.media !== 'object' || Array.isArray(account.media)) account.media = {};
    if (!Array.isArray(account.media[categoryId])) account.media[categoryId] = [];
    account.media[categoryId] = account.media[categoryId].filter(m => m && typeof m === 'object');
    return account.media[categoryId];
  }
  function addMedia(account, categoryId, input) {
    const data = input || {};
    const src = data.url || data.src || data.dataUrl || '';
    const kind = data.kind === 'video' ? 'video' : 'image';
    const valid = kind === 'video'
      ? /^https?:\/\//.test(src)
      : (String(src).startsWith('data:image/') || /^https?:\/\//.test(src));
    if (!valid) return { ok: false, error: 'Selecciona una imagen o video válido' };
    const list = mediaList(account, categoryId);
    if (list.length >= 12) return { ok: false, error: 'Máximo 12 fotos por categoría' };
    const media = {
      id: data.id || ('med-' + Math.random().toString(36).slice(2, 9)),
      name: data.name || (kind === 'video' ? 'video.mp4' : 'foto.jpg'),
      kind, src, url: /^https?:\/\//.test(src) ? src : '',
      path: data.path || '', dataUrl: String(src).startsWith('data:image/') ? src : '',
      cover: list.length === 0
    };
    list.push(media);
    return { ok: true, media };
  }
  function setCoverMedia(account, categoryId, mediaId) {
    const list = mediaList(account, categoryId);
    let found = false;
    for (const m of list) { m.cover = m.id === mediaId; if (m.cover) found = true; }
    return { ok: found };
  }
  function removeMedia(account, categoryId, mediaId) {
    const list = mediaList(account, categoryId);
    const idx = list.findIndex(m => m.id === mediaId);
    if (idx < 0) return { ok: false };
    const wasCover = list[idx].cover;
    list.splice(idx, 1);
    if (wasCover && list.length) list[0].cover = true;
    return { ok: true };
  }
  function coverMedia(account, categoryId) {
    const raw = account && account.media && typeof account.media === 'object' ? account.media[categoryId] : null;
    const list = (Array.isArray(raw) ? raw : []).filter(m => m && typeof m === 'object');
    return list.find(m => m.cover) || list[0] || null;
  }


  // ===== Reglas de flujo SDD/ODD (docs/REGLAS-FLUJO-USUARIO.md) =====
  const FLOW_EVENTS = ['guest_explore','auth_start','terms_accepted','auth_success',
    'interview_line_submitted','admin_decision','offer_view','booking_start',
    'payment_done','aura_draft','aura_corrected','password_recovery_requested'];
  function flowGuard(account, screen) {
    if (screen === 'admin-review') return { allowed: false, route: 'home', reason: 'admin-acceso-separado' };
    if (!account) {
      if (['partner-interview','partner-dashboard','onboarding'].includes(screen)) {
        return { allowed: false, route: 'auth', reason: 'requiere-cuenta' };
      }
      return { allowed: true, route: screen, reason: 'invitado-explora' };
    }
    return { allowed: true, route: screen, reason: 'sesion-activa' };
  }
  function routeAfterAuth(account, intent) {
    if (intent === 'dashboard') return 'partner-dashboard';
    if (intent === 'ally' || intent === 'interview') {
      const hasActive = account && Object.values(account.lines).some(l => l.status === 'ACTIVE');
      return hasActive ? 'partner-dashboard' : 'partner-interview';
    }
    return 'account';
  }


  // ===== Colaborador multiservicio + pase QR en HYPE WALLET =====
  // Una sola cuenta ofrece varios servicios; cada servicio vive en su
  // categoría y el explorador lo ve en su propia tarjeta. Modelo de
  // revisión: si la línea de esa categoría ya está ACTIVE (verificada por
  // One By Pro), el servicio nuevo de esa categoría entra ACTIVE; si no,
  // entra PENDING_REVIEW y One By Pro lo acepta/declina/pausa en admin.
  // Solo ACTIVE se ve público.
  // Arranque resiliente (Pedro 2026-12-28, pantalla negra): el estado
  // guardado en el dispositivo puede traer piezas inválidas de versiones
  // anteriores o de la nube (línea/servicio/pase nulo, nombre no texto,
  // perfil string...). Cada pieza inválida se descarta o se normaliza
  // aquí; nunca truena el primer pintado ni se borra lo válido.
  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function objectList(v) { return (Array.isArray(v) ? v : []).filter(isPlainObject); }
  function ensureAccountShape(account) {
    if (!isPlainObject(account)) return account;
    account.name = typeof account.name === 'string' ? account.name : '';
    account.email = typeof account.email === 'string' ? account.email : '';
    account.whatsapp = typeof account.whatsapp === 'string' ? account.whatsapp : '';
    account.services = objectList(account.services);
    account.passes = objectList(account.passes);
    if (!isPlainObject(account.profile)) account.profile = { photo: '', birthday: '', phone: '', allergies: [] };
    if (typeof account.profile.photo !== 'string') account.profile.photo = '';
    if (!Array.isArray(account.profile.allergies)) account.profile.allergies = [];
    account.profile.allergies = account.profile.allergies.filter(a => typeof a === 'string');
    if (!isPlainObject(account.lines)) account.lines = {};
    for (const key of Object.keys(account.lines)) {
      if (!isPlainObject(account.lines[key])) delete account.lines[key];
    }
    if (!isPlainObject(account.media)) account.media = {};
    for (const key of Object.keys(account.media)) {
      account.media[key] = objectList(account.media[key]);
    }
    account.audit = objectList(account.audit);
    account.dataRequests = normalizeDataRequests(account.dataRequests);
    account.staff = objectList(account.staff);
    account.menuItems = objectList(account.menuItems);
    account.reviews = normalizeReviews(account.reviews);
    account.favorites = (Array.isArray(account.favorites) ? account.favorites : [])
      .filter(f => typeof f === 'string');
    if (!isPlainObject(account.driverProfile)) account.driverProfile = {};
    if (account.payoutSchedule == null) account.payoutSchedule = '';
    for (const line of Object.values(account.lines)) {
      if (!isPlainObject(line.answers)) line.answers = {};
      if (!isPlainObject(line.evidence)) line.evidence = {};
      if (!isPlainObject(line.evidenceFiles)) line.evidenceFiles = {};
      if (line.categoryId === 'mar-tours') {
        const slots = migrateBoardingPoints(line.answers);
        line.answers.boardingPoints = slots;
        if (slots[0].label) line.answers.dock = slots[0].label;
        if (slots[0].zone && !line.answers.zone) line.answers.zone = slots[0].zone;
        if (slots[0].lat != null) line.answers.pinLat = String(slots[0].lat);
        if (slots[0].lng != null) line.answers.pinLng = String(slots[0].lng);
      }
    }
    for (const svc of account.services) {
      if (!Array.isArray(svc.days)) svc.days = typeof svc.days === 'string' ? svc.days.split(/\s+/).filter(Boolean) : [];
      if (svc.categoryId === 'mar-tours') {
        const slots = migrateBoardingPoints(svc);
        svc.boardingPoints = slots;
        if (slots[0].label) svc.detail = slots[0].label;
        if (slots[0].zone && !svc.zone) svc.zone = slots[0].zone;
        if (slots[0].lat != null) svc.lat = slots[0].lat;
        if (slots[0].lng != null) svc.lng = slots[0].lng;
      } else if (!Array.isArray(svc.boardingPoints)) {
        svc.boardingPoints = [];
      }
      Object.assign(svc, normalizeTableConfig(svc), normalizeUnitConfig(svc));
      svc.activities = normalizeActivities(svc.activities);
      svc.seatOffers = normalizeSeatOffers(svc.seatOffers);
      svc.inclusions = normalizeInclusions(svc.inclusions);
      svc.cancellationPolicy = String(svc.cancellationPolicy || '').trim().slice(0, 500);
    }
    for (const member of account.staff) {
      if (!member.role) member.role = 'staff-escaneo';
      if (member.active == null) member.active = true;
    }
    return account;
  }

  // Lo que falta para publicar (no bloquea guardar el avance): precio y,
  // en Mar y Tours, las dos ubicaciones de abordaje completas y distintas.
  function serviceCompleteness(input) {
    const data = input || {};
    const missing = [];
    if (!(Number(data.price) > 0)) missing.push('Escribe un precio válido en MXN');
    if (data.categoryId === 'mar-tours') missing.push(...boardingPointErrors(data.boardingPoints));
    return missing;
  }
  function isPublishableService(svc) {
    return !!svc && svc.status === VERIFICATION_STATUS.ACTIVE
      && serviceCompleteness(svc).length === 0;
  }
  function validateServiceInput(input, opts) {
    const data = input || {};
    const partial = !!(opts && opts.partial);
    const errors = [];
    const cat = SERVICE_CATEGORIES.find(c => c.id === data.categoryId);
    if (!cat) errors.push('Elige una categoría válida');
    else if (!cat.items.includes(data.type)) errors.push('Elige un tipo de servicio de la categoría');
    if (String(data.name || '').trim().length < 2) errors.push('Escribe el nombre del servicio');
    if (data.unit && !SERVICE_UNITS.includes(data.unit)) errors.push('Unidad de cobro no válida');
    if (Array.isArray(data.media) && data.media.length > 6) errors.push('Máximo 6 imágenes o videos');
    if (Array.isArray(data.days) && data.days.some(d => !WEEK_DAYS.includes(d))) errors.push('Día no válido');
    // Guardar avance parcial nunca se bloquea por precio/abordaje: eso
    // solo impide publicar. Antes la validación total rechazaba el
    // guardado entero y el pin marcado se perdía al salir.
    if (!partial) errors.push(...serviceCompleteness(data));
    return errors;
  }

  function serviceStatusFor(account, categoryId) {
    const line = account.lines && account.lines[categoryId];
    return line && line.status === VERIFICATION_STATUS.ACTIVE
      ? VERIFICATION_STATUS.ACTIVE
      : VERIFICATION_STATUS.PENDING_REVIEW;
  }

  function normalizeService(account, input, existing) {
    const data = input || {};
    const boardingPoints = data.categoryId === 'mar-tours'
      ? migrateBoardingPoints(data.boardingPoints ? data : (existing || data))
      : [];
    const firstBoarding = boardingPoints[0] || null;
    return {
      id: (existing && existing.id) || data.id || ('svc-' + Math.random().toString(36).slice(2, 10)),
      ownerId: account.id,
      categoryId: data.categoryId,
      type: data.type,
      name: String(data.name || '').trim(),
      desc: String(data.desc || '').trim(),
      price: Number(data.price) || 0,
      unit: data.unit || (COLLAB_SERVICE_CATEGORIES[data.categoryId] || {}).unit || 'por persona',
      from: data.from || '09:00',
      to: data.to || '18:00',
      open24: !!(data.open24 && data.from && data.from === data.to),
      days: Array.isArray(data.days) && data.days.length ? data.days.slice() : WEEK_DAYS.slice(),
      detail: firstBoarding ? firstBoarding.label : String(data.detail || '').trim(),
      cap: String(data.cap || '').trim(),
      zone: firstBoarding ? (firstBoarding.zone || String(data.zone || '').trim()) : String(data.zone || '').trim(),
      lat: firstBoarding ? firstBoarding.lat
        : (Number.isFinite(Number(data.lat)) && data.lat != null && data.lat !== '' ? Number(data.lat) : ((existing && existing.lat) ?? null)),
      lng: firstBoarding ? firstBoarding.lng
        : (Number.isFinite(Number(data.lng)) && data.lng != null && data.lng !== '' ? Number(data.lng) : ((existing && existing.lng) ?? null)),
      boardingPoints,
      media: (Array.isArray(data.media) ? data.media : []).slice(0, 6)
        .filter(m => m && (m.kind === 'image' || m.kind === 'video') && (m.src || m.url))
        .map(m => ({ kind: m.kind, src: m.src || m.url, url: m.url || (String(m.src || '').startsWith('http') ? m.src : ''),
          path: m.path || '', name: m.name || '' })),
      status: (existing && existing.status) || serviceStatusFor(account, data.categoryId),
      // price = precio a reportar del colaborador; la comisión la fija admin.
      commissionPct: existing && existing.commissionPct != null ? existing.commissionPct
        : (data.commissionPct != null ? Number(data.commissionPct) : null),
      vesselName: String(data.vesselName || (existing && existing.vesselName) || (data.categoryId === 'mar-tours' ? data.name : '') || '').trim(),
      ...normalizeTableConfig(data, existing),
      ...normalizeUnitConfig(data, existing),
      activities: normalizeActivities(data.activities != null ? data.activities : (existing && existing.activities)),
      seatOffers: normalizeSeatOffers(data.seatOffers != null ? data.seatOffers : (existing && existing.seatOffers)),
      inclusions: normalizeInclusions(data.inclusions != null ? data.inclusions : (existing && existing.inclusions)),
      cancellationPolicy: String(data.cancellationPolicy != null ? data.cancellationPolicy : ((existing && existing.cancellationPolicy) || '')).trim().slice(0, 500),
      acceptsReservations: data.acceptsReservations != null ? !!data.acceptsReservations
        : (existing && existing.acceptsReservations != null ? !!existing.acceptsReservations : null),
      eventDate: String(data.eventDate || (existing && existing.eventDate) || '').slice(0, 10),
      checkIn: String(data.checkIn || (existing && existing.checkIn) || '').slice(0, 80),
      checkOut: String(data.checkOut || (existing && existing.checkOut) || '').slice(0, 80),
      plates: String(data.plates || (existing && existing.plates) || '').slice(0, 20),
      social: String(data.social || (existing && existing.social) || '').slice(0, 160),
      activatedAt: (existing && existing.activatedAt) || '',
      createdAt: (existing && existing.createdAt) || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  // Una embarcación (servicio Mar y Tours) ofrece varias actividades como
  // opciones con precio y capacidad propios: fondo de cristal, pesca
  // deportiva, snorkel... El explorador elige actividad dentro del servicio.
  function normalizeActivities(list) {
    return (Array.isArray(list) ? list : []).slice(0, 12)
      .filter(a => a && String(a.name || '').trim().length >= 2)
      .map(a => ({ id: a.id || ('act-' + Math.random().toString(36).slice(2, 9)),
        name: String(a.name).trim().slice(0, 80),
        price: Number(a.price) > 0 ? Number(a.price) : null,
        cap: String(a.cap || '').trim().slice(0, 20),
        unit: SERVICE_UNITS.includes(a.unit) ? a.unit : 'por persona',
        desc: String(a.desc || '').trim().slice(0, 240) }));
  }
  // Oferta de asientos por evento dentro de un servicio: fecha, cupo total,
  // vendidos y precio por asiento (ej. Año Nuevo pirotecnia en fondo de cristal).
  function normalizeSeatOffers(list) {
    return (Array.isArray(list) ? list : []).slice(0, 12)
      .filter(o => o && String(o.title || '').trim().length >= 2 && Number(o.seatsTotal) > 0)
      .map(o => { const total = Math.floor(Number(o.seatsTotal));
        return { id: o.id || ('seat-' + Math.random().toString(36).slice(2, 9)),
          title: String(o.title).trim().slice(0, 100),
          date: String(o.date || '').slice(0, 10), time: String(o.time || '').slice(0, 5),
          seatsTotal: total,
          seatsSold: Math.min(total, Math.max(0, Math.floor(Number(o.seatsSold) || 0))),
          price: Number(o.price) > 0 ? Number(o.price) : null }; });
  }
  function seatOfferAvailability(offer) {
    const o = normalizeSeatOffers([offer])[0];
    if (!o) return { ok: false, available: 0, errors: ['Oferta no válida'] };
    return { ok: true, available: o.seatsTotal - o.seatsSold, offer: o };
  }
  function reserveSeats(account, serviceId, offerId, seats) {
    ensureAccountShape(account);
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, errors: ['Servicio no encontrado'] };
    svc.seatOffers = normalizeSeatOffers(svc.seatOffers);
    const offer = svc.seatOffers.find(o => o.id === offerId);
    if (!offer) return { ok: false, errors: ['Oferta de asientos no encontrada'] };
    const n = Math.floor(Number(seats) || 0);
    if (n < 1) return { ok: false, errors: ['Elige al menos un asiento'] };
    if (offer.seatsSold + n > offer.seatsTotal)
      return { ok: false, errors: ['Solo quedan ' + (offer.seatsTotal - offer.seatsSold) + ' asientos'] };
    offer.seatsSold += n;
    svc.updatedAt = new Date().toISOString();
    return { ok: true, service: svc, offer, available: offer.seatsTotal - offer.seatsSold };
  }
  function addServiceActivity(account, serviceId, activity) {
    ensureAccountShape(account);
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, errors: ['Servicio no encontrado'] };
    const act = normalizeActivities([activity])[0];
    if (!act) return { ok: false, errors: ['Escribe el nombre de la actividad'] };
    svc.activities = normalizeActivities([...(svc.activities || []), act]);
    svc.updatedAt = new Date().toISOString();
    return { ok: true, service: svc, activity: act };
  }
  function addSeatOffer(account, serviceId, offer) {
    ensureAccountShape(account);
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, errors: ['Servicio no encontrado'] };
    const normalized = normalizeSeatOffers([offer])[0];
    if (!normalized) return { ok: false, errors: ['Escribe título y cupo de asientos'] };
    svc.seatOffers = normalizeSeatOffers([...(svc.seatOffers || []), normalized]);
    svc.updatedAt = new Date().toISOString();
    return { ok: true, service: svc, offer: normalized };
  }
  // Ficha Mar y Tours (flujo BoatBooker, Pedro 2026-12-30): inclusiones y
  // política de cancelación estructuradas, capturadas por el colaborador.
  // Sin captura se muestran «por confirmar», nunca se inventan.
  function normalizeInclusions(input) {
    const list = Array.isArray(input) ? input
      : String(input || '').split(/[\n,;]+/);
    return [...new Set(list.map(x => String(x || '').trim().slice(0, 120)).filter(x => x.length >= 2))].slice(0, 12);
  }
  // Disponibilidad por fecha/salida antes de reservar: ofertas de asientos
  // por evento menos lo ocupado por pases reales de esa salida (personas de
  // pases no cancelados/rechazados con esa fecha u oferta). Sin ofertas no
  // hay disponibilidad que afirmar: lista vacía y la UI lo dice honesto.
  function availabilityByDate(service, passes) {
    const svc = service || {};
    const offers = normalizeSeatOffers(svc.seatOffers);
    const real = (Array.isArray(passes) ? passes : []).filter(pass => pass
      && pass.serviceId === svc.id
      && pass.decisionStatus !== 'rechazada'
      && !/cancel|rechaz/i.test(String(pass.status || '')));
    return offers.map(offer => {
      const passSeats = real.filter(pass => (pass.seatOfferId
          ? pass.seatOfferId === offer.id
          : String((pass.booking && pass.booking.date) || '') === offer.date && !!offer.date))
        .reduce((sum, pass) => sum + Math.max(1, Math.floor(Number(pass.booking && pass.booking.people) || 1)), 0);
      const occupied = Math.min(offer.seatsTotal, Math.max(offer.seatsSold, passSeats));
      return { ...offer, occupied, available: offer.seatsTotal - occupied,
        soldOut: offer.seatsTotal - occupied <= 0 };
    }).sort((a, b) => String(a.date + a.time).localeCompare(String(b.date + b.time)));
  }
  // Disponibilidad generalizada (flujo BoatBooker a todas las
  // categorías, Pedro 2026-12-30): filas derivadas de la capacidad
  // configurada por el colaborador menos pases reales no cancelados.
  // Sin capacidad configurada no se afirma nada: lista vacía y la UI
  // dice vacío honesto. HYPE TAXI fuera (En línea + su reseña).
  const REVIEW_CATEGORIES = ['mesas-clubes', 'mar-tours', 'playa-day-pass', 'eventos', 'estancias-villa'];
  function realPassesFor(service, passes) {
    const svc = service || {};
    return (Array.isArray(passes) ? passes : []).filter(pass => pass
      && pass.serviceId === svc.id
      && pass.decisionStatus !== 'rechazada'
      && !/cancel|rechaz/i.test(String(pass.status || '')));
  }
  function availRow(label, total, occupied, unitLabel, extra) {
    const t = Math.max(0, Math.floor(Number(total) || 0));
    const o = Math.min(t, Math.max(0, Math.floor(Number(occupied) || 0)));
    return { label, total: t, occupied: o, available: t - o, soldOut: t - o <= 0,
      unitLabel, ...(extra || {}) };
  }
  function availabilityForCategory(service, passes) {
    const svc = service || {};
    const real = realPassesFor(svc, passes);
    const byLabel = (label) => real.filter(p => String((p.booking && p.booking.date) || '') === label);
    if (svc.categoryId === 'mar-tours' || svc.categoryId === 'eventos') {
      const offers = availabilityByDate(svc, passes);
      if (offers.length) return offers.map(o => availRow(
        (o.title || 'Salida') + (o.date ? ' · ' + o.date : '') + (o.time ? ' ' + o.time : ''),
        o.seatsTotal, o.occupied, svc.categoryId === 'mar-tours' ? 'asientos' : 'lugares',
        { date: o.date, time: o.time, price: o.price }));
      if (svc.categoryId === 'eventos' && Number(svc.cap) > 0) {
        return ['Hoy', 'Mañana'].map(label => availRow(label, svc.cap,
          byLabel(label).reduce((n, p) => n + Math.max(1, Math.floor(Number(p.booking && p.booking.people) || 1)), 0),
          'lugares'));
      }
      return [];
    }
    if (svc.categoryId === 'mesas-clubes') {
      const plan = tablePlanFor(svc, []);
      if (!plan.enabled) return [];
      return ['Hoy', 'Mañana'].map(label => {
        const occupiedIds = new Set(byLabel(label).map(p => p.booking && p.booking.tableId).filter(Boolean));
        return availRow(label, plan.tables.length, occupiedIds.size || byLabel(label).length, 'mesas');
      });
    }
    if (svc.categoryId === 'playa-day-pass') {
      const cam = camastroUnitsFor(svc, []);
      if (cam.eligible && cam.units.length) {
        return ['Hoy', 'Mañana'].flatMap(label => CAMASTRO_TYPES.map(type => {
          const units = cam.units.filter(u => u.type === type);
          if (!units.length) return null;
          const occupiedIds = new Set(byLabel(label).map(p => p.booking && p.booking.unitId).filter(Boolean));
          return availRow(label + ' · ' + type, units.length,
            units.filter(u => occupiedIds.has(u.id)).length, 'camastros');
        }).filter(Boolean));
      }
      if (Number(svc.cap) > 0) {
        return ['Hoy', 'Mañana'].map(label => availRow(label, svc.cap,
          byLabel(label).reduce((n, p) => n + Math.max(1, Math.floor(Number(p.booking && p.booking.camastros) || 1)), 0),
          'lugares'));
      }
      return [];
    }
    if (svc.categoryId === 'estancias-villa') {
      const rooms = Math.floor(Number(svc.cap) || 0);
      if (!rooms) return [];
      return ['Hoy', 'Mañana'].map(label => availRow(label, rooms, byLabel(label).length, 'unidades'));
    }
    return [];
  }
  // Reseña solo de quien vivió el servicio: pase usado por escaneo QR,
  // del propio explorador, una por folio, en toda categoría de
  // servicios (HYPE TAXI conserva su reseña al completar viaje).
  function normalizeReviews(list) {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).filter(r => r && r.folio
      && Number(r.stars) >= 1 && Number(r.stars) <= 5 && !seen.has(r.folio)
      && seen.add(r.folio))
      .map(r => ({ folio: String(r.folio).slice(0, 32),
        serviceId: String(r.serviceId || '').slice(0, 128),
        ownerId: String(r.ownerId || '').slice(0, 128),
        explorerId: String(r.explorerId || r.explorerUid || '').slice(0, 128),
        categoryId: String(r.categoryId || 'mar-tours').slice(0, 64),
        serviceName: String(r.serviceName || '').slice(0, 160),
        explorerName: String(r.explorerName || '').slice(0, 80),
        stars: Math.round(Number(r.stars)),
        text: String(r.text || '').trim().slice(0, 500),
        createdAt: String(r.createdAt || '') }));
  }
  function canReviewPass(pass, explorerId) {
    return !!pass && REVIEW_CATEGORIES.includes(pass.categoryId) && pass.status === 'Usado'
      && pass.decisionStatus !== 'pendiente' && pass.decisionStatus !== 'rechazada'
      && (!explorerId || pass.explorerId === explorerId || pass.explorerUid === explorerId);
  }
  function createReview(account, pass, input) {
    if (!account) return { ok: false, error: 'Crea tu cuenta para reseñar' };
    ensureAccountShape(account);
    if (!canReviewPass(pass, account.id))
      return { ok: false, error: 'Solo puedes reseñar tras vivir el servicio: tu pase debe estar marcado usado por escaneo QR.' };
    if (account.reviews.some(r => r.folio === pass.folio))
      return { ok: false, error: 'Ya reseñaste este pase.' };
    const stars = Math.round(Number(input && input.stars) || 0);
    if (stars < 1 || stars > 5) return { ok: false, error: 'Elige de 1 a 5 estrellas.' };
    const review = normalizeReviews([{ folio: pass.folio, serviceId: pass.serviceId,
      ownerId: pass.ownerId, explorerId: account.id, categoryId: pass.categoryId,
      serviceName: pass.name, explorerName: account.name, stars,
      text: input && input.text, createdAt: (input && input.now) || new Date().toISOString() }])[0];
    account.reviews.push(review);
    return { ok: true, review };
  }
  function reviewSummary(reviews, serviceId) {
    const rows = normalizeReviews(reviews).filter(r => !serviceId || r.serviceId === serviceId);
    if (!rows.length) return { average: null, count: 0, label: 'Sin reseñas verificadas todavía' };
    const average = rows.reduce((sum, r) => sum + r.stars, 0) / rows.length;
    return { average, count: rows.length,
      label: average.toFixed(1) + ' de 5 · ' + rows.length + (rows.length === 1 ? ' reseña verificada' : ' reseñas verificadas') };
  }
  // Cuenta de colaborador separada de los servicios: la cuenta solo exige
  // nombre y método de contacto; cada servicio se agrega con su módulo.
  function collaboratorAccountStatus(account) {
    const name = String((account && account.name) || '').trim();
    const contact = String((account && (account.whatsapp || account.email)) || '').trim();
    const missing = [];
    if (name.length < 2) missing.push('nombre');
    if (contact.replace(/\D/g, '').length < 10 && !/@/.test(contact)) missing.push('método de contacto');
    return { complete: missing.length === 0, missing,
      services: account && Array.isArray(account.services) ? account.services.length : 0 };
  }
  const SERVICE_MODULES = Object.freeze({
    'mar-tours': { title: 'Embarcaciones', addLabel: 'Agregar embarcación', unit: 'por persona',
      features: ['actividades', 'abordaje', 'asientos-evento'] },
    'mesas-clubes': { title: 'Mesas y clubes', addLabel: 'Agregar servicio', unit: 'por persona', features: ['menu'] },
    'playa-daypass': { title: 'Playa y Day Pass', addLabel: 'Agregar servicio', unit: 'por persona', features: ['asientos-evento'] },
    'eventos': { title: 'Eventos', addLabel: 'Agregar evento', unit: 'por persona', features: ['asientos-evento'] },
    'estancias-villa': { title: 'Estancias', addLabel: 'Agregar estancia', unit: 'por noche', features: [] },
    'movilidad': { title: 'Movilidad', addLabel: 'Agregar unidad', unit: 'por viaje', features: [] }
  });
  function serviceModuleFor(categoryId) {
    return SERVICE_MODULES[categoryId] || { title: 'Servicios', addLabel: 'Agregar servicio', unit: 'por persona', features: [] };
  }

  function addService(account, input, opts) {
    ensureAccountShape(account);
    const errors = validateServiceInput(input, opts);
    if (errors.length) return { ok: false, errors, missing: serviceCompleteness(input) };
    const service = normalizeService(account, input, null);
    if (service.status === VERIFICATION_STATUS.ACTIVE) {
      const line = account.lines[service.categoryId];
      service.activatedAt = (line && line.activatedAt) || service.createdAt;
    }
    account.services.push(service);
    return { ok: true, service, missing: serviceCompleteness(service) };
  }

  function updateService(account, serviceId, input, opts) {
    ensureAccountShape(account);
    const idx = account.services.findIndex(svc => svc.id === serviceId);
    if (idx < 0) return { ok: false, errors: ['Servicio no encontrado'] };
    const errors = validateServiceInput(input, opts);
    if (errors.length) return { ok: false, errors, missing: serviceCompleteness(input) };
    const prev = account.services[idx];
    const next = normalizeService(account, input, prev);
    // Si cambia de categoría y la nueva no está verificada, vuelve a revisión.
    if (next.categoryId !== prev.categoryId) next.status = serviceStatusFor(account, next.categoryId);
    account.services[idx] = next;
    return { ok: true, service: next, missing: serviceCompleteness(next) };
  }

  function setServicePaused(account, serviceId, paused) {
    ensureAccountShape(account);
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, error: 'Servicio no encontrado' };
    svc.status = paused ? VERIFICATION_STATUS.SUSPENDED : serviceStatusFor(account, svc.categoryId);
    return { ok: true, service: svc };
  }

  function removeService(account, serviceId) {
    ensureAccountShape(account);
    const before = account.services.length;
    account.services = account.services.filter(x => x.id !== serviceId);
    return { ok: account.services.length < before };
  }

  // Interruptor admin también por servicio (cola de revisión).
  function adminReviewService(account, serviceId, decision, opts) {
    ensureAccountShape(account);
    const o = opts || {};
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, error: 'Servicio no encontrado' };
    const from = svc.status;
    let to = '';
    if (decision === 'accept' && [VERIFICATION_STATUS.PENDING_REVIEW, VERIFICATION_STATUS.SUSPENDED].includes(from)) to = VERIFICATION_STATUS.ACTIVE;
    else if (decision === 'decline' && from === VERIFICATION_STATUS.PENDING_REVIEW) to = VERIFICATION_STATUS.DRAFT;
    else if (decision === 'pause' && from === VERIFICATION_STATUS.ACTIVE) to = VERIFICATION_STATUS.SUSPENDED;
    else return { ok: false, error: `No se puede ${decision} un servicio en ${from}` };
    svc.status = to;
    if (to === VERIFICATION_STATUS.ACTIVE && !svc.activatedAt) svc.activatedAt = o.now || new Date().toISOString();
    account.audit.push({
      categoryId: svc.categoryId, serviceId: svc.id, decision, from, to,
      admin: o.admin || 'admin', reason: String(o.reason || ''),
      at: o.now || new Date().toISOString()
    });
    return { ok: true, status: to };
  }

  // Horario: apertura igual a cierre NO se infiere como 24 horas.
  // Solo con confirmación explícita del colaborador (open24) se publica
  // «24 horas»; sin ella, «horario por confirmar» (caso Milk Shake).
  function scheduleText(svc) {
    const days = Array.isArray(svc.days) && svc.days.length ? svc.days.join(' ') + ' · ' : '';
    if (svc.from && svc.from === svc.to) return days + (svc.open24 ? '24 horas' : 'horario por confirmar');
    return days + (svc.from || '') + '–' + (svc.to || '');
  }
  function lineScheduleText(answers) {
    const a = answers || {};
    const days = String(a.scheduleDays || '').split(' ').filter(Boolean);
    const from = a.scheduleFrom || '', to = a.scheduleTo || '';
    if (days.length && from && to) {
      if (from === to) return days.join(' ') + ' · ' + (a.schedule24Confirmed ? '24 horas' : 'horario por confirmar');
      return days.join(' ') + ' · ' + from + '–' + to;
    }
    // Texto heredado sin confirmación guardada: nunca publicar 24 horas.
    const text = String(a.schedule || '');
    if (!a.schedule24Confirmed && /(\d{1,2}:\d{2})\s*[–-]\s*\1/.test(text)) {
      return text.replace(/(\d{1,2}:\d{2})\s*[–-]\s*\1/, 'horario por confirmar');
    }
    return text.replace(/24\s*horas/gi, a.schedule24Confirmed ? '24 horas' : 'horario por confirmar');
  }
  function scheduleAmbiguous(from, to, confirmed) {
    return !!(from && to && from === to && !confirmed);
  }
  // Checklist del expediente para la decisión admin (flujo 4 v2):
  // completo habilita Aceptar; con faltante se exige motivo registrado.
  function adminChecklist(account, entry) {
    const items = [];
    const push = (label, ok) => items.push({ label, ok: !!ok });
    push('Identidad y contacto', account && account.name && (account.email || account.whatsapp));
    if (!entry) return { items, complete: false, missing: items.filter(i => !i.ok).map(i => i.label) };
    if (entry.kind === 'line') {
      const line = entry.line, a = line.answers || {};
      const req = CATEGORY_REQUIREMENTS[entry.categoryId] || { questions: [], evidence: [] };
      for (const [field, prompt] of req.questions) {
        if (field === 'schedule') push('Horario confirmado', String(a.schedule || '').trim() && !scheduleAmbiguous(a.scheduleFrom, a.scheduleTo, a.schedule24Confirmed) && !/por confirmar/i.test(lineScheduleText(a)));
        else if (entry.categoryId === 'mar-tours' && field === 'dock') {
          const slots = migrateBoardingPoints(a);
          push('Punto de abordaje 1 con pin', isCompleteBoardingPoint(slots[0]));
          push('Punto de abordaje 2 con pin', isCompleteBoardingPoint(slots[1])
            && !boardingPointErrors(slots).some(e => /mismo pin/.test(e)));
        }
        else push(prompt.replace(/^¿|\?$/g, ''), String(a[field] || '').trim());
      }
      for (const [field, label] of req.evidence) push(label, String((line.evidence || {})[field] || '').trim());
      if (entry.categoryId !== 'mar-tours') push('Pin en el mapa', Number(a.pinLat) && Number(a.pinLng));
      push('Fotos del negocio', ((account.media || {})[entry.categoryId] || []).length > 0);
      const svc = (account.services || []).find(x => x.categoryId === entry.categoryId);
      push('Precio a reportar', svc && svc.price != null && Number(svc.price) > 0);
    } else {
      const svc = entry.service || {};
      push('Nombre del servicio', svc.name);
      push('Precio a reportar', svc.price != null && Number(svc.price) > 0);
      push('Horario confirmado', svc.from && svc.to && !scheduleAmbiguous(svc.from, svc.to, svc.open24));
      if (svc.categoryId === 'mar-tours' || entry.categoryId === 'mar-tours') {
        const slots = migrateBoardingPoints(svc);
        push('Punto de abordaje 1 con pin', isCompleteBoardingPoint(slots[0]));
        push('Punto de abordaje 2 con pin', isCompleteBoardingPoint(slots[1])
          && !boardingPointErrors(slots).some(e => /mismo pin/.test(e)));
      } else {
        push('Pin en el mapa', svc.lat != null && svc.lng != null);
      }
      push('Fotos del servicio', (svc.media || []).length > 0);
      push('Zona', svc.zone || (migrateBoardingPoints(svc)[0] || {}).zone);
    }
    push('Comisión definida', true); // automática Maestro o manual, siempre hay valor
    const missing = items.filter(i => !i.ok).map(i => i.label);
    return { items, complete: missing.length === 0, missing };
  }

  // ===== Precio a reportar + comisión Hype (admin) =====
  // El colaborador sube su precio a reportar; One By Pro fija la comisión
  // por servicio. Sin comisión manual rige el Maestro: 5% los primeros
  // 30 días desde la activación y 10% desde el día 31. El explorador ve
  // solo el precio final = precio a reportar + comisión.
  const PAYMENT_METHODS = Object.freeze(['efectivo', 'tarjeta']);
  function defaultCommissionPct(activatedAt, now) {
    const start = activatedAt ? new Date(activatedAt).getTime() : NaN;
    if (!Number.isFinite(start)) return 10;
    const at = now ? new Date(now).getTime() : Date.now();
    const days = Math.floor((at - start) / 86400000);
    return days < 30 ? 5 : 10;
  }
  function commissionPctFor(item, now) {
    if (item && item.commissionPct != null && Number.isFinite(Number(item.commissionPct))) {
      return Number(item.commissionPct);
    }
    return defaultCommissionPct(item && item.activatedAt, now);
  }
  function priceBreakdown(reportPrice, item, now) {
    if (reportPrice == null || !(Number(reportPrice) >= 0)) {
      return { reportPrice: null, commissionPct: commissionPctFor(item, now), commissionAmount: null, finalPrice: null };
    }
    const report = Math.round(Number(reportPrice) * 100) / 100;
    const pct = commissionPctFor(item, now);
    const commissionAmount = Math.round(report * pct) / 100;
    return { reportPrice: report, commissionPct: pct, commissionAmount,
      finalPrice: Math.round((report + commissionAmount) * 100) / 100 };
  }
  function setServiceCommission(account, serviceId, pct) {
    ensureAccountShape(account);
    const svc = account.services.find(x => x.id === serviceId);
    if (!svc) return { ok: false, error: 'Servicio no encontrado' };
    if (pct === null || pct === '' || pct === undefined) { svc.commissionPct = null; return { ok: true, service: svc }; }
    const value = Number(pct);
    if (!Number.isFinite(value) || value < 0 || value > 100) return { ok: false, error: 'Comisión inválida (0 a 100%)' };
    svc.commissionPct = value;
    return { ok: true, service: svc };
  }
  function setLineCommission(account, categoryId, pct) {
    const line = account.lines && account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (pct === null || pct === '' || pct === undefined) { line.commissionPct = null; return { ok: true, line }; }
    const value = Number(pct);
    if (!Number.isFinite(value) || value < 0 || value > 100) return { ok: false, error: 'Comisión inválida (0 a 100%)' };
    line.commissionPct = value;
    return { ok: true, line };
  }
  // El colaborador puede pausar/reactivar su propia línea legacy.
  function setLinePaused(account, categoryId, paused) {
    const line = account.lines && account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (paused && line.status === VERIFICATION_STATUS.ACTIVE) line.status = VERIFICATION_STATUS.SUSPENDED;
    else if (!paused && line.status === VERIFICATION_STATUS.SUSPENDED) line.status = VERIFICATION_STATUS.ACTIVE;
    else return { ok: false, error: 'La línea no se puede ' + (paused ? 'pausar' : 'reactivar') + ' en ' + line.status };
    return { ok: true, line };
  }

  // ===== Staff del colaborador: solo escanea, sin finanzas =====
  function addStaff(account, input) {
    ensureAccountShape(account);
    const data = input || {};
    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim().toLowerCase();
    const whatsapp = String(data.whatsapp || '').trim();
    if (name.length < 2) return { ok: false, error: 'Escribe el nombre del staff' };
    const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    const waOk = whatsapp.replace(/\D/g, '').length >= 10;
    if (!emailOk && !waOk) return { ok: false, error: 'Escribe un correo válido o un WhatsApp de 10 dígitos' };
    if (account.staff.some(st => (emailOk && st.email === email) || (waOk && st.whatsapp.replace(/\D/g, '') === whatsapp.replace(/\D/g, '')))) {
      return { ok: false, error: 'Esa persona ya está en tu staff' };
    }
    const role = data.role === 'conductor-flotilla' ? 'conductor-flotilla' : 'staff-escaneo';
    if (role === 'conductor-flotilla' && !emailOk) {
      return { ok: false, error: 'El conductor de flotilla necesita correo para entrar con su cuenta' };
    }
    if (role === 'conductor-flotilla' && !String(data.unitId || data.vehicle || '').trim()) {
      return { ok: false, error: 'Asigna una unidad al conductor de flotilla' };
    }
    const member = { id: 'staff-' + Math.random().toString(36).slice(2, 9), name,
      email: emailOk ? email : '', whatsapp: waOk ? whatsapp : '', role,
      serviceType: ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'].includes(data.serviceType) ? data.serviceType : 'HYPE GO',
      unitId: String(data.unitId || '').trim(), vehicle: String(data.vehicle || '').trim(),
      plates: String(data.plates || '').trim(), active: data.active !== false,
      createdAt: new Date().toISOString() };
    account.staff.push(member);
    return { ok: true, member };
  }
  function removeStaff(account, staffId) {
    ensureAccountShape(account);
    const before = account.staff.length;
    account.staff = account.staff.filter(st => st.id !== staffId);
    return { ok: account.staff.length < before };
  }

  // Tarjetas públicas del explorador: servicios ACTIVE por separado. Las
  // líneas ACTIVE anteriores sin servicios cargados (p. ej. Reservas
  // Arizmendi) se muestran como tarjeta heredada sin precio inventado.
  function publicServiceCards(registry) {
    const cards = [];
    const allReviews = normalizeReviews((registry || []).flatMap(a => a
      ? [...(a.reviews || []), ...(a._publicReviews || [])] : []));
    const allPasses = (registry || []).flatMap(a => a
      ? [...(a.passes || []), ...(a._issuedPasses || [])] : []);
    for (const account of registry || []) {
      if (!isPlainObject(account)) continue;
      ensureAccountShape(account);
      for (const svc of account.services) {
        if (!isPublishableService(svc)) continue;
        const cat = SERVICE_CATEGORIES.find(c => c.id === svc.categoryId);
        const bd = priceBreakdown(svc.price, svc);
        const boardingPoints = svc.categoryId === 'mar-tours' ? completeBoardingPoints(svc) : [];
        cards.push({
          ...svc,
          boardingPoints,
          detail: boardingPoints[0] ? boardingPoints[0].label : (svc.detail || ''),
          zone: svc.zone || (boardingPoints[0] ? boardingPoints[0].zone : ''),
          lat: boardingPoints[0] ? boardingPoints[0].lat : (svc.lat != null ? svc.lat : null),
          lng: boardingPoints[0] ? boardingPoints[0].lng : (svc.lng != null ? svc.lng : null),
          price: bd.finalPrice,
          reportPrice: bd.reportPrice,
          commissionPct: bd.commissionPct,
          commissionAmount: bd.commissionAmount,
          finalPrice: bd.finalPrice,
          ownerName: account.name,
          categoryTitle: cat ? cat.title : svc.categoryId,
          schedule: scheduleText(svc),
          cover: (svc.media && svc.media[0]) || null,
          menuItems: ['mesas-clubes','playa-day-pass'].includes(svc.categoryId) ? publicMenuItems(account) : [],
          availability: availabilityForCategory(svc, allPasses),
          reviews: allReviews.filter(r => r.serviceId === svc.id),
          reviewSummary: reviewSummary(allReviews, svc.id),
          legacy: false
        });
      }
      for (const line of Object.values(account.lines)) {
        if (line.status !== VERIFICATION_STATUS.ACTIVE) continue;
        if (account.services.some(svc => svc.categoryId === line.categoryId && isPublishableService(svc))) continue;
        const cat = SERVICE_CATEGORIES.find(c => c.id === line.categoryId);
        const a = line.answers || {};
        const cover = coverMedia(account, line.categoryId);
        const boardingPoints = line.categoryId === 'mar-tours' ? completeBoardingPoints(a) : [];
        cards.push({
          id: 'line:' + account.id + ':' + line.categoryId,
          ownerId: account.id,
          ownerName: account.name,
          categoryId: line.categoryId,
          categoryTitle: cat ? cat.title : line.categoryId,
          type: cat ? cat.items[0] : '',
          name: a.serviceName || a.businessName || a.brand || account.name,
          desc: '',
          price: null,
          reportPrice: null,
          commissionPct: commissionPctFor(line),
          commissionAmount: null,
          finalPrice: null,
          unit: '',
          from: '', to: '', days: [],
          schedule: lineScheduleText(a),
          boardingPoints,
          lat: boardingPoints[0] ? boardingPoints[0].lat : (a.pinLat ? Number(a.pinLat) : null),
          lng: boardingPoints[0] ? boardingPoints[0].lng : (a.pinLng ? Number(a.pinLng) : null),
          detail: boardingPoints[0] ? boardingPoints[0].label : (a.dock || a.zone || a.venue || ''),
          cap: a.capacity || '',
          zone: a.zone || (boardingPoints[0] ? boardingPoints[0].zone : ''),
          media: cover ? [{ kind: cover.kind || 'image', src: cover.url || cover.src || cover.dataUrl, url: cover.url || '', path: cover.path || '', name: cover.name }] : [],
          cover: cover ? { kind: cover.kind || 'image', src: cover.url || cover.src || cover.dataUrl, url: cover.url || '', path: cover.path || '', name: cover.name } : null,
          status: VERIFICATION_STATUS.ACTIVE,
          menuItems: ['mesas-clubes','playa-day-pass'].includes(line.categoryId) ? publicMenuItems(account) : [],
          inclusions: normalizeInclusions(a.inclusions),
          cancellationPolicy: String(a.cancellationPolicy || '').trim().slice(0, 500),
          seatOffers: [], availability: [],
          reviews: allReviews.filter(r => r.ownerId === account.id && r.categoryId === line.categoryId),
          reviewSummary: reviewSummary(allReviews.filter(r => r.ownerId === account.id && r.categoryId === line.categoryId), ''),
          legacy: true
        });
      }
    }
    return cards;
  }

  // Pines del mapa principal: solo oferta ACTIVE con ubicación registrada
  // en la entrevista (pin de abordaje) o en el servicio. Nada predefinido.
  function mapPins(registry) {
    const pins = [];
    for (const card of publicServiceCards(registry)) {
      const boardingPoints = card.categoryId === 'mar-tours' ? completeBoardingPoints(card) : [];
      const locations = boardingPoints.length
        ? boardingPoints.map((point, i) => ({ point, index: i, lat: point.lat, lng: point.lng }))
        : [{ point: null, index: 0, lat: Number(card.lat), lng: Number(card.lng) }];
      for (const location of locations) {
        const { point, lat, lng } = location;
        if (!validBoardingCoords(lat, lng)) continue;
        pins.push({
          id: point ? card.id + ':' + point.id : card.id,
          cardId: card.id,
          serviceId: card.id,
          boardingPointId: point ? point.id : '',
          boardingPointIndex: point ? location.index + 1 : 0,
          boardingPointLabel: point ? point.label : '',
          boardingPointZone: point ? point.zone : '',
          boardingPoints,
          ownerId: card.ownerId, ownerName: card.ownerName,
          categoryId: card.categoryId, categoryTitle: card.categoryTitle,
          type: card.type, name: card.name,
          detail: point ? point.label : (card.detail || ''),
          zone: point ? (point.zone || card.zone || '') : (card.zone || ''),
          schedule: card.schedule || '', finalPrice: card.finalPrice,
          unit: card.unit || '', lat: Number(lat), lng: Number(lng)
        });
      }
    }
    return pins;
  }

  // Conductores HYPE TAXI en línea: solo reales, públicos (línea ACTIVE,
  // publicVisible) y con posición fresca. Nada inventado.
  const DRIVER_FRESH_MS = 120000;
  function driverPins(locations, now) {
    const t = typeof now === 'number' ? now : Date.now();
    return (locations || []).filter(d => {
      if (!d || d.online !== true || d.publicVisible !== true) return false;
      const lat = Number(d.lat), lng = Number(d.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || !lat || !lng) return false;
      const updatedAt = Number(d.updatedAt) || 0;
      return updatedAt > 0 && (t - updatedAt) <= DRIVER_FRESH_MS;
    }).map(d => ({
      id: 'driver:' + (d.uid || d.id || ''),
      uid: d.uid || d.id || '',
      name: d.name || 'Conductor HYPE TAXI',
      serviceType: ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'].includes(d.serviceType) ? d.serviceType : 'HYPE GO',
      lat: Number(d.lat), lng: Number(d.lng), updatedAt: Number(d.updatedAt),
      fleetOwnerUid: d.fleetOwnerUid || '', unitId: d.unitId || '',
      vehicle: d.vehicle || '', plates: d.plates || ''
    }));
  }


  // Viaje HYPE TAXI en tiempo real: estados y reglas puras (espejo de
  // firestore.rules). Sin precios inventados: tarifa real o por confirmar.
  const TRIP_STATUSES = ['SOLICITADO', 'EN_CAMINO', 'LLEGO', 'EN_VIAJE', 'COMPLETADO', 'CANCELADO'];
  const TRIP_TRANSITIONS = {
    SOLICITADO: ['EN_CAMINO', 'CANCELADO'],
    EN_CAMINO: ['LLEGO', 'CANCELADO'],
    LLEGO: ['EN_VIAJE', 'CANCELADO'],
    EN_VIAJE: ['COMPLETADO', 'CANCELADO'],
    COMPLETADO: [], CANCELADO: []
  };
  function canTripTransition(from, to) {
    return (TRIP_TRANSITIONS[from] || []).includes(to);
  }
  function haversineKm(a, b) {
    if (!a || !b) return null;
    const lat1 = Number(a.lat), lng1 = Number(a.lng), lat2 = Number(b.lat), lng2 = Number(b.lng);
    if (![lat1, lng1, lat2, lng2].every(Number.isFinite)) return null;
    const rad = (d) => d * Math.PI / 180;
    const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  // Distancia en línea recta desde posiciones reales; ETA estimado a
  // velocidad urbana promedio. Sin posiciones no se inventa nada.
  function tripEta(driverCoords, targetCoords) {
    const km = haversineKm(driverCoords, targetCoords);
    if (km == null) return { km: null, etaMin: null, text: 'Calculando…' };
    const etaMin = Math.max(1, Math.round(km / 25 * 60));
    const dist = km < 1 ? Math.round(km * 1000) + ' m' : km.toFixed(1) + ' km';
    return { km, etaMin, text: dist + ' · ~' + etaMin + ' min' };
  }
  function buildTripRequest(input) {
    const i = input || {};
    const fareValue = i.fare != null ? Number(i.fare) : null;
    const fare = fareValue > 0 ? Math.round(fareValue * 100) / 100 : null;
    const commissionAmount = fare == null ? null : Math.round(fare * 5) / 100;
    const coord = (c) => (c && Number.isFinite(Number(c.lat)) && Number.isFinite(Number(c.lng)))
      ? { lat: Number(c.lat), lng: Number(c.lng) } : null;
    const origin = coord(i.originCoords), dest = coord(i.destCoords);
    return {
      explorerUid: String(i.explorerUid || ''),
      explorerName: String(i.explorerName || '').slice(0, 80),
      serviceType: ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'].includes(i.serviceType) ? i.serviceType : 'HYPE GO',
      originText: String(i.originText || 'Mi ubicación').slice(0, 160),
      destText: String(i.destText || '').slice(0, 160),
      originLat: origin ? origin.lat : null, originLng: origin ? origin.lng : null,
      destLat: dest ? dest.lat : null, destLng: dest ? dest.lng : null,
      people: Math.max(1, Math.min(12, Number(i.people) || 1)),
      requestedDriverUid: String(i.requestedDriverUid || ''),
      driverUid: '', driverName: '', status: 'SOLICITADO',
      rejectedBy: [], driverLat: null, driverLng: null, driverLocationAt: 0,
      fare, commissionPct: 5, commissionAmount,
      finalPrice: fare == null ? null : Math.round((fare + commissionAmount) * 100) / 100,
      fareStatus: fare == null ? 'por-confirmar' : 'confirmado',
      passFolio: '', qrVerifiedAt: 0, qrUsedAt: 0, qrAttempts: [],
      arrivedAt: 0, noShowAt: 0, completedAt: 0,
      explorerRatingByDriver: 0, driverRatingByExplorer: 0,
      fleetOwnerUid: '', unitId: '', vehicle: '', plates: '',
      cancelReason: '', cancelledBy: '',
      requestExpiresAt: (i.now || Date.now()) + 15000,
      createdAt: i.now || Date.now(), updatedAt: i.now || Date.now()
    };
  }
  // actor {uid,isAdmin}; driver {online,lineActive,serviceType}
  function canReadTrip(actor, trip, driver) {
    if (!actor || !trip) return false;
    if (actor.isAdmin || actor.uid === trip.explorerUid || actor.uid === trip.driverUid) return true;
    if (trip.status !== 'SOLICITADO' || !driver) return false;
    return driver.online === true && driver.lineActive === true
      && driver.serviceType === trip.serviceType
      && (!trip.requestedDriverUid || trip.requestedDriverUid === actor.uid)
      && !(trip.rejectedBy || []).includes(actor.uid);
  }
  function canAcceptTrip(actor, trip, driver) {
    return canReadTrip(actor, trip, driver) && trip.status === 'SOLICITADO' && !trip.driverUid
      && actor.uid !== trip.explorerUid;
  }

  function makeFolio(random) {
    const rnd = typeof random === 'function' ? random : Math.random;
    let code = '';
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(rnd() * chars.length) % chars.length];
    return 'HX-' + code;
  }

  function passQrPayload(pass) {
    return 'HYPE-WALLET|' + pass.folio + '|' + pass.serviceId + '|' + pass.ownerId
      + (pass.tripId ? '|' + pass.tripId + '|' + (pass.ownerId || '') : '');
  }

  // Reserva → pase QR automático en la HYPE WALLET del explorador. El pase
  // vive en la cuenta del explorador y se refleja en los emitidos del dueño.

  // ===== Servicios Cover Flow v15: mesas, camastros, carta y ubicación =====
  // Modelo mínimo del colaborador: el negocio declara si habilita reserva
  // por mesa y cuántas mesas/unidades tiene por zona/tipo. Las posiciones
  // del plano se derivan de forma determinista; nunca se inventa una mesa,
  // camastro, platillo o precio que el negocio no haya cargado.
  const TABLE_ZONES = Object.freeze({
    'Restaurantes': ['Terraza', 'Interior', 'Barra'],
    'Bares': ['Terraza', 'Interior', 'Barra'],
    'Antros': ['VIP', 'Pista', 'Barra'],
    'Club de playa': ['Playa', 'Alberca', 'Cabañas']
  });
  const CAMASTRO_TYPES = Object.freeze(['Silla sola', 'Sombrilla + mesa', 'Toldo']);
  const MENU_TYPES = Object.freeze(['Restaurantes', 'Bares', 'Antros', 'Club de playa']);
  const ACAPULCO_ZONES = Object.freeze(['Pie de la Cuesta', 'Tradicional', 'Dorada', 'Diamante']);
  function clampCount(v, max) {
    const n = Math.floor(Number(v) || 0);
    return Math.max(0, Math.min(max || 60, n));
  }
  function normalizeTableConfig(input, existing) {
    const d = input || {};
    const e = existing || {};
    const counts = {};
    for (const z of ['Terraza','Interior','Barra','VIP','Pista','Playa','Alberca','Cabañas']) {
      const raw = d.tableCounts && d.tableCounts[z] != null ? d.tableCounts[z]
        : (e.tableCounts ? e.tableCounts[z] : 0);
      if (clampCount(raw)) counts[z] = clampCount(raw);
    }
    return {
      tableBookingEnabled: d.tableBookingEnabled != null ? !!d.tableBookingEnabled : !!e.tableBookingEnabled,
      tableCounts: counts,
      tableCapacity: clampCount(d.tableCapacity != null ? d.tableCapacity : e.tableCapacity, 20) || 4
    };
  }
  function normalizeUnitConfig(input, existing) {
    const d = input || {};
    const e = existing || {};
    const counts = {};
    for (const t of CAMASTRO_TYPES) {
      const raw = d.unitCounts && d.unitCounts[t] != null ? d.unitCounts[t]
        : (e.unitCounts ? e.unitCounts[t] : 0);
      if (clampCount(raw)) counts[t] = clampCount(raw);
    }
    // Unidades explícitas marcadas por el proveedor (posición relativa
    // 0-100 sobre el plano de playa). Si no hay, se derivan de los conteos.
    const units = (Array.isArray(d.units) ? d.units : (Array.isArray(e.units) ? e.units : []))
      .filter(u => u && CAMASTRO_TYPES.includes(u.type))
      .slice(0, 120)
      .map((u, i) => ({
        id: String(u.id || ('U' + (i + 1))),
        type: u.type,
        x: Math.max(4, Math.min(96, Number(u.x) || 50)),
        y: Math.max(44, Math.min(94, Number(u.y) || 70)),
        cap: clampCount(u.cap, 12) || (u.type === 'Silla sola' ? 1 : u.type === 'Toldo' ? 6 : 2),
        lat: validBoardingCoords(u.lat, u.lng) ? Number(u.lat) : null,
        lng: validBoardingCoords(u.lat, u.lng) ? Number(u.lng) : null
      }));
    return { unitCounts: counts, units };
  }
  function tablePlanFor(card, occupiedIds) {
    const zones = TABLE_ZONES[card && card.type] || null;
    if (!zones) return { eligible: false, enabled: false, zones: [], tables: [] };
    const cfg = normalizeTableConfig(card || {});
    const occupied = new Set(occupiedIds || []);
    const tables = [];
    if (cfg.tableBookingEnabled) {
      let n = 0;
      zones.forEach((zone, zi) => {
        const count = cfg.tableCounts[zone] || 0;
        for (let i = 0; i < count; i++) {
          n++;
          const col = count === 1 ? 50 : 16 + (68 * i) / Math.max(1, count - 1);
          tables.push({ id: 'M' + n, zone, cap: cfg.tableCapacity,
            x: Math.round(col), y: 20 + zi * 32, occupied: occupied.has('M' + n) });
        }
      });
    }
    return { eligible: true, enabled: cfg.tableBookingEnabled && tables.length > 0,
      configured: cfg.tableBookingEnabled, zones, tables };
  }
  function camastroUnitsFor(card, occupiedIds) {
    if (!card || card.type !== 'Camastros') return { eligible: false, units: [] };
    const cfg = normalizeUnitConfig(card);
    const occupied = new Set(occupiedIds || []);
    let units = cfg.units.slice();
    if (!units.length) {
      const prefix = { 'Silla sola': 'S', 'Sombrilla + mesa': 'U', 'Toldo': 'T' };
      const rowY = { 'Silla sola': 56, 'Sombrilla + mesa': 74, 'Toldo': 88 };
      for (const type of CAMASTRO_TYPES) {
        const count = cfg.unitCounts[type] || 0;
        for (let i = 0; i < count; i++) {
          units.push({ id: prefix[type] + (i + 1), type,
            x: count === 1 ? 50 : Math.round(14 + (72 * i) / Math.max(1, count - 1)),
            y: rowY[type], cap: type === 'Silla sola' ? 1 : type === 'Toldo' ? 6 : 2,
            lat: null, lng: null });
        }
      }
    }
    return { eligible: true, types: CAMASTRO_TYPES.slice(),
      units: units.map(u => ({ ...u, occupied: occupied.has(u.id) })) };
  }
  function occupiedSpotIds(registry, serviceId, dateLabel) {
    const ids = [];
    for (const acc of registry || []) {
      for (const pass of acc.passes || []) {
        if (pass.serviceId !== serviceId) continue;
        if (pass.decisionStatus === 'rechazada' || /cancel|rechaz/i.test(String(pass.status || ''))) continue;
        const b = pass.booking || {};
        if (dateLabel && b.date && b.date !== dateLabel) continue;
        if (b.tableId) ids.push(b.tableId);
        if (b.unitId) ids.push(b.unitId);
      }
    }
    return ids;
  }
  function menuSectionsFor(card) {
    if (!card || !MENU_TYPES.includes(card.type)) return { eligible: false, sections: [] };
    const items = (card.menuItems || []).filter(x => x && x.available !== false && String(x.name || '').trim());
    const bySection = new Map();
    for (const item of items) {
      const sec = MENU_CATEGORIES.includes(item.category) ? item.category : 'Otros';
      if (!bySection.has(sec)) bySection.set(sec, []);
      // Precio del negocio, sin comisión: la comisión en platillos sigue
      // sin decidirse (Pedro), no se suma nada aquí.
      bySection.get(sec).push({ name: String(item.name).trim(),
        desc: String(item.desc || '').trim(),
        price: Number(item.price) > 0 ? Number(item.price) : null });
    }
    return { eligible: true, hasMenu: items.length > 0,
      sections: [...bySection.entries()].map(([title, list]) => ({ title, items: list })) };
  }
  function serviceLocationFor(card) {
    if (!card) return { eligible: false };
    const boat = card.categoryId === 'mar-tours';
    const eligible = boat || ['eventos', 'estancias-villa'].includes(card.categoryId)
      || card.type === 'Acceso por día' || card.type === 'Club de playa';
    if (!eligible) return { eligible: false };
    const point = boat ? completeBoardingPoints(card)[0] : null;
    const lat = point ? point.lat : (validBoardingCoords(card.lat, card.lng) ? Number(card.lat) : null);
    const lng = point ? point.lng : (validBoardingCoords(card.lat, card.lng) ? Number(card.lng) : null);
    return { eligible: true, hasPin: lat != null,
      kind: boat ? 'abordaje' : card.categoryId === 'eventos' ? 'venue'
        : card.categoryId === 'estancias-villa' ? 'alojamiento' : 'servicio',
      label: point ? point.label : (card.detail || card.zone || ''),
      zone: point ? point.zone : (card.zone || ''), lat, lng };
  }
  function nextExplorerCategory(currentId, dir) {
    const list = EXPLORER_CATEGORIES;
    const idx = Math.max(0, list.findIndex(c => c.id === currentId));
    return list[(idx + (dir < 0 ? -1 : 1) + list.length) % list.length];
  }
  function bookingFieldsFor(categoryId, type) {
    const people = categoryId === 'mesas-clubes' ? 'Comensales'
      : categoryId === 'eventos' ? 'Boletos'
      : categoryId === 'estancias-villa' ? 'Huéspedes' : 'Personas';
    const fields = ['fecha', categoryId === 'estancias-villa' ? 'llegada' : 'hora', 'personas'];
    if (categoryId === 'mesas-clubes') fields.push('alergias');
    if (categoryId === 'mar-tours') fields.push(['Yates','La Roqueta','Paseo en lancha'].includes(type) ? 'abordaje' : 'nivel');
    if (categoryId === 'playa-day-pass') fields.push(type === 'Camastros' ? 'unidad' : 'camastros');
    if (categoryId === 'eventos') fields.push('zona');
    if (categoryId === 'estancias-villa') fields.push('noches');
    if (MENU_TYPES.includes(type)) fields.push('carta');
    if (TABLE_ZONES[type]) fields.push('mesas');
    return { peopleLabel: people, fields };
  }
  function normalizeBooking(card, input, registry) {
    const b = input || {};
    const booking = {
      date: String(b.date || '').trim(), time: String(b.time || '').trim(),
      people: clampCount(b.people, 60) || 0,
      allergies: Array.isArray(b.allergies) ? b.allergies.map(String).slice(0, 8) : [],
      level: String(b.level || '').trim(), zone: String(b.zone || '').trim(),
      camastros: clampCount(b.camastros, 30), nights: clampCount(b.nights, 90),
      tableId: String(b.tableId || '').trim(), tableZone: '',
      unitId: String(b.unitId || '').trim(), unitType: ''
    };
    if (booking.tableId) {
      const plan = tablePlanFor(card, occupiedSpotIds(registry, card.id, booking.date));
      const table = plan.tables.find(t => t.id === booking.tableId);
      if (!plan.enabled || !table) return { ok: false, error: 'Esa mesa no está disponible para reservar' };
      if (table.occupied) return { ok: false, error: 'Esa mesa ya está ocupada en esa fecha' };
      booking.tableZone = table.zone;
    }
    if (booking.unitId) {
      const plan = camastroUnitsFor(card, occupiedSpotIds(registry, card.id, booking.date));
      const unit = plan.units.find(u => u.id === booking.unitId);
      if (!unit) return { ok: false, error: 'Esa unidad no está marcada por el proveedor' };
      if (unit.occupied) return { ok: false, error: 'Esa unidad ya está ocupada en esa fecha' };
      booking.unitType = unit.type;
    }
    const parts = [booking.date, booking.time,
      booking.people ? booking.people + ' persona(s)' : '',
      booking.allergies.length ? 'Alergias: ' + booking.allergies.join(', ') : '',
      booking.level, booking.zone ? 'Zona ' + booking.zone : '',
      booking.camastros ? booking.camastros + ' camastro(s)' : '',
      booking.nights ? booking.nights + ' noche(s)' : '',
      booking.tableId ? 'Mesa ' + booking.tableId + (booking.tableZone ? ' · ' + booking.tableZone : '') : '',
      booking.unitId ? booking.unitId + ' · ' + booking.unitType : ''].filter(Boolean);
    booking.summary = parts.join(' · ');
    return { ok: true, booking };
  }

  function createPass(registry, explorerId, card, opts) {
    const o = opts || {};
    const explorer = (registry || []).find(a => a.id === explorerId);
    if (!explorer) return { ok: false, error: 'Crea tu cuenta para reservar' };
    if (!card || card.status !== VERIFICATION_STATUS.ACTIVE) {
      return { ok: false, error: 'Este servicio no está activo' };
    }
    const paymentMethod = o.paymentMethod || 'tarjeta';
    if (!PAYMENT_METHODS.includes(paymentMethod)) return { ok: false, error: 'Elige efectivo o tarjeta' };
    const boardingPoint = selectBoardingPoint(card, o.boardingPointId || o.boardingPoint || '');
    if ((o.boardingPointId || o.boardingPoint) && !boardingPoint) {
      return { ok: false, error: 'Elige un punto de abordaje válido' };
    }
    if (card.categoryId === 'mar-tours' && completeBoardingPoints(card).length > 1 && !boardingPoint) {
      return { ok: false, error: 'Elige tu punto de abordaje' };
    }
    const bookingRes = normalizeBooking(card, o.booking || {}, registry);
    if (!bookingRes.ok) return { ok: false, error: bookingRes.error };
    ensureAccountShape(explorer);
    let folio = o.folio || makeFolio(o.random);
    const taken = new Set((registry || []).flatMap(a => (a.passes || []).map(p => p.folio)));
    while (taken.has(folio)) folio = makeFolio(o.random);
    const pass = {
      id: 'pass-' + Math.random().toString(36).slice(2, 10),
      folio,
      serviceId: card.id,
      ownerId: card.ownerId,
      explorerId,
      name: card.name,
      type: card.type,
      categoryId: card.categoryId,
      categoryTitle: card.categoryTitle || '',
      price: card.finalPrice != null ? Number(card.finalPrice)
        : (card.price == null ? null : Number(card.price)),
      reportPrice: card.reportPrice != null ? Number(card.reportPrice)
        : (card.price == null ? null : Number(card.price)),
      commissionPct: card.commissionPct != null ? Number(card.commissionPct) : 0,
      commissionAmount: card.commissionAmount != null ? Number(card.commissionAmount) : 0,
      finalPrice: card.finalPrice != null ? Number(card.finalPrice)
        : (card.price == null ? null : Number(card.price)),
      paymentMethod,
      unit: card.unit || '',
      schedule: card.schedule || scheduleText(card),
      boardingPointId: boardingPoint ? boardingPoint.id : '',
      boardingPointLabel: boardingPoint ? boardingPoint.label : '',
      boardingPointZone: boardingPoint ? boardingPoint.zone : '',
      boardingPointLat: boardingPoint ? boardingPoint.lat : null,
      boardingPointLng: boardingPoint ? boardingPoint.lng : null,
      boardingPoint: boardingPoint ? { ...boardingPoint } : null,
      status: 'Activo',
      // Todo pase nace pendiente; solo el viaje HYPE TAXI ya aceptado por
      // el conductor pasa decisionStatus 'aceptada' explícito (app.js) y
      // las reglas lo validan contra el viaje real.
      decisionStatus: o.decisionStatus || 'pendiente',
      decisionAt: '', decisionReason: '',
      tripId: o.tripId || card.tripId || '',
      booking: bookingRes.booking,
      bookingSummary: bookingRes.booking.summary,
      createdAt: o.now || new Date().toISOString(),
      usedAt: ''
    };
    explorer.passes.push(pass);
    return { ok: true, pass };
  }

  function issuedPasses(registry, ownerId) {
    return (registry || [])
      .flatMap(a => (a.passes || []).map(p => ({ ...p, explorerName: a.name })))
      .filter(p => p.ownerId === ownerId);
  }

  // Checkout mesa+taxi: un pase QR separado por servicio en el wallet.
  function createCheckoutPasses(registry, explorerId, items, opts) {
    const o = opts || {};
    const passes = [];
    for (const item of items || []) {
      const bd = priceBreakdown(item.reportPrice, item, o.now);
      const res = createPass(registry, explorerId, {
        id: item.serviceId || ('checkout:' + item.categoryId),
        ownerId: item.ownerId || 'hype-checkout',
        name: item.name, type: item.type, categoryId: item.categoryId,
        categoryTitle: item.categoryTitle || '', unit: item.unit || '',
        schedule: item.schedule || '', status: VERIFICATION_STATUS.ACTIVE,
        price: bd.finalPrice, reportPrice: bd.reportPrice,
        commissionPct: bd.commissionPct, commissionAmount: bd.commissionAmount,
        finalPrice: bd.finalPrice
      }, { paymentMethod: o.paymentMethod, now: o.now, random: o.random, decisionStatus: 'pendiente' });
      if (!res.ok) return { ok: false, error: res.error, passes };
      passes.push(res.pass);
    }
    return { ok: true, passes };
  }

  function sameLocalDay(iso, now) {
    const d = new Date(iso); const n = now ? new Date(now) : new Date();
    return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
  }
  function groupPassesByDay(passes, now) {
    const groups = new Map();
    for (const pass of (passes || []).slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))) {
      const d = new Date(pass.createdAt);
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (!groups.has(key)) {
        groups.set(key, { key, label: sameLocalDay(pass.createdAt, now) ? 'Hoy' : key, passes: [] });
      }
      groups.get(key).passes.push(pass);
    }
    return [...groups.values()];
  }
  // Analítica real del colaborador desde pases emitidos (sin cifras fijas).
  function collaboratorAnalytics(registry, ownerId, now) {
    const passes = issuedPasses(registry, ownerId);
    const byMethod = { efectivo: { count: 0, report: 0, final: 0 }, tarjeta: { count: 0, report: 0, final: 0 } };
    const byServiceMap = new Map();
    let totalReport = 0, totalCommission = 0, totalFinal = 0, todayCount = 0, pendingCount = 0;
    for (const pass of passes) {
      if (pass.decisionStatus === 'rechazada' || /cancel|rechaz/i.test(String(pass.status || ''))) continue;
      if (sameLocalDay(pass.createdAt, now)) todayCount++;
      if (pass.decisionStatus === 'pendiente') { pendingCount++; continue; }
      const report = Number(pass.reportPrice != null ? pass.reportPrice : pass.price) || 0;
      const commission = Number(pass.commissionAmount) || 0;
      const final = Number(pass.finalPrice != null ? pass.finalPrice : pass.price) || 0;
      totalReport += report; totalCommission += commission; totalFinal += final;
      const method = PAYMENT_METHODS.includes(pass.paymentMethod) ? pass.paymentMethod : 'tarjeta';
      byMethod[method].count++; byMethod[method].report += report; byMethod[method].final += final;
      const key = pass.name + '|' + pass.type;
      if (!byServiceMap.has(key)) byServiceMap.set(key, { name: pass.name, type: pass.type, count: 0, report: 0 });
      const entry = byServiceMap.get(key); entry.count++; entry.report += report;
    }
    const round2 = (n) => Math.round(n * 100) / 100;
    return {
      passes, todayCount, pendingCount,
      totalReport: round2(totalReport), totalCommission: round2(totalCommission),
      totalFinal: round2(totalFinal), net: round2(totalReport),
      byMethod, byService: [...byServiceMap.values()].sort((a, b) => b.count - a.count || b.report - a.report),
      byDay: groupPassesByDay(passes, now)
    };
  }

  // Escaneo del colaborador: verifica folio (QR o manual). Usado no reingresa.
  function verifyPass(registry, folio, opts) {
    const o = opts || {};
    const code = String(folio || '').trim().toUpperCase().replace(/^HYPE-WALLET\|/, '').split('|')[0];
    for (const account of registry || []) {
      if (!isPlainObject(account)) continue;
      ensureAccountShape(account);
      const pass = account.passes.find(p => p.folio === code);
      if (!pass) continue;
      if (pass.decisionStatus === 'pendiente') return { ok: false, reason: 'pending', pass };
      if (pass.decisionStatus === 'rechazada' || /cancel|rechaz/i.test(String(pass.status || ''))) {
        return { ok: false, reason: 'cancelled', pass };
      }
      if (pass.status === 'Usado') return { ok: false, reason: 'used', pass };
      pass.status = 'Usado';
      pass.usedAt = o.now || new Date().toISOString();
      return { ok: true, reason: 'verified', pass };
    }
    return { ok: false, reason: 'invalid', pass: null };
  }

  // Regla invitado/liberado del mapa (flujo Mapa → Registro → Liberado → Cuenta).
  function homeAccessRules(hasSession) {
    return hasSession
      ? { showBottomNav: true, showPeopleDate: true, showDestinationCard: true, showGps: true, showAura: true }
      : { showBottomNav: false, showPeopleDate: false, showDestinationCard: false, showGps: true, showAura: true };
  }


  // ===== Menú del restaurante: platillos separados del registro del local =====
  const MENU_CATEGORIES = ['Entradas','Platos fuertes','Mariscos','Postres','Bebidas','Coctelería','Cervezas','Botellas','Paquetes VIP','Cover','Day pass','Otros'];
  function normalizeMenuItem(input, existing) {
    const d = input || {};
    return {
      id: (existing && existing.id) || d.id || ('dish-' + Math.random().toString(36).slice(2, 10)),
      name: String(d.name || '').trim(),
      desc: String(d.desc || '').trim(),
      price: Number(d.price) || 0,
      category: MENU_CATEGORIES.includes(d.category) ? d.category : 'Otros',
      photo: typeof d.photo === 'string' ? d.photo : ((existing && existing.photo) || ''),
      available: d.available !== false
    };
  }
  function validateMenuItem(input) {
    const errors = [];
    if (String((input||{}).name || '').trim().length < 2) errors.push('Escribe el nombre del platillo');
    if (!(Number((input||{}).price) > 0)) errors.push('Escribe un precio válido en MXN');
    return errors;
  }
  function addMenuItem(account, input) {
    ensureAccountShape(account);
    const errors = validateMenuItem(input);
    if (errors.length) return { ok: false, errors };
    const item = normalizeMenuItem(input, null);
    account.menuItems.push(item);
    return { ok: true, item };
  }
  function updateMenuItem(account, itemId, input) {
    ensureAccountShape(account);
    const idx = account.menuItems.findIndex(x => x.id === itemId);
    if (idx < 0) return { ok: false, errors: ['Platillo no encontrado'] };
    const errors = validateMenuItem(input);
    if (errors.length) return { ok: false, errors };
    account.menuItems[idx] = normalizeMenuItem(input, account.menuItems[idx]);
    return { ok: true, item: account.menuItems[idx] };
  }
  function removeMenuItem(account, itemId) {
    ensureAccountShape(account);
    const before = account.menuItems.length;
    account.menuItems = account.menuItems.filter(x => x.id !== itemId);
    return { ok: account.menuItems.length < before };
  }

  // ===== Lectura automática de menú por foto (OCR en el navegador) =====
  // Parser puro del texto OCR: nunca inventa nombre ni precio; lo dudoso
  // queda marcado needsConfirm para revisión editable antes de guardar.
  const MENU_SECTION_MAP = [
    [/entrada|aperitivo|botana|snack/i, 'Entradas'],
    [/marisco|ceviche|pescado|camaron/i, 'Mariscos'],
    [/postre|sundae|helado|dulce/i, 'Postres'],
    [/bebida|frappe|coffee|cafe|malteada|frozen|jugo|refresco|licuado/i, 'Bebidas'],
    [/plato fuerte|hamburguesa|hot ?dog|combo|taco|pizza|pasta|pollo|carne/i, 'Platos fuertes']
  ];
  function normalizeDishName(name) {
    return String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function menuSectionCategory(line) {
    const clean = line.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]/g, ' ').replace(/\s+/g, ' ').trim();
    if (clean.length < 3) return null;
    const letters = clean.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
    const upper = letters === letters.toUpperCase();
    const hit = MENU_SECTION_MAP.find(([re]) => re.test(clean));
    if (hit && (upper || clean.split(' ').length <= 2)) return hit[1];
    if (upper && clean.split(' ').length <= 4) return 'Otros';
    return null;
  }
  function parseMenuOcrText(text) {
    const items = [];
    let category = 'Otros';
    for (const rawLine of String(text || '').split(/\r?\n/)) {
      let line = rawLine.replace(/^[\s•·\-*]+/, '').replace(/\s+/g, ' ').trim();
      if (!line || line.length < 3) continue;
      if (/^(menu|menú|precios?|mxn|iva incluido|tel|www\.|@)/i.test(line)) continue;
      if ((line.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g) || []).length < 2) continue;
      // Precio al final: $189, 189.00, 189, S189 (OCR confunde $ con S)
      const priceMatch = line.match(/(?:\$|S)?\s*(\d{1,4}(?:[.,]\d{2})?)\s*(?:mxn|pesos)?\s*$/i);
      let price = 0; let name = line;
      if (priceMatch && /[\$S]|\.\d{2}|,\d{2}/.test(priceMatch[0]) || (priceMatch && Number(priceMatch[1]) >= 20)) {
        price = Number(priceMatch[1].replace(',', '.'));
        name = line.slice(0, priceMatch.index).replace(/[\s.·\-–—:]+$/, '').trim();
      }
      if (!(price > 0)) {
        const section = menuSectionCategory(line);
        if (section) { category = section; continue; }
        // Sin precio: posible platillo por confirmar solo si parece nombre corto,
        // no descripción larga ni frase.
        const words = name.split(' ');
        if (words.length >= 1 && words.length <= 6 && name.length >= 3 && !/[.!?]$/.test(name)) {
          items.push({ name, price: 0, category, needsConfirm: true, raw: rawLine.trim() });
        }
        continue;
      }
      if (name.length < 2) continue;
      items.push({ name, price, category, needsConfirm: false, raw: rawLine.trim() });
    }
    return items;
  }
  // Guarda platillos leídos sin duplicar: dedupe por nombre normalizado
  // contra los existentes y dentro del mismo lote.
  function importMenuItems(account, items) {
    ensureAccountShape(account);
    const seen = new Set(account.menuItems.map(m => normalizeDishName(m.name)));
    let added = 0, skippedDuplicates = 0, skippedInvalid = 0;
    for (const input of items || []) {
      const key = normalizeDishName(input && input.name);
      if (!key || !(Number(input.price) > 0)) { skippedInvalid++; continue; }
      if (seen.has(key)) { skippedDuplicates++; continue; }
      const res = addMenuItem(account, input);
      if (res.ok) { seen.add(key); added++; } else skippedInvalid++;
    }
    return { added, skippedDuplicates, skippedInvalid };
  }

  // Platillos visibles al explorador solo con línea Mesas y Clubes ACTIVE.
  function publicMenuItems(account) {
    if (!account) return [];
    const lines = account.lines || {};
    const active = ['mesas-clubes', 'playa-day-pass'].some(id => lines[id] && lines[id].status === VERIFICATION_STATUS.ACTIVE);
    if (!active) return [];
    return (Array.isArray(account.menuItems) ? account.menuItems : []).filter(x => x && typeof x === 'object' && x.available !== false);
  }


  // ===== Admin One By Pro: analítica, alertas y corte desde datos reales =====
  const ADMIN_ZONES = Object.freeze(['Pie de la Cuesta', 'Tradicional', 'Dorada', 'Diamante']);
  const ADMIN_STATUS_LABELS = Object.freeze({
    DRAFT: 'BORRADOR', PENDING_REVIEW: 'EN REVISIÓN', ACTIVE: 'ACTIVO', SUSPENDED: 'PAUSADO'
  });
  function adminStatusLabel(status) { return ADMIN_STATUS_LABELS[status] || String(status || '—'); }
  function adminZoneFor(input) {
    const data = typeof input === 'string' ? { zone: input } : (input || {});
    const text = normalize([data.zone, data.detail, data.dock, data.venue, data.name].filter(Boolean).join(' '));
    if (/todo acapulco|toda la ciudad|todo el puerto/.test(text)) return 'Todo Acapulco';
    if (/pie de la cuesta|barra de coyuca|coyuca/.test(text)) return 'Pie de la Cuesta';
    if (/diamante|puerto marques|revolcadero|bonfil|tres vidas|la isla|playa diamante/.test(text)) return 'Diamante';
    if (/dorada|costera|condesa|icacos|hornitos|hornos|progreso|club de golf/.test(text)) return 'Dorada';
    if (/tradicional|caleta|caletilla|roqueta|zocalo|malecon|centro|quebrada|sinfonia|playa manzanillo|pichilingue/.test(text)) return 'Tradicional';
    const lat = Number(data.lat), lng = Number(data.lng);
    if (Number.isFinite(lng) && lng) {
      if (lng <= -99.935) return 'Pie de la Cuesta';
      if (lng <= -99.875) return 'Tradicional';
      if (lng <= -99.825) return 'Dorada';
      return 'Diamante';
    }
    return 'Sin zona registrada';
  }
  function adminLineName(account, line) {
    const a = (line && line.answers) || {};
    return a.serviceName || a.businessName || a.brand || account.name || 'Sin nombre';
  }
  function adminEntries(registry) {
    const entries = [];
    for (const account of registry || []) {
      if (!isPlainObject(account)) continue;
      ensureAccountShape(account);
      for (const line of Object.values(account.lines)) {
        if (line.status === VERIFICATION_STATUS.DRAFT && !line.declineReason) continue;
        const a = line.answers || {};
        const cat = SERVICE_CATEGORIES.find(c => c.id === line.categoryId);
        entries.push({
          key: 'line:' + account.id + ':' + line.categoryId, kind: 'line',
          accountId: account.id, categoryId: line.categoryId,
          categoryTitle: cat ? cat.title : line.categoryId,
          name: adminLineName(account, line), status: line.status,
          boardingPoints: line.categoryId === 'mar-tours' ? migrateBoardingPoints(a) : [],
          zone: adminZoneFor({ zone: a.zone, detail: [a.dock || a.venue, ...migrateBoardingPoints(a).map(p => p.label + ' ' + p.zone)].join(' '), lat: a.pinLat, lng: a.pinLng, name: adminLineName(account, line) }),
          lat: Number(a.pinLat) || null, lng: Number(a.pinLng) || null,
          account, line, service: null
        });
      }
      for (const svc of account.services) {
        if (svc.status === VERIFICATION_STATUS.DRAFT) continue;
        const cat = SERVICE_CATEGORIES.find(c => c.id === svc.categoryId);
        entries.push({
          key: 'svc:' + account.id + ':' + svc.id, kind: 'service',
          accountId: account.id, categoryId: svc.categoryId,
          categoryTitle: cat ? cat.title : svc.categoryId,
          name: svc.name || account.name || 'Sin nombre', status: svc.status,
          boardingPoints: svc.categoryId === 'mar-tours' ? migrateBoardingPoints(svc) : [],
          zone: adminZoneFor({ zone: svc.zone, detail: [svc.detail, ...migrateBoardingPoints(svc).map(p => p.label + ' ' + p.zone)].join(' '), lat: svc.lat, lng: svc.lng, name: svc.name }),
          lat: Number(svc.lat) || null, lng: Number(svc.lng) || null,
          account, line: account.lines[svc.categoryId] || null, service: svc
        });
      }
    }
    return entries;
  }
  function adminCollaborators(registry) {
    return (registry || []).filter(isPlainObject).map(account => {
      ensureAccountShape(account);
      const entries = adminEntries([account]);
      const businesses = [...new Set(entries.map(e => e.name).filter(Boolean))];
      const categories = [...new Set(entries.map(e => e.categoryTitle))];
      const categoryIds = [...new Set(entries.map(e => e.categoryId))];
      const zones = [...new Set(entries.map(e => e.zone))];
      return { account, entries, businesses, categories, categoryIds, zones,
        // Solo con expediente revisable: una cuenta con únicamente
        // líneas/servicios en BORRADOR no tiene entries y rompía el
        // ranking/tabla admin (entries[0].key, video Pedro 2027-01-01).
        // Su borrador no se pierde: sigue en su cuenta y entra al
        // panel cuando envíe a revisión.
        isCollaborator: entries.length > 0 };
    }).filter(row => row.isCollaborator);
  }
  function adminPeriodStart(period, now) {
    const n = now ? new Date(now) : new Date();
    if (period === 'hoy') return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
    if (period === 'semana') return new Date(n.getFullYear(), n.getMonth(), n.getDate() - 6).getTime();
    if (period === 'mes') return new Date(n.getFullYear(), n.getMonth(), 1).getTime();
    return -Infinity;
  }
  function adminMatchesQuery(row, query) {
    const q = normalize(query);
    if (!q) return true;
    const acc = row.account;
    const hay = normalize([acc.name, acc.email, acc.whatsapp, acc.profile && acc.profile.phone,
      row.businesses.join(' '), row.categories.join(' '), row.zones.join(' ')].filter(Boolean).join(' '));
    return q.split(/\s+/).every(term => hay.includes(term));
  }
  function adminRowMatches(row, filters) {
    const f = filters || {};
    if (!adminMatchesQuery(row, f.query)) return false;
    const categoryId = f.categoryId || f.category;
    if (categoryId && categoryId !== 'todas' && !row.categoryIds.includes(categoryId)) return false;
    if (f.zone && f.zone !== 'todas' && !row.zones.includes(f.zone) && !row.zones.includes('Todo Acapulco')) return false;
    return true;
  }
  function adminPassZone(registry, pass) {
    const owner = (registry || []).find(a => a.id === pass.ownerId);
    if (!owner) return 'Sin zona registrada';
    ensureAccountShape(owner);
    const svc = owner.services.find(s => s.id === pass.serviceId)
      || owner.services.find(s => s.categoryId === pass.categoryId);
    if (svc) return adminZoneFor({ zone: svc.zone, detail: svc.detail, lat: svc.lat, lng: svc.lng, name: svc.name });
    const line = owner.lines[pass.categoryId];
    const a = (line && line.answers) || {};
    return adminZoneFor({ zone: a.zone, detail: a.dock || a.venue, lat: a.pinLat, lng: a.pinLng, name: pass.name });
  }
  function adminFilteredPasses(registry, filters, now) {
    const f = filters || {};
    const rows = adminCollaborators(registry).filter(row => adminRowMatches(row, f));
    const ownerIds = new Set(rows.map(row => row.account.id));
    const start = adminPeriodStart(f.period || 'mes', now);
    const passes = [];
    for (const explorer of (registry || []).filter(isPlainObject)) {
      for (const pass of (Array.isArray(explorer.passes) ? explorer.passes : []).filter(isPlainObject)) {
        if (!ownerIds.has(pass.ownerId)) continue;
        const at = new Date(pass.createdAt).getTime();
        if (!Number.isFinite(at) || at < start) continue;
        const categoryId = f.categoryId || f.category;
        if (categoryId && categoryId !== 'todas' && pass.categoryId !== categoryId) continue;
        const zone = adminPassZone(registry, pass);
        if (f.zone && f.zone !== 'todas' && zone !== f.zone && zone !== 'Todo Acapulco') continue;
        passes.push({ ...pass, explorerName: explorer.name, zone });
      }
    }
    return { rows, passes };
  }
  function adminPassAmounts(pass) {
    const report = Number(pass.reportPrice != null ? pass.reportPrice : pass.price) || 0;
    const commission = Number(pass.commissionAmount) || 0;
    const final = Number(pass.finalPrice != null ? pass.finalPrice : pass.price) || 0;
    return { report, commission, final };
  }
  function adminAnalytics(registry, filters, now) {
    const f = filters || {};
    const filtered = adminFilteredPasses(registry, f, now);
    const passes = filtered.passes;
    const categoryId = f.categoryId || f.category;
    const queryTerms = normalize(f.query).split(/\s+/).filter(Boolean);
    const rows = filtered.rows.map(row => {
      const accountHay = normalize([row.account.name, row.account.email, row.account.whatsapp,
        row.account.profile && row.account.profile.phone].filter(Boolean).join(' '));
      const accountMatches = queryTerms.length && queryTerms.every(term => accountHay.includes(term));
      const entries = row.entries.filter(entry => {
        if (categoryId && categoryId !== 'todas' && entry.categoryId !== categoryId) return false;
        if (f.zone && f.zone !== 'todas' && entry.zone !== f.zone && entry.zone !== 'Todo Acapulco') return false;
        if (!queryTerms.length || accountMatches) return true;
        const hay = normalize([entry.name, entry.categoryTitle, entry.zone, row.account.name, row.account.email].join(' '));
        return queryTerms.every(term => hay.includes(term));
      });
      return { ...row, entries: entries.length ? entries : row.entries };
    });
    const round2 = (n) => Math.round(n * 100) / 100;
    const totals = { sales: 0, reservations: 0, income: 0, commission: 0,
      cash: 0, card: 0, cashCount: 0, cardCount: 0, used: 0, cancellations: 0,
      pendingCount: 0, averageTicket: 0 };
    const byOwner = new Map(rows.map(row => [row.account.id, {
      account: row.account, businesses: row.businesses, categories: row.categories,
      categoryIds: row.categoryIds, zones: row.zones, entries: row.entries,
      services: row.account.services.filter(s => s.status !== VERIFICATION_STATUS.DRAFT).length,
      lines: Object.values(row.account.lines).filter(l => l.status !== VERIFICATION_STATUS.DRAFT || l.declineReason).length,
      pending: row.entries.filter(e => e.status === VERIFICATION_STATUS.PENDING_REVIEW).length,
      reservations: 0, sales: 0, income: 0, commission: 0, cash: 0, card: 0, cancellations: 0,
      pendingPasses: 0
    }]));
    for (const pass of passes) {
      const row = byOwner.get(pass.ownerId);
      // Pendiente de aceptación no es venta todavía (misma regla que
      // collaboratorAnalytics): se cuenta aparte y entra al aceptarse.
      if (pass.decisionStatus === 'pendiente') {
        totals.pendingCount++;
        if (row) row.pendingPasses++;
        continue;
      }
      if (pass.decisionStatus === 'rechazada' || /cancel/i.test(String(pass.status || ''))) {
        totals.cancellations++;
        if (row) row.cancellations++;
        continue;
      }
      const amounts = adminPassAmounts(pass);
      totals.reservations++;
      totals.sales += amounts.final; totals.income += amounts.report; totals.commission += amounts.commission;
      if (pass.paymentMethod === 'efectivo') { totals.cash += amounts.final; totals.cashCount++; }
      else { totals.card += amounts.final; totals.cardCount++; }
      if (pass.status === 'Usado') totals.used++;
      if (row) {
        row.reservations++; row.sales += amounts.final; row.income += amounts.report; row.commission += amounts.commission;
        if (pass.paymentMethod === 'efectivo') row.cash += amounts.final; else row.card += amounts.final;
      }
    }
    for (const key of ['sales','income','commission','cash','card']) totals[key] = round2(totals[key]);
    totals.averageTicket = totals.reservations ? round2(totals.sales / totals.reservations) : 0;
    totals.collaboratorIncome = totals.income;
    totals.ticketAverage = totals.averageTicket;
    const collaboratorRows = [...byOwner.values()].map(row => ({
      ...row, name: row.account.name, email: row.account.email,
      phone: row.account.whatsapp || (row.account.profile && row.account.profile.phone) || '',
      sales: round2(row.sales), income: round2(row.income), collaboratorIncome: round2(row.income),
      commission: round2(row.commission), cash: round2(row.cash), card: round2(row.card)
    })).sort((a, b) => b.sales - a.sales || b.reservations - a.reservations || String(a.account.name).localeCompare(String(b.account.name)));
    const n = now ? new Date(now) : new Date();
    let buckets = [];
    if ((f.period || 'mes') === 'hoy') {
      buckets = [{ label: 'Hoy', start: adminPeriodStart('hoy', n), end: Infinity, sales: 0, reservations: 0, commission: 0 }];
    } else if (f.period === 'semana') {
      for (let i = 6; i >= 0; i--) {
        const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() - i);
        buckets.push({ label: d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', ''),
          start: d.getTime(), end: d.getTime() + 86400000, sales: 0, reservations: 0, commission: 0 });
      }
    } else if (f.period === 'todo') {
      for (let i = 5; i >= 0; i--) {
        const d = new Date(n.getFullYear(), n.getMonth() - i, 1);
        const next = new Date(d.getFullYear(), d.getMonth() + 1, 1);
        buckets.push({ label: d.toLocaleDateString('es-MX', { month: 'short' }).replace('.', ''),
          start: d.getTime(), end: next.getTime(), sales: 0, reservations: 0, commission: 0 });
      }
    } else {
      const ranges = [[1,7],[8,14],[15,21],[22,31]];
      buckets = ranges.map(([from, to]) => ({
        label: from + '–' + to,
        start: new Date(n.getFullYear(), n.getMonth(), from).getTime(),
        end: new Date(n.getFullYear(), n.getMonth(), to + 1).getTime(),
        sales: 0, reservations: 0, commission: 0
      }));
    }
    for (const pass of passes) {
      if (pass.decisionStatus === 'pendiente' || pass.decisionStatus === 'rechazada'
          || /cancel/i.test(String(pass.status || ''))) continue;
      const at = new Date(pass.createdAt).getTime();
      const bucket = buckets.find(b => at >= b.start && at < b.end);
      if (!bucket) continue;
      const amounts = adminPassAmounts(pass);
      bucket.sales = round2(bucket.sales + amounts.final);
      bucket.commission = round2(bucket.commission + amounts.commission);
      bucket.reservations++;
    }
    return { totals, rows: collaboratorRows, collaborators: collaboratorRows, ranking: collaboratorRows, entries: collaboratorRows.flatMap(row => row.entries), passes, series: buckets };
  }

  // Videos Pedro 2027-01-01: notificaciones sin duplicados, agrupadas
  // por colaborador y en lenguaje claro (qué falta + qué hacer).
  function adminAlertPlain(alert) {
    const t = String((alert && alert.title) || '').toLowerCase();
    if (/fuera del trato/.test(t)) return 'Línea activa de colaborador fuera del trato · Pausarla desde Expediente';
    if (/decisión pendiente|decision pendiente/.test(t)) return 'Línea en revisión esperando tu decisión · Revisar expediente';
    if (/fotos 0\/12|fotos faltantes|sin fotos/.test(t)) return 'Faltan fotos del lugar · Pedir corrección';
    if (/evidencia no visible/.test(t)) return 'Evidencia registrada sin vista previa en la nube · Pedirla de nuevo';
    if (/evidencia faltante/.test(t)) return 'Falta evidencia para verificar · Pedir corrección';
    if (/horario por confirmar/.test(t)) return 'Horario sin confirmar (apertura igual a cierre) · Pedir corrección';
    if (/precio/.test(t)) return 'Sin precio válido a reportar · Pedir precio';
    if (/abordaje/.test(t)) return 'Puntos de abordaje incompletos · Pedir corrección';
    return 'Revisar expediente';
  }
  function dedupeAdminAlerts(alerts) {
    const byKey = new Map();
    for (const a of alerts || []) {
      if (!a || typeof a !== 'object') continue;
      const title = String(a.title || '').trim().toLowerCase();
      const key = (a.accountId || '') + '|' + title;
      const plain = a.plain || adminAlertPlain(a);
      if (!byKey.has(key)) {
        byKey.set(key, { ...a, plain, accountName: a.accountName || String(a.title || '').split(' · ')[0] });
      } else {
        const prev = byKey.get(key);
        if (a.detail && prev.detail && !prev.detail.includes(a.detail)) prev.detail = prev.detail + ' ' + a.detail;
      }
    }
    return [...byKey.values()];
  }
  function adminAlertGroups(alerts) {
    const groups = new Map();
    for (const a of dedupeAdminAlerts(alerts)) {
      const id = a.accountId || a.accountName || 'sin-cuenta';
      if (!groups.has(id)) groups.set(id, { accountId: a.accountId || '', accountName: a.accountName || 'Colaborador', alerts: [] });
      groups.get(id).alerts.push(a);
    }
    return [...groups.values()].map(g => {
      const sorted = g.alerts.slice().sort((x, y) => (y.urgencyScore || 0) - (x.urgencyScore || 0));
      const top = sorted[0] || {};
      return { ...g, alerts: sorted,
        urgencyScore: top.urgencyScore || 0,
        summary: sorted.length + (sorted.length === 1 ? ' pendiente: ' : ' pendientes: ')
          + sorted.map(a => a.plain.split(' · ')[0].toLowerCase()).join('; ') };
    }).sort((a, b) => b.urgencyScore - a.urgencyScore || String(a.accountName).localeCompare(String(b.accountName)));
  }
  function adminAlerts(registry, filters) {
    const f = filters || {};
    const alerts = [];
    for (const row of adminCollaborators(registry)) {
      if (!adminRowMatches(row, f)) continue;
      const acc = row.account;
      for (const entry of row.entries) {
        const categoryId = f.categoryId || f.category;
        if (categoryId && categoryId !== 'todas' && entry.categoryId !== categoryId) continue;
        if (f.zone && f.zone !== 'todas' && entry.zone !== f.zone && entry.zone !== 'Todo Acapulco') continue;
        if (entry.status === VERIFICATION_STATUS.PENDING_REVIEW) {
          alerts.push({ id: 'decision:' + entry.key, kind: 'decision', entryKey: entry.key,
            accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
            title: acc.name + ' · decisión pendiente',
            detail: entry.name + ' · ' + entry.categoryTitle + ' está EN REVISIÓN.' });
        }
        if (entry.kind === 'line') {
          const req = CATEGORY_REQUIREMENTS[entry.categoryId];
          const missing = (req ? req.evidence : []).filter(([field]) => !String(entry.line.evidence[field] || '').trim());
          if (missing.length && entry.status !== VERIFICATION_STATUS.DRAFT) {
            alerts.push({ id: 'evidence:' + entry.key, kind: 'datos', entryKey: entry.key,
              accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
              title: entry.name + ' · evidencia faltante',
              detail: 'Falta: ' + missing.map(([, label]) => label).join(', ') + '.' });
          }
          const mediaCount = (acc.media[entry.categoryId] || []).length;
          if (mediaCount === 0 && entry.status !== VERIFICATION_STATUS.DRAFT) {
            alerts.push({ id: 'photos:' + entry.key, kind: 'datos', entryKey: entry.key,
              accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
              title: entry.name + ' · fotos 0/12',
              detail: 'Todavía no hay fotos en la galería de ' + entry.categoryTitle + '.' });
          }
          const la = entry.line.answers || {};
          if (scheduleAmbiguous(la.scheduleFrom, la.scheduleTo, la.schedule24Confirmed) || /por confirmar/i.test(lineScheduleText(la))) {
            alerts.push({ id: 'schedule:' + entry.key, kind: 'datos', entryKey: entry.key,
              accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
              title: entry.name + ' · horario por confirmar',
              detail: 'Apertura igual a cierre sin confirmar: puede ser 24 horas o un error de captura.' });
          }
        } else if (entry.service && scheduleAmbiguous(entry.service.from, entry.service.to, entry.service.open24)) {
          alerts.push({ id: 'schedule:' + entry.key, kind: 'datos', entryKey: entry.key,
            accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
            title: entry.name + ' · horario por confirmar',
            detail: 'Apertura igual a cierre sin confirmar: puede ser 24 horas o un error de captura.' });
        }
      }
    }
    // Anomalías que también deben entrar a Pendientes ordenados.
    for (const row of adminCollaborators(registry)) {
      if (!adminRowMatches(row, f)) continue;
      const acc = row.account;
      for (const entry of row.entries) {
        const categoryId = f.categoryId || f.category;
        if (categoryId && categoryId !== 'todas' && entry.categoryId !== categoryId) continue;
        if (f.zone && f.zone !== 'todas' && entry.zone !== f.zone && entry.zone !== 'Todo Acapulco') continue;
        if (entry.kind === 'service' && entry.service && !(Number(entry.service.price) > 0)) {
          alerts.push({ id: 'zero-price:' + entry.key, kind: 'anomalia', entryKey: entry.key,
            accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
            title: entry.name + ' · precio cero o faltante',
            detail: 'El precio a reportar debe ser mayor a $0 MXN.' });
        }
        if (entry.kind === 'service' && entry.service && !(entry.service.media || []).length
            && !((acc.media || {})[entry.categoryId] || []).length && entry.status !== VERIFICATION_STATUS.DRAFT) {
          alerts.push({ id: 'service-photos:' + entry.key, kind: 'anomalia', entryKey: entry.key,
            accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
            title: entry.name + ' · fotos faltantes',
            detail: 'No hay fotos del servicio ni de la galería.' });
        }
        if (entry.kind === 'line') {
          const files = entry.line.evidenceFiles || {};
          const hidden = Object.entries(entry.line.evidence || {})
            .filter(([field, fileName]) => fileName && !(files[field] && (files[field].url || files[field].dataUrl)));
          if (hidden.length && entry.status !== VERIFICATION_STATUS.DRAFT) {
            alerts.push({ id: 'evidence-hidden:' + entry.key, kind: 'anomalia', entryKey: entry.key,
              accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
              title: entry.name + ' · evidencia no visible',
              detail: 'Archivo registrado sin vista previa en la nube: ' + hidden.map(([, name]) => name).join(', ') + '.' });
          }
        }
      }
    }
    // Colaborador fuera del trato con línea ACTIVA: alerta visible y
    // accionable; nunca se pausa solo, decide One By Pro (Pedro).
    for (const row of adminCollaborators(registry)) {
      const acc = row.account;
      if (!(acc.outOfDeal || acc.leftDeal || acc.fueraDelTrato)) continue;
      for (const entry of row.entries) {
        if (entry.status !== VERIFICATION_STATUS.ACTIVE) continue;
        alerts.push({ id: 'out-of-deal:' + entry.key, kind: 'decision', entryKey: entry.key,
          accountId: acc.id, accountName: acc.name, categoryId: entry.categoryId, zone: entry.zone,
          title: acc.name + ' · fuera del trato con línea activa',
          detail: entry.name + ' · ' + entry.categoryTitle + ' sigue ACTIVO y público. Pausarlo desde Expediente si ya no opera.' });
      }
    }
    return dedupeAdminAlerts(alerts);
  }
  function adminCsv(analytics, filters) {
    const f = filters || {};
    const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [
      ['Corte One By Pro', 'Periodo', f.period || 'mes', 'Categoría', f.categoryId || f.category || 'todas', 'Zona', f.zone || 'todas'].map(esc).join(','),
      ['Colaborador','Negocio','Categoría','Zona','Estado','Reservas','Ventas MXN','Ingreso colaborador MXN','Comisión MXN','Efectivo MXN','Tarjeta MXN','Pendientes'].map(esc).join(',')
    ];
    for (const row of (analytics && analytics.rows) || []) {
      const status = row.pending ? 'EN REVISIÓN' : (row.entries.some(e => e.status === VERIFICATION_STATUS.ACTIVE) ? 'ACTIVO' : 'SIN ACTIVAR');
      lines.push([row.account.name, row.businesses.join(' / '), row.categories.join(' / '), row.zones.join(' / '), status,
        row.reservations, row.sales.toFixed(2), row.income.toFixed(2), row.commission.toFixed(2),
        row.cash.toFixed(2), row.card.toFixed(2), row.pending].map(esc).join(','));
    }
    const t = (analytics && analytics.totals) || {};
    lines.push(['TOTAL','','','', '', t.reservations || 0, Number(t.sales || 0).toFixed(2), Number(t.income || 0).toFixed(2),
      Number(t.commission || 0).toFixed(2), Number(t.cash || 0).toFixed(2), Number(t.card || 0).toFixed(2), ''].map(esc).join(','));
    return '\ufeff' + lines.join('\r\n');
  }


  // ===== Estructura única de carga de datos por servicio (2027-01-01) =====
  // Una sola fuente de verdad para checklist admin, progreso del
  // colaborador, puerta de publicación y requerimiento de datos.
  // Indispensable bloquea aceptar directo; recomendado/opcional no.
  const DATA_STRUCTURE = Object.freeze({
    base: Object.freeze([
      ['name', 'Nombre comercial del servicio'],
      ['type', 'Categoría y tipo'],
      ['location', 'Ubicación: pin en mapa + zona'],
      ['schedule', 'Horario real o «por confirmar» declarado'],
      ['price', 'Precio a reportar en MXN'],
      ['contact', 'Contacto: WhatsApp o teléfono'],
      ['photo', 'Foto principal real'],
      ['owner', 'Responsable de la línea']
    ]),
    categories: Object.freeze({
      'mesas-clubes': Object.freeze({
        required: Object.freeze([['menu', 'Carta o menú con precios'], ['capacity', 'Capacidad / mesas'], ['acceptsReservations', '¿Acepta reservas? sí/no']]),
        recommended: Object.freeze([['tablePlan', 'Plano de mesas'], ['gallery', 'Fotos del lugar'], ['inclusions', 'Inclusiones y cancelación']]),
        optional: Object.freeze([['video', 'Video del lugar'], ['social', 'Redes sociales']])
      }),
      'mar-tours': Object.freeze({
        required: Object.freeze([['vessel', 'Embarcación identificada'], ['capacity', 'Capacidad por salida'], ['boarding1', 'Punto de abordaje 1 con pin'], ['boarding2', 'Punto de abordaje 2 con pin'], ['activities', 'Actividades con precio']]),
        recommended: Object.freeze([['departures', 'Horarios de salida'], ['inclusions', 'Inclusiones y cancelación'], ['gallery', 'Fotos de la embarcación']]),
        optional: Object.freeze([['seatOffers', 'Asientos por evento'], ['video', 'Video']])
      }),
      'playa-day-pass': Object.freeze({
        required: Object.freeze([['camastroTypes', 'Tipos de camastro y precio'], ['quantity', 'Cantidad disponible'], ['access', 'Acceso y ubicación']]),
        recommended: Object.freeze([['menu', 'Carta de alimentos'], ['inclusions', 'Inclusiones del day pass'], ['gallery', 'Fotos']]),
        optional: Object.freeze([['amenities', 'Toallas / regaderas']])
      }),
      'eventos': Object.freeze({
        required: Object.freeze([['datetime', 'Fecha y hora'], ['venue', 'Venue con pin'], ['capacityPriceZone', 'Aforo y precio por zona']]),
        recommended: Object.freeze([['lineup', 'Lineup / programa'], ['inclusions', 'Cancelación'], ['gallery', 'Fotos del venue']]),
        optional: Object.freeze([['vip', 'Mesas VIP']])
      }),
      'estancias-villa': Object.freeze({
        required: Object.freeze([['units', 'Unidades y capacidad'], ['priceNight', 'Precio por noche'], ['checkinout', 'Check-in / check-out']]),
        recommended: Object.freeze([['gallery', 'Fotos por unidad'], ['inclusions', 'Inclusiones'], ['cancellation', 'Cancelación']]),
        optional: Object.freeze([['extras', 'Servicios extra']])
      }),
      'movilidad': Object.freeze({
        required: Object.freeze([['driver', 'Conductor identificado'], ['unit', 'Unidad: marca, modelo, placas'], ['zone', 'Zona de operación'], ['fare', 'Tarifa base']]),
        recommended: Object.freeze([['gallery', 'Foto de la unidad'], ['documents', 'Documentos verificados']]),
        optional: Object.freeze([['fleet', 'Flotilla / staff']])
      })
    })
  });
  function dsText(v) { return String(v == null ? '' : v).trim(); }
  function dsNum(v) { const n = Number(String(v == null ? '' : v).replace(/[^0-9.]/g, '')); return Number.isFinite(n) ? n : 0; }
  function serviceDataChecklist(account, entry) {
    const acc = account || {};
    const e = entry || {};
    const svc = e.service || (e.categoryId && !e.line && e.name ? e : null)
      || (acc.services || []).find(s => s.categoryId === e.categoryId) || {};
    const line = e.line || (acc.lines || {})[e.categoryId || svc.categoryId] || {};
    const a = line.answers || {};
    const categoryId = e.categoryId || svc.categoryId || line.categoryId || '';
    const gallery = [...((acc.media || {})[categoryId] || []), ...(svc.media || [])]
      .filter(m => m && typeof m === 'object');
    const slots = migrateBoardingPoints(svc.categoryId === 'mar-tours' || categoryId === 'mar-tours' ? (svc.boardingPoints ? svc : a) : []);
    const pinOk = categoryId === 'mar-tours'
      ? isCompleteBoardingPoint(slots[0])
      : validBoardingCoords(svc.lat != null ? svc.lat : a.pinLat, svc.lng != null ? svc.lng : a.pinLng);
    const zone = dsText(svc.zone || a.zone || (slots[0] && slots[0].zone));
    const scheduleOk = svc.from && svc.to
      ? !scheduleAmbiguous(svc.from, svc.to, svc.open24)
      : !!(dsText(a.schedule) && !scheduleAmbiguous(a.scheduleFrom, a.scheduleTo, a.schedule24Confirmed));
    const price = dsNum(svc.price != null ? svc.price : (a.price || a.reportPrice));
    const menuOk = (acc.menuItems || []).some(m => m && dsNum(m.price) > 0)
      || dsText(a.menu || a.carta);
    const cap = dsNum(svc.cap || svc.capacity || a.capacity || a.inventory);
    const tablePlan = tablePlanFor ? tablePlanFor(svc, []) : { enabled: false, tables: [] };
    const cam = camastroUnitsFor ? camastroUnitsFor(svc, []) : { units: [] };
    const values = {
      name: dsText(svc.name || a.serviceName || a.businessName || a.brand),
      type: dsText(svc.type || a.type || a.tier),
      location: pinOk && zone ? 'ok' : '',
      schedule: scheduleOk ? 'ok' : '',
      price: price > 0 ? price : '',
      contact: dsText(acc.whatsapp || acc.email || (acc.profile && acc.profile.phone)),
      photo: gallery.length ? 'ok' : '',
      owner: dsText(acc.name),
      menu: menuOk ? 'ok' : '',
      capacity: cap > 0 || tablePlan.tables.length ? 'ok' : '',
      acceptsReservations: (svc.acceptsReservations === true || svc.acceptsReservations === false
        || svc.tableBookingEnabled === true || a.acceptsReservations === true || a.acceptsReservations === false) ? 'ok' : '',
      vessel: dsText(svc.vesselName || svc.name || a.serviceName),
      boarding1: isCompleteBoardingPoint(slots[0]) ? 'ok' : '',
      boarding2: isCompleteBoardingPoint(slots[1]) && !boardingPointErrors(slots).some(x => /mismo pin/.test(x)) ? 'ok' : '',
      activities: (svc.activities || []).some(x => x && dsNum(x.price) > 0) ? 'ok' : '',
      camastroTypes: cam.units.length || dsText(a.camastroTypes || svc.detail) ? 'ok' : '',
      quantity: cap > 0 || cam.units.length ? 'ok' : '',
      access: dsText(svc.detail || a.access || a.inventory) && pinOk ? 'ok' : '',
      datetime: dsText(svc.eventDate || a.eventDate || ((svc.seatOffers || [])[0] && svc.seatOffers[0].date) || a.schedule),
      venue: dsText(svc.detail || a.venue) && pinOk ? 'ok' : '',
      capacityPriceZone: cap > 0 && price > 0 ? 'ok' : '',
      units: cap > 0 ? 'ok' : '',
      priceNight: price > 0 && (svc.unit === 'por noche' || categoryId === 'estancias-villa') ? 'ok' : '',
      checkinout: dsText(svc.checkIn || a.checkIn || a.rules) ? 'ok' : '',
      driver: dsText((acc.driverProfile && acc.driverProfile.name) || acc.name),
      unit: dsText(svc.detail || a.model) && dsText(a.plates || svc.plates || (acc.driverProfile && acc.driverProfile.plates)) ? 'ok' : '',
      zone,
      fare: price > 0 ? price : '',
      tablePlan: tablePlan.enabled && tablePlan.tables.length ? 'ok' : '',
      gallery: gallery.length > 1 ? 'ok' : '',
      inclusions: (svc.inclusions || []).length || dsText(a.inclusions || svc.cancellationPolicy || a.cancellationPolicy) ? 'ok' : '',
      cancellation: dsText(svc.cancellationPolicy || a.cancellationPolicy) ? 'ok' : '',
      departures: dsText(a.schedule) || (svc.from && svc.to) ? 'ok' : '',
      seatOffers: (svc.seatOffers || []).length ? 'ok' : '',
      video: gallery.some(m => m.kind === 'video') ? 'ok' : '',
      social: dsText(a.social || svc.social) ? 'ok' : '',
      amenities: dsText(a.amenities || svc.desc) ? 'ok' : '',
      lineup: dsText(a.lineup || svc.desc) ? 'ok' : '',
      vip: dsText(a.vip) ? 'ok' : '',
      extras: dsText(a.extras || svc.desc) ? 'ok' : '',
      documents: Object.keys(line.evidence || {}).length ? 'ok' : '',
      fleet: (acc.staff || []).length ? 'ok' : ''
    };
    const cat = DATA_STRUCTURE.categories[categoryId] || { required: [], recommended: [], optional: [] };
    const mk = (list, level) => list.map(([id, label]) => ({ id, label, level, ok: !!values[id] }));
    const required = [...mk(DATA_STRUCTURE.base, 'indispensable'), ...mk(cat.required, 'indispensable')];
    const recommended = mk(cat.recommended, 'recomendado');
    const optional = mk(cat.optional, 'opcional');
    const missing = required.filter(i => !i.ok);
    return {
      categoryId, items: required, required, recommended, optional,
      complete: missing.length === 0,
      missing: missing.map(i => i.label),
      missingItems: missing,
      done: required.length - missing.length,
      total: required.length,
      percent: required.length ? Math.round(((required.length - missing.length) / required.length) * 100) : 100,
      photoCount: gallery.length
    };
  }
  function publishGate(checklist, reason) {
    if (checklist && checklist.complete) return { ok: true, needsReason: false };
    if (dsText(reason)) return { ok: true, needsReason: true };
    return { ok: false, needsReason: true, missing: (checklist && checklist.missing) || [] };
  }
  function entrySubmittedAt(entry) {
    const raw = (entry && entry.line && entry.line.submittedAt)
      || (entry && entry.service && (entry.service.submittedAt || entry.service.createdAt)) || '';
    const t = new Date(raw).getTime();
    return Number.isFinite(t) ? t : Number.MAX_SAFE_INTEGER;
  }
  function adminDecisionQueue(registry, filters, now) {
    const f = filters || {};
    const at = now ? new Date(now).getTime() : Date.now();
    return adminEntries(registry)
      .filter(e => e.status === VERIFICATION_STATUS.PENDING_REVIEW)
      .filter(e => {
        if (f.category && f.category !== 'todas' && e.categoryId !== f.category) return false;
        if (f.zone && f.zone !== 'todas' && e.zone !== f.zone && e.zone !== 'Todo Acapulco') return false;
        const q = normalize(f.query);
        if (!q) return true;
        const hay = normalize([e.account.name, e.account.email, e.account.whatsapp,
          e.account.profile && e.account.profile.phone, e.name, e.categoryTitle, e.zone].filter(Boolean).join(' '));
        return q.split(/\s+/).every(t => hay.includes(t));
      })
      .map(e => {
        const check = serviceDataChecklist(e.account, e);
        const chips = [];
        if (check.missing.some(m => /horario/i.test(m))) chips.push('FALTA HORARIO');
        if (!check.photoCount) chips.push('FOTOS 0/12');
        if (!check.complete) chips.push('FICHA INCOMPLETA ' + check.done + '/' + check.total);
        if (!chips.length) chips.push('EN REVISIÓN');
        const submitted = entrySubmittedAt(e);
        return { ...e, checklist: check, chips,
          submittedAt: submitted === Number.MAX_SAFE_INTEGER ? '' : new Date(submitted).toISOString(),
          ageDays: submitted === Number.MAX_SAFE_INTEGER ? null : Math.max(0, Math.floor((at - submitted) / 86400000)) };
      })
      .sort((x, y) => entrySubmittedAt(x) - entrySubmittedAt(y) || String(x.name).localeCompare(String(y.name)));
  }
  function normalizeDataRequests(list) {
    return (Array.isArray(list) ? list : []).filter(r => r && typeof r === 'object' && r.id)
      .map(r => ({
        id: String(r.id).slice(0, 80), entryKey: String(r.entryKey || '').slice(0, 160),
        categoryId: String(r.categoryId || '').slice(0, 64),
        serviceId: String(r.serviceId || '').slice(0, 128),
        serviceName: String(r.serviceName || '').slice(0, 160),
        missing: (Array.isArray(r.missing) ? r.missing : []).map(x => String(x).slice(0, 160)).slice(0, 24),
        reason: String(r.reason || '').slice(0, 500),
        channel: ['app', 'whatsapp', 'correo'].includes(r.channel) ? r.channel : 'app',
        status: ['pendiente', 'completado'].includes(r.status) ? r.status : 'pendiente',
        requestedAt: String(r.requestedAt || ''), completedAt: String(r.completedAt || '')
      })).slice(-50);
  }
  function requestServiceData(account, entry, opts) {
    if (!account || !entry) return { ok: false, error: 'Expediente no encontrado' };
    ensureAccountShape(account);
    const o = opts || {};
    const check = serviceDataChecklist(account, entry);
    const missing = check.missing.length ? check.missing : ['Revisión de datos'];
    const req = {
      id: 'req-' + Math.random().toString(36).slice(2, 10),
      entryKey: entry.key || '', categoryId: entry.categoryId || '',
      serviceId: entry.service ? entry.service.id : '',
      serviceName: entry.name || '', missing,
      reason: dsText(o.reason), channel: o.channel || 'app',
      status: 'pendiente', requestedAt: o.now || new Date().toISOString(), completedAt: ''
    };
    account.dataRequests = normalizeDataRequests([...(account.dataRequests || []), req]);
    account.audit.push({ categoryId: req.categoryId, serviceId: req.serviceId,
      decision: 'correction', from: entry.status || '', to: entry.status || '',
      admin: o.admin || 'One By Pro', reason: req.reason, missing, channel: req.channel,
      at: req.requestedAt });
    return { ok: true, request: req, checklist: check };
  }
  function dataRequestProgress(account, entry) {
    const check = serviceDataChecklist(account, entry);
    const reqs = normalizeDataRequests(account && account.dataRequests)
      .filter(r => !entry || r.entryKey === entry.key || r.categoryId === entry.categoryId);
    const open = reqs.filter(r => r.status === 'pendiente');
    return { checklist: check, requests: reqs, open,
      complete: check.complete, done: check.done, total: check.total,
      banner: open.length
        ? 'One By Pro te pide ' + check.missing.length + (check.missing.length === 1 ? ' dato' : ' datos')
        : check.complete ? 'Datos completos, en revisión' : '' };
  }
  function refreshDataRequests(account, now) {
    if (!account) return [];
    ensureAccountShape(account);
    const changed = [];
    account.dataRequests = normalizeDataRequests(account.dataRequests).map(r => {
      if (r.status !== 'pendiente') return r;
      const entry = adminEntries([account]).find(e => e.key === r.entryKey)
        || adminEntries([account]).find(e => e.categoryId === r.categoryId);
      const check = entry ? serviceDataChecklist(account, entry) : null;
      if (check && check.complete) {
        const done = { ...r, status: 'completado', completedAt: now || new Date().toISOString() };
        changed.push(done);
        account.audit.push({ categoryId: r.categoryId, serviceId: r.serviceId,
          decision: 'data-completed', from: '', to: '', admin: 'Aura',
          reason: 'Ficha completa según estructura', at: done.completedAt });
        return done;
      }
      return r;
    });
    return changed;
  }
  function whatsappDataRequestText(request, link) {
    const r = request || {};
    const list = (r.missing || []).map((m, i) => (i + 1) + ') ' + m).join('\n');
    return 'Hola, soy de HYPE XPERIENCE. Tu servicio ' + (r.serviceName || '')
      + ' está casi listo para publicarse. Faltan estos datos:\n' + list
      + (link ? '\nComplétalos aquí: ' + link : '\nComplétalos en tu panel de colaborador.')
      + '\nEn cuanto estén, lo revisamos y se publica.';
  }
  // Aura Administrador determinista: interpreta intención y responde solo
  // desde datos reales del panel. Nunca decide ni inventa.
  function adminAuraAnswer(registry, text, opts) {
    const o = opts || {};
    const q = normalize(text);
    const queue = adminDecisionQueue(registry, o.filters || {}, o.now);
    const analytics = adminAnalytics(registry, { period: o.period || 'mes' }, o.now);
    const incomplete = queue.filter(e => !e.checklist.complete);
    const waiting = (registry || []).flatMap(a => (a && a.passes) || [])
      .filter(p => p && p.decisionStatus === 'pendiente');
    const drivers = driverPins ? driverPins(registry, o.now) : [];
    const money = (n) => '$' + Number(n || 0).toLocaleString('es-MX') + ' MXN';
    if (/corte|liquidar|ventas|comision|ingreso/.test(q)) {
      return { intent: 'corte', action: 'corte',
        text: 'Corte del periodo: ventas ' + money(analytics.totals.sales)
          + ', comisión Hype ' + money(analytics.totals.commission)
          + ', a liquidar a colaboradores ' + money(analytics.totals.collaboratorIncome)
          + ', cancelaciones ' + analytics.totals.cancellations + ' aparte. ¿Abro Corte?' };
    }
    if (/ficha|incompleta|foto|horario|que falta|qué falta/.test(q) && !/decidir|pendiente|cola/.test(q)) {
      return { intent: 'fichas', action: incomplete.length ? 'expediente' : 'pendientes',
        entryKey: incomplete.length ? incomplete[0].key : '',
        text: incomplete.length
          ? incomplete.length + ' ficha(s) incompleta(s) para vender. La más antigua: '
            + incomplete[0].name + ', faltan ' + incomplete[0].checklist.missing.join(', ')
            + '. ¿Abro su expediente o preparo el requerimiento?'
          : 'Ninguna ficha en revisión está incompleta según la estructura. ¿Reviso Pendientes?' };
    }
    if (/reserva|esperando|aceptacion/.test(q)) {
      return { intent: 'reservas', action: 'operacion',
        text: waiting.length
          ? waiting.length + ' reserva(s) esperando aceptación del colaborador. ¿Abro Operación?'
          : 'Sin reservas esperando aceptación ahora. ¿Abro Operación?' };
    }
    if (/conductor|en linea|taxi/.test(q)) {
      return { intent: 'conductores', action: 'operacion',
        text: drivers.length
          ? drivers.length + ' conductor(es) con línea ACTIVA y En línea. ¿Abro Operación?'
          : 'Ningún conductor con línea ACTIVA y En línea ahora. ¿Abro Operación?' };
    }
    if (/pendiente|decidir|quien|cola|revis/.test(q)) {
      return { intent: 'pendientes', action: queue.length ? 'expediente' : 'pendientes',
        entryKey: queue.length ? queue[0].key : '',
        text: queue.length
          ? queue.length + ' línea(s) por decidir. La más antigua: ' + queue[0].name
            + ' (' + queue[0].categoryTitle + ', ' + queue[0].zone + '), '
            + queue[0].chips.join(', ').toLowerCase() + '. ¿Abro su expediente?'
          : '0 pendientes por decidir. ¿Reviso Resumen?' };
    }
    return { intent: 'desconocida', action: '',
      text: 'Eso no está en los datos del panel que puedo consultar. Pregúntame por pendientes, fichas incompletas, reservas esperando, conductores en línea o el corte, y respondo desde datos reales, sin inventar.' };
  }
  function operationPins(registry, opts) {
    const o = opts || {};
    const pins = [];
    for (const d of (driverPins ? driverPins(registry, o.now) : [])) {
      pins.push({ kind: 'taxi', label: 'TAXI · EN CAMINO', name: d.name || 'Conductor',
        lat: d.lat, lng: d.lng, detail: 'Conductor con línea ACTIVA y En línea' });
    }
    for (const acc of registry || []) {
      for (const pass of (acc && acc.passes) || []) {
        if (!pass || pass.decisionStatus === 'rechazada' || /cancel/i.test(String(pass.status || ''))) continue;
        const owner = (registry || []).find(x => x.id === pass.ownerId);
        const svc = owner && (owner.services || []).find(s => s.id === pass.serviceId);
        const lat = svc && svc.lat != null ? Number(svc.lat) : null;
        const lng = svc && svc.lng != null ? Number(svc.lng) : null;
        pins.push({ kind: pass.decisionStatus === 'pendiente' ? 'reserva' : 'pase',
          label: pass.decisionStatus === 'pendiente' ? 'RESERVA · ESPERA' : 'PASE ACTIVO',
          name: pass.name || 'Reserva', lat, lng,
          detail: pass.decisionStatus === 'pendiente' ? 'Espera aceptación del colaborador' : 'Pase QR activo' });
      }
      for (const svc of (acc && acc.services) || []) {
        if (svc.categoryId === 'mar-tours' && svc.status === VERIFICATION_STATUS.ACTIVE) {
          const slots = completeBoardingPoints(svc);
          if (slots[0]) pins.push({ kind: 'embarcacion', label: 'EMBARCACIÓN',
            name: svc.name, lat: slots[0].lat, lng: slots[0].lng, detail: slots[0].label });
        }
      }
    }
    return pins;
  }

  return {
    SERVICE_CATEGORIES,
    VERIFICATION_STATUS,
    PARTNER_TYPES,
    classifySearch,
    parseInvite,
    buildInviteLink,
    createPartnerDraft,
    validatePartnerStep,
    submitPartnerDraft,
    canAppearPublic,
    CATEGORY_REQUIREMENTS,
    BASE_DASHBOARD_MODULES,
    createPartnerAccount,
    addServiceLine,
    removeServiceLine,
    setLineAnswer,
    addLineEvidence,
    lineChecklist,
    buildInterview,
    submitServiceLine,
    adminReviewLine,
    publicServiceLines,
    dashboardModules,
    createRegistry,
    registerPartner,
    authenticatePartner,
    logoutSession,
    publicOffers,
    mediaList,
    addMedia,
    setCoverMedia,
    removeMedia,
    coverMedia,
    FLOW_EVENTS,
    flowGuard,
    routeAfterAuth,
    EXPLORER_CATEGORIES,
    SERVICE_OPTION_META,
    TAXI_TYPES,
    COLLAB_SERVICE_CATEGORIES,
    SERVICE_UNITS,
    WEEK_DAYS,
    BASE_ALLERGIES,
    BOARDING_POINT_IDS, validBoardingCoords, normalizeBoardingPoint,
    boardingPointsFrom, migrateBoardingPoints, isCompleteBoardingPoint,
    boardingPointErrors, hasTwoBoardingPoints, completeBoardingPoints,
    selectBoardingPoint, setLineBoardingPoints,
    ensureAccountShape,
    MENU_CATEGORIES, addMenuItem, updateMenuItem, removeMenuItem, publicMenuItems,
    parseMenuOcrText, importMenuItems, normalizeDishName,
    validateServiceInput, serviceCompleteness, isPublishableService,
    serviceStatusFor,
    addService,
    updateService,
    normalizeActivities, normalizeSeatOffers, seatOfferAvailability, reserveSeats,
    addServiceActivity, addSeatOffer, collaboratorAccountStatus, SERVICE_MODULES, serviceModuleFor,
    normalizeInclusions, availabilityByDate, availabilityForCategory, REVIEW_CATEGORIES, normalizeReviews, canReviewPass, createReview, reviewSummary,
    setServicePaused,
    removeService,
    adminReviewService,
    scheduleText, lineScheduleText, scheduleAmbiguous, adminChecklist,
    publicServiceCards,
    mapPins,
    driverPins,
    DRIVER_FRESH_MS,
    TRIP_STATUSES, canTripTransition, haversineKm, tripEta, buildTripRequest, canReadTrip, canAcceptTrip,
    makeFolio,
    passQrPayload,
    createPass,
    issuedPasses,
    PAYMENT_METHODS,
    defaultCommissionPct,
    commissionPctFor,
    priceBreakdown,
    setServiceCommission,
    setLineCommission,
    setLinePaused,
    addStaff,
    removeStaff,
    createCheckoutPasses,
    groupPassesByDay,
    collaboratorAnalytics,
    ADMIN_ZONES, adminStatusLabel, adminZoneFor, adminEntries, adminCollaborators,
    adminAnalytics, adminAlerts, dedupeAdminAlerts, adminAlertGroups, adminAlertPlain, adminCsv,
    DATA_STRUCTURE, serviceDataChecklist, publishGate, adminDecisionQueue,
    normalizeDataRequests, requestServiceData, dataRequestProgress,
    refreshDataRequests, whatsappDataRequestText, adminAuraAnswer, operationPins,
    verifyPass,
    TABLE_ZONES, CAMASTRO_TYPES, MENU_TYPES, ACAPULCO_ZONES,
    normalizeTableConfig, normalizeUnitConfig, tablePlanFor, camastroUnitsFor,
    occupiedSpotIds, menuSectionsFor, serviceLocationFor, nextExplorerCategory,
    bookingFieldsFor, normalizeBooking,
    homeAccessRules
  };
});
