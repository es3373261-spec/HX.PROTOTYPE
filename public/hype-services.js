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
    ACTIVE: 'ACTIVE'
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
    canAppearPublic
  };
});
