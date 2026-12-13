(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HypeServices = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const SERVICE_CATEGORIES = [
    {
      id: 'movilidad', title: 'Movilidad', icon: 'taxi',
      tabs: [
        { id: 'directo', title: 'Viaje directo', items: ['Go', 'Confort', 'By Pro', 'Aeropuerto'] },
        { id: 'horas', title: 'Por horas / Flota', items: ['Chofer a disposición', 'Carritos de golf'] }
      ],
      items: ['Go', 'Confort', 'By Pro', 'Aeropuerto', 'Chofer a disposición', 'Carritos de golf']
    },
    { id: 'mesas-clubes', title: 'Mesas y Clubes', icon: 'utensils', items: ['Restaurantes', 'Beach Clubs', 'Antros', 'Bar 360', 'Chefs/Mixólogos'] },
    { id: 'mar-tours', title: 'Mar y Tours', icon: 'waves', items: ['Yates', 'La Roqueta', 'Jet Ski', 'Pesca', 'Snorkel', 'Lagunas'] },
    { id: 'playa-day-pass', title: 'Playa y Day Pass', icon: 'sun', items: ['Camastros', 'Accesos por día a hoteles'] },
    { id: 'eventos', title: 'Eventos', icon: 'ticket', items: ['Boletos QR', 'La Quebrada', 'Xtasea', 'Atracciones'] },
    { id: 'estancias-villa', title: 'Estancias y Villa', icon: 'bed', items: ['Hoteles', 'Villas', 'Departamentos', 'Wellness', 'Pre-stocking'] }
  ];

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
        ['inviteCode', 'Código QR / link de invitación'], ['allyName', 'Aliado que invita']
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
      if (!['explorador', 'aliado'].includes(draft.identity?.mode)) errors.push('Selecciona Explorador o Colaborador / Aliado');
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
      evidence: [['venuePhotos','Fotos reales del local'],['licensePhoto','Licencia / permiso de operación'],['menuPhoto','Foto del menú con precios con IVA']],
      modules: ['Cocina','Mesas','Menú digital','Reservas de mesa']
    },
    'mar-tours': {
      questions: [['serviceName','¿Nombre de la embarcación o servicio?'],['dock','¿Muelle de salida?'],['capacity','¿Capacidad de pasajeros?'],['schedule','¿Horarios de salida?']],
      evidence: [['boatPhotos','Fotos reales de la embarcación'],['registration','Matrícula'],['insurance','Seguro vigente']],
      modules: ['Salidas y muelle','Cupo por horario','Boletos QR']
    },
    'playa-day-pass': {
      questions: [['businessName','¿Nombre del hotel o club de playa?'],['inventory','¿Cuántos camastros / accesos por día?'],['schedule','¿Horario del day pass?']],
      evidence: [['venuePhotos','Fotos del área de playa'],['agreement','Convenio o autorización del hotel']],
      modules: ['Inventario day pass','Camastros','Accesos del día']
    },
    'eventos': {
      questions: [['brand','¿Marca o nombre del evento?'],['venue','¿Recinto y zona?'],['capacity','¿Aforo total?'],['schedule','¿Fecha y horario?']],
      evidence: [['venuePermit','Permiso del recinto'],['flyer','Flyer / arte del evento']],
      modules: ['Boletos QR','Aforo en vivo','Escáner de acceso']
    },
    'estancias-villa': {
      questions: [['businessName','¿Nombre de la propiedad?'],['capacity','¿Capacidad de huéspedes y recámaras?'],['zone','¿Zona de la propiedad?'],['rules','¿Reglas de la casa y check-in/out?']],
      evidence: [['propertyPhotos','Fotos reales de la propiedad'],['ownership','Prueba de propiedad o administración']],
      modules: ['Calendario de noches','Limpieza','Check-in / out']
    }
  });

  const BASE_DASHBOARD_MODULES = ['Perfil público','Reservas','Calendario','Ingresos y pagos','Staff','Analítica'];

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
        answers: {}, evidence: {}, declineReason: '', submittedAt: ''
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
    line.answers[field] = value;
    return { ok: true };
  }

  function addLineEvidence(account, categoryId, field, fileName) {
    const line = account.lines[categoryId];
    if (!line) return { ok: false, error: 'Línea no encontrada' };
    if (fileName) line.evidence[field] = fileName;
    else delete line.evidence[field];
    return { ok: true };
  }

  function lineChecklist(account, categoryId) {
    const line = account.lines[categoryId];
    const req = CATEGORY_REQUIREMENTS[categoryId];
    if (!line || !req) return { complete: false, missingQuestions: [], missingEvidence: [] };
    const missingQuestions = req.questions.filter(([f]) => !String(line.answers[f] || '').trim()).map(([f]) => f);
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
        steps.push({ categoryId, field, prompt, kind: 'question', done: !!String(line.answers[field] || '').trim() });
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
    line.status = VERIFICATION_STATUS.PENDING_REVIEW;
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

  function dashboardModules(account) {
    const modules = [...BASE_DASHBOARD_MODULES];
    for (const categoryId of publicServiceLines(account)) {
      for (const mod of CATEGORY_REQUIREMENTS[categoryId].modules) {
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
    if (!account.media) account.media = {};
    if (!account.media[categoryId]) account.media[categoryId] = [];
    return account.media[categoryId];
  }
  function addMedia(account, categoryId, input) {
    const data = input || {};
    if (!String(data.dataUrl || '').startsWith('data:image/')) return { ok: false, error: 'Selecciona una imagen válida' };
    const list = mediaList(account, categoryId);
    if (list.length >= 12) return { ok: false, error: 'Máximo 12 fotos por categoría' };
    const media = {
      id: 'med-' + Math.random().toString(36).slice(2, 9),
      name: data.name || 'foto.jpg', dataUrl: data.dataUrl,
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
    const list = (account.media && account.media[categoryId]) || [];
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
    routeAfterAuth
  };
});
