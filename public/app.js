    // Bespoke Monoline Vector Icon Library (1.8px stroke, inherits currentColor, zero emojis)
    const SVG_PATHS = {
      pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
      compass: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
      expand: '<path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/>',
      collapse: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
      clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
      calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v3.5M16 3v3.5M3.5 9.5h17"/>',
      users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M16.5 14.5c2.2 0 4 1.5 4 4"/>',
      user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/>',
      utensils: '<path d="M4.5 3.5v6a2.5 2.5 0 0 0 5 0v-6M7 3.5v17M15.5 3.5c2 0 3.5 2.2 3.5 5.5v3.5h-2.5v8"/>',
      taxi: '<path d="M5 11l1.8-4.5A2 2 0 0 1 8.6 5h6.8a2 2 0 0 1 1.8 1.5L19 11"/><rect x="3" y="11" width="18" height="6.5" rx="2.2"/><circle cx="7" cy="14.2" r="1.1"/><circle cx="17" cy="14.2" r="1.1"/><path d="M9.5 3.2h5M5.5 17.5v2M18.5 17.5v2"/>',
      car: '<path d="M4.5 11.5 6.3 7a2 2 0 0 1 1.9-1.3h7.6A2 2 0 0 1 17.7 7l1.8 4.5"/><rect x="3" y="11.5" width="18" height="6" rx="2"/><circle cx="7" cy="14.5" r="1"/><circle cx="17" cy="14.5" r="1"/><path d="M5.5 17.5v1.8M18.5 17.5v1.8"/>',
      sparkles: '<path d="M12 3.5 13.8 9 19.5 10.8 13.8 12.6 12 18.2 10.2 12.6 4.5 10.8 10.2 9 12 3.5Z"/><path d="M18.5 3.5v3M17 5h3"/>',
      shield: '<path d="M12 3 5 6v5.5C5 16.2 8 19.8 12 21c4-1.2 7-4.8 7-9.5V6l-7-3Z"/><path d="m9.2 12 2 2 3.8-4"/>',
      card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 14.5h4"/>',
      wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 11h5v3h-5a1.5 1.5 0 0 1 0-3Z"/><path d="M6 6V4.8A1.8 1.8 0 0 1 7.8 3h8.4"/>',
      leaf: '<path d="M19.5 4.5c-7 0-13 4.2-13 11.5 0 1.2.3 2.3.8 3.2 7.2 0 12.2-5.2 12.2-14.7Z"/><path d="M6.5 19.5c2.5-3.8 6-6.8 10.5-9"/>',
      heart: '<path d="M12 19.5s-7-4.4-7-9.7A4.1 4.1 0 0 1 9.2 5.7c1.4 0 2.3.7 2.8 1.6.5-.9 1.4-1.6 2.8-1.6A4.1 4.1 0 0 1 19 9.8c0 5.3-7 9.7-7 9.7Z"/>',
      share: '<path d="M14 5h5v5M19 5l-8.5 8.5"/><path d="M17 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5"/>',
      arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
      chevronDown: '<path d="m6 9 6 6 6-6"/>',
      arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      chevDown: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
      chevUp: '<path d="m6.5 14.5 5.5-5.5 5.5 5.5"/>',
      chevRight: '<path d="m9.5 6.5 5.5 5.5-5.5 5.5"/>',
      chevLeft: '<path d="m14.5 6.5-5.5 5.5 5.5 5.5"/>',
      check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
      close: '<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"/>',
      plus: '<path d="M12 5.5v13M5.5 12h13"/>',
      minus: '<path d="M5.5 12h13"/>',
      plane: '<path d="M21 15.5 13.5 11V5a1.5 1.5 0 0 0-3 0v6L3 15.5v2l7.5-2.2V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13.5 19v-3.7L21 17.5v-2Z"/>',
      star: '<path d="m12 3.8 2.5 5.1 5.6.8-4 4 1 5.5-5.1-2.7-5.1 2.7 1-5.5-4-4 5.6-.8L12 3.8Z"/>',
      refresh: '<path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.5M4 4.5v4h4"/><path d="M4 13a8 8 0 0 0 13.7 4.7L20 15.5M20 19.5v-4h-4"/>',
      help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.9.5-1.3 1-1.3 2v.4"/><circle cx="12" cy="16.8" r="0.6" fill="currentColor"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
      moon: '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z"/>',
      grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
      alert: '<path d="M12 4 3 19.5h18L12 4Z"/><path d="M12 10v4.2"/><circle cx="12" cy="16.8" r="0.6" fill="currentColor"/>',
      waves: '<path d="M3 8c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 3-1.5"/><path d="M3 13c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 3-1.5"/><path d="M3 18c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 3-1.5"/>',
      scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5 20 19M8 16.5 20 5"/>',
      ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2.5 2.5 0 0 0 0-5Z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
      bed: '<path d="M3 18v-8"/><path d="M3 14h18v4"/><path d="M3 16h18"/><path d="M6 14v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M21 14v-1a3 3 0 0 0-3-3h-4"/>',
      camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
      cocktail: '<path d="M5 4h14l-7 8Z M12 12v7M8 21h8M17 6l2-2"/>',
      yacht: '<path d="M3 15l1.5 4h15L21 15M12 15V4M12 4l6 8h-6"/>',
      anchor: '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.2V21M5 13H2a10 10 0 0 0 20 0h-3"/>',
      jetski: '<path d="M3 16c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 3-1.5M6 12l3-5h5l2 3"/>',
      parachute: '<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M4 10l6 6M20 10l-6 6M12 4v12"/><circle cx="12" cy="18.5" r="1.8"/>',
      banana: '<path d="M4 15c4 4 12 4 16-2-1 5-5 8-10 8-4 0-7-2-8-6Z"/><path d="M18 9c1-2 3-3 4-3-0 2-1 4-3 5"/>',
      dive: '<rect x="9" y="4" width="6" height="13" rx="3"/><path d="M12 4V2.5M9 8H6a3 3 0 0 0-3 3v2"/><circle cx="19" cy="5" r="1.3"/><circle cx="20.5" cy="9" r="1"/>',
      boat: '<path d="M3 16l2 4h14l2-4Z"/><path d="M6 16l2-5h8l2 5M12 11V7M9 7h6"/>',
      ski: '<circle cx="13" cy="4.5" r="1.8"/><path d="M13 7l-2 5 3 3M11 12l-4 2M14 15l1 4M4 21l7-2M12 21l7-2M17 8l4-3"/>',
      snorkel: '<path d="M3 10a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1l-2 2-2-2H6a3 3 0 0 1-3-3Z"/><path d="M18 12V4a2 2 0 0 1 4 0"/>',
      kayak: '<path d="M3 15c3 2.5 15 2.5 18 0-2 3.5-5.5 5-9 5s-7-1.5-9-5Z"/><path d="M7 5l10 10M5 4l4 1-1 4ZM19 20l-4-1 1-4Z"/>',
      paddle: '<path d="M4 18c5 1.8 11 1.8 16 0-1 2-4 3-8 3s-7-1-8-3Z"/><path d="M15 3v11M15 14l-2.5 4h5Z"/>',
      umbrella: '<path d="M12 3a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8ZM12 11v7a2.5 2.5 0 0 0 5 0"/>',
      lounger: '<path d="M3 18h18M5 18l4-7h4l3 7M9 11l-2-4"/>',
      qr: '<path d="M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h3v3h-3ZM20 17v3h-3"/>',
      music: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
      party: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4Z M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
      house: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
      building: '<path d="M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M3 21h18M9 7h2M9 11h2M9 15h2"/>',
      scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
      chart: '<path d="M4 4v15.5h16"/><path d="M8 16v-5M12 16V8M16 16v-8"/>',
      doc: '<path d="M7 3.5h7L18.5 8v12.5h-11.5Z"/><path d="M14 3.5V8h4.5M9.5 12h5M9.5 15.5h5"/>',
      trend: '<path d="M4 4v15.5h16"/><path d="m6.5 15 4-4 3 2.5 4.5-6"/><path d="M14.5 7.5H18V11"/>',
      receipt: '<path d="M6 3.5h12V20l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4Z"/><path d="M9 8h6M9 11.5h6"/>',
      bell: '<path d="M18 16.5H6c1.2-1.4 1.8-2.8 1.8-5.2a4.2 4.2 0 0 1 8.4 0c0 2.4.6 3.8 1.8 5.2Z"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/>',
      phone: '<path d="M6.6 3.8 9 3l1.5 4.2-1.7 1.6a12.5 12.5 0 0 0 6.4 6.4l1.6-1.7L21 15l-.8 2.4a2 2 0 0 1-2.2 1.4C10.6 17.7 6.3 13.4 5.2 6A2 2 0 0 1 6.6 3.8Z"/>',
      message: '<path d="M20 4.5H4v11h3.5V20l4.7-4.5H20Z"/><path d="M8 9h8M8 12h5"/>',
      mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 6 7.5-6"/>',
      eye: '<path d="M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="2.7"/>',
      image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5 3 3L16 12l3 3"/>',
      download: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11"/><path d="M5 19.5h14"/>',
      swap: '<path d="M7 4v13M3.8 8.2 7 4l3.2 4.2"/><path d="M17 20V7M13.8 15.8 17 20l3.2-4.2"/>',
      pencil: '<path d="m14.5 5.5 4 4L8 20H4v-4Z"/><path d="m13 7 4 4"/>',
      logout: '<path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10"/><path d="M14 8l4 4-4 4M18 12H9"/>'
    };

    // Símbolo general Abrazo de la Bahía (concepto 1). La maleta de
    // cocodrilo queda solo como identidad del Admin One By Pro.
    function abrazoMark(cls = 'w-9 h-9') {
      return `<svg class="abrazo-mark ${cls}" viewBox="0 0 1024 1024" aria-hidden="true"><g fill="none" stroke-linecap="round"><path class="abrazo-arc" d="M215 448 A302 292 0 1 0 796 445" stroke="currentColor" stroke-width="104"/><path class="abrazo-wave" d="M307 560 A205 198 0 0 0 717 560" stroke="currentColor" stroke-width="72"/></g><circle class="abrazo-sun" cx="512" cy="372" r="76" fill="currentColor"/></svg>`;
    }
    const OPTION_ICONS = {
      'Restaurantes': 'utensils', 'Bares': 'cocktail', 'Yates': 'yacht', 'La Roqueta': 'pin',
      'Jet ski': 'jetski', 'Paracaídas': 'parachute', 'Banana': 'banana', 'Buceo': 'dive',
      'Paseo en lancha': 'boat', 'Esquiar': 'ski', 'Snorkel': 'snorkel', 'Kayak': 'kayak',
      'Paddle': 'paddle', 'Camastros': 'lounger', 'Acceso por día': 'ticket', 'Club de playa': 'umbrella',
      'Antros': 'party', 'Conciertos': 'music', 'Fiestas': 'party', 'Hoteles': 'bed',
      'Villas': 'house', 'Casas': 'house', 'Departamentos': 'building'
    };

    function ic(name, cls = 'w-4 h-4') {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="${cls} shrink-0 inline-block">${SVG_PATHS[name] || ''}</svg>`;
    }

    const ALL_PROFILE_ALLERGIES = ['Mariscos', 'Nueces', 'Gluten', 'Lactosa'];
    const GUEST_ALLERGY_OPTIONS = ['Sin lactosa', 'Sin gluten', 'Cacahuate', 'Vegano'];

    // Sin permiso de ubicación no hay punto "Tú": userCoords nace null y solo
    // se llena con GPS real. Nunca un lugar inventado (Pedro 2026-12-16).
    const USER_LOCATION_LABEL = 'Tú';

    const RESTAURANTS = {
      cello: {
        id: 'cello',
        short: 'Cello',
        name: 'Cello at Banyan Tree',
        cuisine: 'Alta cocina · Cabo Marqués',
        rating: '4.8 (95)',
        etaMin: 9,
        taxiFare: 115,
        comfortFare: 145,
        blackFare: 230,
        variant: 'prepay',
        badgeIcon: 'card',
        badgeText: 'Prepago consumo',
        slots: ['9:30 p. m.', '11:00 p. m.'],
        lat: 16.7995,
        lng: -99.8475
      },
      meztizza: {
        id: 'meztizza',
        short: 'Meztizza',
        name: 'Meztizza Terraza Costera',
        cuisine: 'Mexicana contemporánea',
        rating: '4.4 (240+)',
        etaMin: 7,
        taxiFare: 95,
        comfortFare: 125,
        blackFare: 195,
        variant: 'hold',
        badgeIcon: 'shield',
        badgeText: 'MXN 0 hoy',
        slots: ['7:00 p. m.', '8:00 p. m.', '9:00 p. m.'],
        lat: 16.8224,
        lng: -99.8585
      },
      lavela: {
        id: 'lavela',
        short: 'La Vela',
        name: 'La Vela Camino Real Acapulco',
        cuisine: 'Mariscos · Pichilingue',
        rating: '4.1 (12)',
        etaMin: 12,
        taxiFare: 135,
        comfortFare: 165,
        blackFare: 250,
        variant: 'hold',
        badgeIcon: 'shield',
        badgeText: 'MXN 0 hoy',
        slots: ['7:00 p. m.', '8:30 p. m.', '10:00 p. m.'],
        lat: 16.8112,
        lng: -99.8518
      },
      marcos: {
        id: 'marcos',
        short: 'Marco\'s',
        name: 'Marco\'s Steakhouse & Raw Bar',
        cuisine: 'Cortes y Ostiones · Diamante',
        rating: 'Nuevo',
        etaMin: 6,
        taxiFare: 85,
        comfortFare: 115,
        blackFare: 185,
        variant: 'hold',
        badgeIcon: 'sparkles',
        badgeText: 'Nuevo · MXN 0',
        slots: ['7:30 p. m.', '9:00 p. m.'],
        lat: 16.7845,
        lng: -99.8112
      }
    };

    const TAXI_TIERS = [
      { id: 'taxi', icon: 'taxi', name: 'Taxi / HX', desc: '4 asientos · Rápido y directo', mult: 1.0 },
      { id: 'comfort', icon: 'car', name: 'HX Confort', desc: 'Cabina amplia y A/C personalizado', mult: 1.26 },
      { id: 'black', icon: 'sparkles', name: 'HX Black', desc: 'Ejecutivo ideal para cena formal', mult: 1.95 }
    ];

    const inviteParams = window.HypeServices.parseInvite(window.location.search);
    const urlParams = new URLSearchParams(window.location.search);
    const staffInviteParams = window.HXStaff
      ? window.HXStaff.parseInviteLocation(window.location.search, window.location.hash)
      : { token: '', code: '' };
    // URL única de la app: toda la navegación es interna; solo admin conserva su acceso separado.
    // Pantalla completa siempre (2026-12-15): laboratorio solo con ?lab=1.
    const IS_LAB = urlParams.get('lab') === '1';
    const IS_NATIVE = !IS_LAB;
    if (window.history?.replaceState) {
      const qs = IS_LAB
        ? '?lab=1' + (urlParams.get('admin') === '1' ? '&admin=1' : '')
        : '?native=1' + (urlParams.get('admin') === '1' ? '&admin=1' : '');
      window.history.replaceState(null, '', window.location.pathname + qs + window.location.hash);
    }
    const escHtml = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const F = window.HXFeatures;
    const S = window.HXStaff;
    function loadJson(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch (_) { return fallback; }
    }
    // Arranque resiliente (Pedro 2026-12-28): el estado guardado puede
    // traer piezas inválidas (null, string, objeto donde va arreglo).
    // Se valida por pieza al cargar: lo inválido se ignora, lo válido
    // (sesión, pases) se conserva y la app pinta igual.
    const isPlainObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
    function loadJsonObj(key) { const v = loadJson(key, {}); return isPlainObj(v) ? v : {}; }
    function cleanObjectList(v) { return (Array.isArray(v) ? v : []).filter(isPlainObj); }
    function saveJson(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
    }
    // Avisos en la app (Pedro 2026-12-27): interruptores por tipo en
    // Cuenta → Preferencias, persistentes en este dispositivo. Los
    // puntos naranjas no son notificaciones: son el error real de
    // guardado; apagar «Estado de guardado» quita el punto y la tarjeta
    // en Explorar/Wallet, pero la tarjeta con Reintentar sigue en Cuenta
    // para no ocultar un error real.
    const NOTICE_PREFS_KEY = 'hx_notice_prefs_v1';
    function noticePrefs() {
      const raw = loadJsonObj(NOTICE_PREFS_KEY);
      return { reservas: raw.reservas !== false, viajes: raw.viajes !== false,
        guardado: raw.guardado !== false };
    }
    function setNoticePref(key, on) {
      const prefs = noticePrefs(); prefs[key] = !!on;
      saveJson(NOTICE_PREFS_KEY, prefs);
      return prefs;
    }
    function funnelSessionId() {
      let id = '';
      try { id = localStorage.getItem('hx_funnel_session') || ''; } catch (_) {}
      if (!id) {
        id = 'ses-' + Math.random().toString(36).slice(2, 12);
        try { localStorage.setItem('hx_funnel_session', id); } catch (_) {}
      }
      return id;
    }
    function trackFunnel(type, data) {
      if (!F) return;
      const event = F.sanitizeFunnelEvent({
        ...(data || {}), type, sessionId: funnelSessionId(),
        accountUid: state.cloudUser ? state.cloudUser.uid : (state.session ? state.session.accountId : '')
      });
      if (!event) return;
      const events = cleanObjectList(loadJson('hx_funnel_events_v1', []));
      events.push(event);
      saveJson('hx_funnel_events_v1', events.slice(-500));
      if (state.cloudEnabled && state.cloudUser && window.HXCloud) {
        window.HXCloud.cloud.recordFunnelEvent(event);
      }
    }
    function cacheOfflineSnapshot() {
      saveJson('hx_offline_snapshot_v1', {
        at: new Date().toISOString(),
        registry: state.partnerRegistry,
        myTrips: state.myTrips || [], driverTrips: state.driverTrips || [],
        driverLocations: state.driverLocations || []
      });
    }
    function loadPartnerRegistry() {
      try {
        const raw = localStorage.getItem('hx_partner_registry_v3');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            // Por pieza: cuenta inválida fuera, cuenta válida normalizada.
            return parsed.filter(isPlainObj).map(acc => {
              try { return window.HypeServices.ensureAccountShape(acc); } catch (_) { return acc; }
            });
          }
        }
      } catch (_) {}
      return window.HypeServices.createRegistry(); // desde cero: sin cuentas demo
    }
    function loadSession() {
      // Sesión inválida se ignora en memoria (pinta como invitado) sin
      // borrar la clave: la nube puede restaurarla al iniciar sesión.
      try {
        const parsed = JSON.parse(localStorage.getItem('hx_session_v1') || 'null');
        return isPlainObj(parsed) && typeof parsed.accountId === 'string' && parsed.accountId
          ? parsed : null;
      } catch (_) { return null; }
    }
    function savePartnerRegistry(opts) {
      try { localStorage.setItem('hx_partner_registry_v3', JSON.stringify(state.partnerRegistry)); } catch (_) {}
      cacheOfflineSnapshot();
      if (typeof navigator !== 'undefined' && navigator.onLine === false) state.cloudStatus = 'sin-senal';
      // Con Firebase conectado, cada cambio se sube a la nube (debounce).
      // Solo se sube tras cargar la nube en esta sesión: un registro local
      // viejo nunca sobrescribe lo validado. Admin sube solo cuentas que
      // ya existen en nube (no copias locales viejas que Firestore rechaza
      // y cortaban el guardado de la aceptación).
      if (!(opts && opts.localOnly) && state.cloudEnabled && state.cloudUser && state.cloudReady && window.HXCloud) {
        window.HXCloud.cloud.queueSave(() =>
          window.HXCloud.accountsToSave(state.partnerRegistry, state.cloudUser.uid, state.cloudIsAdmin));
      }
    }
    function cloudStatusText() {
      if (!state.cloudEnabled) return 'Modo local: tus cambios viven en este dispositivo. Falta conectar Firebase para verlos en cualquier lugar.';
      if (!state.cloudUser) return 'Nube activa: inicia sesión y tus cambios se conservan en cualquier dispositivo.';
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return F.connectionLabel('sin-senal');
      if (state.cloudReadStatus === 'error-lectura') return F.connectionLabel('error-lectura');
      return F.connectionLabel(state.cloudStatus);
    }
    // Aviso de nube (Pedro 2026-12-26): nunca como tarjeta sobre el mapa
    // al iniciar. En Explorar solo un punto discreto en el avatar; la
    // tarjeta completa, sin truncar y con Reintentar, vive en Cuenta y
    // Wallet. El error real no se oculta: el punto permanece hasta que
    // el guardado se confirme, aunque la tarjeta se oculte en la sesión.
    function cloudHasIssue() {
      return state.cloudStatus === 'error-guardado'
        || state.cloudReadStatus === 'error-lectura'
        || (typeof navigator !== 'undefined' && navigator.onLine === false);
    }
    function cloudStatusHtml(context) {
      const isError = cloudHasIssue();
      // Con «Estado de guardado» apagado no hay tarjeta fuera de Cuenta.
      if (isError && context !== 'cuenta' && !noticePrefs().guardado) return '';
      if (!isError && !state.cloudNotice) return '';
      if (isError && state.cloudBannerDismissed) return '';
      const retry = (state.cloudStatus === 'error-guardado' || state.cloudReadStatus === 'error-lectura')
        ? '<button type="button" data-cloud-retry class="hx-notice-btn lg-pill-active">Reintentar</button>' : '';
      const dismiss = isError
        ? '<button type="button" data-cloud-dismiss class="hx-notice-x lg-fab" aria-label="Ocultar aviso">×</button>' : '';
      return `<div class="hx-cloud-card lg-float-card" role="status"><span class="hx-cloud-dot-inline" aria-hidden="true"></span><span class="hx-cloud-text">${escHtml(cloudStatusText())}${state.cloudNotice ? ' ' + escHtml(state.cloudNotice) : ''}</span>${retry}${dismiss}</div>`;
    }
    async function retryCloudSave() {
      if (state.cloudStatus === 'error-guardado' && window.HXCloud && window.HXCloud.cloud.retrySave) {
        const res = await window.HXCloud.cloud.retrySave();
        state.cloudStatus = res.ok ? 'guardado' : (navigator.onLine === false ? 'sin-senal' : 'error-guardado');
      }
      // Error de lectura: Reintentar vuelve a suscribir las escuchas en
      // vivo. El aviso se limpia solo cuando llega la primera lectura
      // buena; si Firestore vuelve a rechazar, el punto regresa.
      if (state.cloudReadStatus === 'error-lectura') {
        state.cloudBannerDismissed = false;
        subscribeDriverLocationsLive();
        const acc = currentAccount();
        if (acc) setupTripSubscriptions(acc);
      }
      renderAfterPhone();
    }
    async function cloudSignOut() {
      await stopDriverMode();
      if (state.cloudEnabled && window.HXCloud) { try { await window.HXCloud.cloud.signOut(); } catch (_) {} }
      state.cloudUser = null; state.cloudIsAdmin = false;
      state.staffMemberships = []; state.staffShell = false;
      state.staffInvites = []; state.staffOwnerMemberships = [];
      state.staffAccessLoaded = false; state.fleetAssignment = null;
    }
    // Modo conductor HYPE TAXI: en línea comparte ubicación en tiempo real
    // (watchPosition). Pública solo con línea movilidad ACTIVE; en revisión
    // se prepara sin mostrarse. Al salir o cerrar sesión deja de compartir.
    let driverWatchId = null;
    let driverLastPublish = 0;
    function driverLineOf(acc) {
      return acc && acc.lines ? acc.lines['movilidad'] || null : null;
    }
    function driverServiceTypeOf(acc) {
      if (state.fleetAssignment && state.fleetAssignment.role === 'conductor-flotilla') {
        return state.fleetAssignment.serviceType || 'HYPE GO';
      }
      const svc = (acc && acc.services || []).find(s => s.categoryId === 'movilidad'
        && ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'].includes(s.type));
      return svc ? svc.type : 'HYPE GO';
    }
    function hasDriverAccess(acc) {
      return !!(acc && (driverLineOf(acc)
        || (typeof driverStaffMembership === 'function' && driverStaffMembership())
        || (state.fleetAssignment && state.fleetAssignment.role === 'conductor-flotilla'
            && state.fleetAssignment.active !== false && state.fleetAssignment.status !== 'paused'
            && state.fleetAssignment.status !== 'revoked')));
    }
    function isFleetWorkerOnly(acc) {
      return !!(((typeof driverStaffMembership === 'function' && driverStaffMembership())
          || (state.fleetAssignment && state.fleetAssignment.role === 'conductor-flotilla'
              && state.fleetAssignment.active !== false))
        && !(acc && (Object.keys(acc.lines || {}).length || (acc.services || []).length)));
    }
    function driverFareFor(acc, serviceType) {
      const type = serviceType || driverServiceTypeOf(acc);
      const own = (acc && acc.services || []).find(s => s.categoryId === 'movilidad'
        && s.type === type && s.status === 'ACTIVE' && Number(s.price) > 0);
      if (own) return Number(own.price);
      if (state.fleetAssignment && state.fleetAssignment.ownerUid) {
        const owner = state.partnerRegistry.find(a => a.id === state.fleetAssignment.ownerUid);
        const svc = (owner && owner.services || []).find(s => s.categoryId === 'movilidad'
          && s.type === type && s.status === 'ACTIVE' && Number(s.price) > 0);
        if (svc) return Number(svc.price);
      }
      return null;
    }
    function taxiFareForRequest(selectedDriver) {
      const cards = window.HypeServices.publicServiceCards(state.partnerRegistry)
        .filter(c => c.categoryId === 'movilidad' && c.type === state.taxiType && Number(c.reportPrice) > 0);
      const card = selectedDriver
        ? cards.find(c => c.ownerId === selectedDriver.uid || c.ownerId === selectedDriver.fleetOwnerUid)
        : (cards.length === 1 ? cards[0] : null);
      return card ? Number(card.reportPrice) : null;
    }
    function fareBreakdownHtml(fare, compact) {
      const b = F.taxiFareBreakdown(fare);
      if (b.fare == null) {
        return `<div class="lg-fab rounded-2xl p-3 space-y-1"><div class="font-bold">Precio por confirmar</div><div class="lg-muted">Todavía no hay una tarifa real publicada para este viaje. No se inventa un precio: el conductor debe confirmarla antes de iniciar.</div></div>`;
      }
      return `<div class="lg-fab rounded-2xl p-3 space-y-1">
        <div class="flex justify-between gap-2"><span>Tarifa del conductor</span><strong>${moneyMXN(b.fare)}</strong></div>
        <div class="flex justify-between gap-2"><span>Comisión Hype 5%</span><strong>${moneyMXN(b.commissionAmount)}</strong></div>
        <div class="flex justify-between gap-2 font-bold"><span>Precio final</span><strong>${moneyMXN(b.finalPrice)}</strong></div>
        ${compact ? '' : '<div class="lg-muted">El conductor recibe íntegra su tarifa; la comisión se suma encima.</div>'}
      </div>`;
    }
    async function publishDriverPosition(acc, coords) {
      state.driverCoords = coords;
      if (!state.cloudEnabled || !state.cloudUser || !window.HXCloud) return;
      const line = driverLineOf(acc);
      try {
        const fleet = state.fleetAssignment;
        await window.HXCloud.cloud.publishDriverLocation({
          name: acc.name || 'Conductor HYPE TAXI',
          serviceType: driverServiceTypeOf(acc),
          lat: coords.lat, lng: coords.lng,
          publicVisible: (!!line && line.status === 'ACTIVE')
            || !!(fleet && fleet.role === 'conductor-flotilla' && fleet.active !== false),
          fleetOwnerUid: fleet ? fleet.ownerUid || '' : '',
          unitId: fleet ? fleet.unitId || '' : (acc.driverProfile && acc.driverProfile.unitId) || '',
          vehicle: fleet ? fleet.vehicle || '' : (acc.driverProfile && acc.driverProfile.vehicle) || '',
          plates: fleet ? fleet.plates || '' : (acc.driverProfile && acc.driverProfile.plates) || ''
        });
      } catch (_) { state.driverError = 'No se pudo publicar tu ubicación. Revisa tu conexión.'; }
      const active = driverActiveTrip();
      if (active && ['EN_CAMINO', 'LLEGO', 'EN_VIAJE'].includes(active.status)) {
        window.HXCloud.cloud.publishTripLocation(active.id, coords);
      }
    }
    function startDriverMode(acc) {
      if (!navigator.geolocation) {
        state.driverError = 'Este dispositivo no permite compartir ubicación.';
        renderAfterPhone(); return;
      }
      state.driverError = '';
      state.driverOnline = true;
      renderAfterPhone();
      driverWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          const now = Date.now();
          state.driverCoords = coords;
          if (now - driverLastPublish >= 4000) {
            driverLastPublish = now;
            publishDriverPosition(acc, coords);
          }
          if (state.screen === 'partner-dashboard') renderAfterPhone();
        },
        (err) => {
          state.driverOnline = false;
          if (driverWatchId !== null) { navigator.geolocation.clearWatch(driverWatchId); driverWatchId = null; }
          state.driverError = err && err.code === 1
            ? 'Permiso de ubicación denegado. Actívalo en los ajustes del navegador para ponerte en línea.'
            : 'No se pudo obtener tu ubicación. Revisa el GPS e inténtalo de nuevo.';
          if (state.cloudEnabled && window.HXCloud) window.HXCloud.cloud.setDriverOffline();
          renderAfterPhone();
        },
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
    }
    async function stopDriverMode() {
      if (driverWatchId !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(driverWatchId);
        driverWatchId = null;
      }
      const wasOnline = state.driverOnline;
      state.driverOnline = false;
      state.driverCoords = null;
      if (wasOnline && state.cloudEnabled && window.HXCloud) {
        await window.HXCloud.cloud.setDriverOffline();
      }
    }

    // Viaje HYPE TAXI en tiempo real: solicitud en nube, notificación al
    // conductor en línea y taxi en camino visible para el explorador.
    let tripUnsubs = [];
    let driverLocUnsub = null;
    function subscribeDriverLocationsLive() {
      if (driverLocUnsub) { try { driverLocUnsub(); } catch (_) {} driverLocUnsub = null; }
      if (!state.cloudEnabled || !window.HXCloud) return;
      driverLocUnsub = window.HXCloud.cloud.subscribeDriverLocations((rows) => {
        state.driverLocations = rows;
        if (state.screen === 'home') renderAfterPhone();
      });
    }
    let knownDriverTripIds = new Set();
    const TRIP_ACTIVE = ['SOLICITADO', 'EN_CAMINO', 'LLEGO', 'EN_VIAJE'];
    function myActiveTrip() {
      return (Array.isArray(state.myTrips) ? state.myTrips : []).find(t => t && TRIP_ACTIVE.includes(t.status)) || null;
    }
    function driverActiveTrip() {
      const uid = state.cloudUser && state.cloudUser.uid;
      return (Array.isArray(state.driverTrips) ? state.driverTrips : []).find(t => t && t.driverUid === uid
        && ['EN_CAMINO', 'LLEGO', 'EN_VIAJE'].includes(t.status)) || null;
    }
    function tripStatusLabel(t) { return F.tripStatusLabel(t && t.status); }
    function ensureTripPass(trip) {
      // Pase QR en HYPE WALLET al aceptar, una sola vez por viaje.
      if (!trip || !trip.driverUid || trip.status === 'CANCELADO') return;
      const acc = currentAccount();
      if (!acc || acc.id !== trip.explorerUid) return;
      if ((acc.passes || []).some(p => p.tripId === trip.id)) return;
      const fare = F.taxiFareBreakdown(trip.fare);
      const res = window.HypeServices.createPass(state.partnerRegistry, acc.id, {
        id: 'trip:' + trip.id, ownerId: trip.driverUid,
        name: 'HYPE TAXI · ' + trip.serviceType, type: trip.serviceType,
        categoryId: 'movilidad', categoryTitle: 'HYPE TAXI', unit: 'viaje',
        schedule: trip.originText + ' → ' + trip.destText,
        status: 'ACTIVE', price: fare.finalPrice, finalPrice: fare.finalPrice,
        reportPrice: fare.fare, commissionPct: 5, commissionAmount: fare.commissionAmount
      }, { paymentMethod: 'efectivo', folio: trip.passFolio || undefined,
        decisionStatus: 'aceptada', tripId: trip.id });
      if (res.ok) { res.pass.tripId = trip.id; savePartnerRegistry(); }
    }
    function setupTripSubscriptions(acc) {
      tripUnsubs.forEach(u => { try { u(); } catch (_) {} });
      tripUnsubs = [];
      knownDriverTripIds = new Set();
      if (!state.cloudEnabled || !window.HXCloud || !state.cloudUser) return;
      const cloud = window.HXCloud.cloud;
      tripUnsubs.push(cloud.subscribeMyTrips((rows) => {
        const before = JSON.stringify(state.myTrips);
        state.myTrips = rows;
        rows.forEach(ensureTripPass);
        cacheOfflineSnapshot();
        if (JSON.stringify(rows) !== before && ['home', 'account', 'partner-dashboard'].includes(state.screen)) renderAfterPhone();
      }));
      if (cloud.subscribeMyPasses) tripUnsubs.push(cloud.subscribeMyPasses((rows) => {
        const account = currentAccount();
        if (account) {
          account.passes = window.HXCloud.mergePasses(account.passes || [], rows, account.id);
          savePartnerRegistry();
          if (['home', 'account'].includes(state.screen)) renderAfterPhone();
        }
      }));
      if (cloud.subscribeIssuedPasses) tripUnsubs.push(cloud.subscribeIssuedPasses((rows) => {
        syncIssuedIntoRegistry(state.cloudUser.uid, rows);
        const pending = rows.filter(pass => pass.decisionStatus === 'pendiente');
        if (pending.length) state.dashNotice = 'Tienes ' + pending.length + ' reserva(s) pendiente(s) de aceptación.';
        cacheOfflineSnapshot();
        if (state.screen === 'partner-dashboard') renderAfterPhone();
      }));
      if (acc && hasDriverAccess(acc)) {
        tripUnsubs.push(cloud.subscribeDriverTrips(driverServiceTypeOf(acc), (rows) => {
          const fresh = rows.filter(t => t.status === 'SOLICITADO'
            && !(t.rejectedBy || []).includes(state.cloudUser.uid)
            && !knownDriverTripIds.has(t.id));
          rows.forEach(t => knownDriverTripIds.add(t.id));
          state.driverTrips = rows;
          if (fresh.length && state.driverOnline) {
            state.tripNotice = 'Nueva solicitud de viaje ' + fresh[0].serviceType + ': '
              + fresh[0].originText + ' → ' + fresh[0].destText;
            state.driverSection = 'conductor';
          }
          cacheOfflineSnapshot();
          if (state.screen === 'partner-dashboard' || state.screen === 'home') renderAfterPhone();
        }));
      }
    }
    async function requestTaxiTrip() {
      const acc = currentAccount();
      if (!acc || !state.taxiDest.trim() || state.tripBusy) return;
      if (!state.cloudEnabled || !state.cloudUser || !window.HXCloud) {
        state.taxiConfirmed = true; state.taxiMarking = ''; renderAfterPhone(); return;
      }
      state.tripBusy = true; renderAfterPhone();
      try {
        const selected = window.HypeServices.driverPins(state.driverLocations)
          .find(d => d.id === state.selectedDriverId);
        const fare = taxiFareForRequest(selected);
        const trip = window.HypeServices.buildTripRequest({
          explorerUid: state.cloudUser.uid, explorerName: acc.name,
          serviceType: state.taxiType, fare,
          originText: state.taxiOrigin.trim() || 'Mi ubicación',
          destText: state.taxiDest.trim(),
          originCoords: state.taxiOriginCoords || (state.usingLiveGps ? state.userCoords : null),
          destCoords: state.taxiDestCoords,
          people: state.taxiPeople,
          requestedDriverUid: selected ? selected.uid : ''
        });
        const res = await window.HXCloud.cloud.createTrip(trip);
        if (!res.ok) throw new Error('create');
        state.quickTaxiSheet = false; state.taxiMarking = '';
        trackFunnel('reserva', { categoryId: 'movilidad', serviceId: state.taxiType });
        state.tripNotice = selected
          ? 'Solicitud enviada a ' + selected.name + '.'
          : 'Solicitud enviada a conductores ' + state.taxiType + ' en línea.';
      } catch (_) {
        state.tripNotice = 'No se pudo enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.';
      } finally {
        state.tripBusy = false; renderAfterPhone();
      }
    }
    // Botón del panel admin que regresa al mapa: entra como la cuenta de
    // explorador única de Pedro. Si aún no existe, lleva a crearla con
    // nombre y correo precargados; la contraseña la escribe él.
    const ADMIN_EXPLORER = { name: 'Pedro Maximiliano Salgado Tenorio', email: 'es3373261@gmail.com' };
    function adminReturnToExplorer() {
      const existing = state.partnerRegistry.find(a => !a._cloudPartial
        && String(a.email || '').toLowerCase() === ADMIN_EXPLORER.email);
      if (existing && (!state.cloudEnabled
          || (state.cloudUser && state.cloudUser.uid === existing.id))) {
        state.session = { accountId: existing.id };
        saveSession();
        state.accountMode = 'explorador';
        state.authIntent = null;
        setScreen('home');
        return;
      }
      state.authPrefill = { ...ADMIN_EXPLORER };
      state.authIntent = 'explorer';
      if (existing && state.cloudEnabled) {
        // La cuenta existe pero la sesión nube es otra: iniciar sesión como él.
        state.authTab = 'login';
        state.authMessage = 'Inicia sesión con tu cuenta de explorador para entrar al mapa liberado.';
      } else {
        state.authTab = 'register';
        state.authMessage = 'Crea tu cuenta de explorador: nombre y correo ya están precargados, solo escribe tu contraseña.';
      }
      setScreen('auth');
    }
    function saveSession() {
      try {
        if (state.session) localStorage.setItem('hx_session_v1', JSON.stringify(state.session));
        else localStorage.removeItem('hx_session_v1');
      } catch (_) {}
    }
    async function hashPassword(password) {
      const data = new TextEncoder().encode('hx-prototype:' + password);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    function roleSuitcaseClass() {
      const acc = state.partnerRegistry.find(x => x.id === state.session?.accountId);
      if (!acc) return '';
      return (Object.keys(acc.lines).length || state.accountMode === 'aliado') ? 'maleta-aliado' : '';
    }
    const state = {
      screen: (staffInviteParams.token || staffInviteParams.code) ? 'staff-invite'
        : urlParams.get('admin') === '1' ? 'admin-review'
        : ['auth','partner-interview','partner-dashboard'].includes(urlParams.get('screen')) ? urlParams.get('screen')
        : ['aliado', 'staff'].includes(inviteParams.role) ? 'onboarding' : 'home',
      partnerRegistry: loadPartnerRegistry(),
      session: loadSession(),
      authTab: 'register',
      authMessage: '',
      authIntent: null,
      legalDoc: null,
      termsChecked: false,
      marketingChecked: false, // 'terminos' | 'privacidad' | 'contrato-aliado' // 'ally' | 'dashboard' | 'interview' | 'explorer'
      interviewMessage: '',
      interviewStep: null, interviewFurthest: 0, interviewEditReturn: null, chatScrollBottom: false, interviewAdding: false,
      menuDraft: { name: '', desc: '', price: '', category: 'Platos fuertes', photo: '' }, editingMenuId: '', menuError: '', menuNotice: '',
      menuOcr: { status: 'idle', progress: 0, items: [], message: '' },
      selectedOffer: null,
      mode: 'after',
      glassTheme: (() => { try { return localStorage.getItem('hx_glass_theme') === 'day' ? 'day' : 'night'; } catch (_) { return 'night'; } })(),
      nativeMode: IS_NATIVE,
      cloudEnabled: !!window.HX_CLOUD_ENABLED,
      cloudUser: null,
      cloudIsAdmin: false,
      cloudStatus: window.HX_CLOUD_ENABLED ? 'conectando' : 'local',
      cloudReadStatus: 'ok', // 'error-lectura' si una escucha en vivo es rechazada
      cloudBannerDismissed: false,
      liveDismissedFolio: '',
      cloudReady: false, // true solo tras cargar la nube: sin eso no se sube nada
      cloudNotice: '',
      modeMenuOpen: false,
      notificationsOpen: false,
      // El modo de Cuenta se conserva entre recargas (Pedro 2027-01-01:
      // su cuenta especial debe seguir en Administrador al volver).
      // ?admin=1 marca Administrador; sin sesión admin no otorga nada,
      // hxCurrentModeId y el perfil exigen cloudIsAdmin.
      accountViewMode: urlParams.get('admin') === '1' ? 'Administrador'
        : (() => { try { return localStorage.getItem('hx_account_view_mode') || null; } catch (_) { return null; } })(),
      selectedMapPinId: '',
      driverOnline: false,
      driverError: '',
      driverCoords: null,
      driverLocations: [],
      selectedDriverId: '',
      myTrips: cleanObjectList(loadJsonObj('hx_offline_snapshot_v1').myTrips),
      driverTrips: cleanObjectList(loadJsonObj('hx_offline_snapshot_v1').driverTrips),
      tripNotice: '', tripBusy: false,
      fleetAssignment: null, driverSection: 'conductor', driverShell: false,
      driverQrCameraOpen: false, driverQrMessage: '', driverQrManual: '',
      completedTripId: '', auraResults: [], auraQuery: '',
      modeHintDismissed: (() => { try { return localStorage.getItem('hx_mode_hint_dismissed') === '1'; } catch (_) { return false; } })(),
      staffRole: 'staff-escaneo', staffServiceType: 'HYPE GO',
      staffScopeKey: 'all',
      staffDraft: { name: '', contact: '', unitId: '', vehicle: '', plates: '' },
      staffInvites: [], staffOwnerMemberships: [], staffAccessLoaded: false,
      staffAccessLoading: false, staffBusy: false, staffConfirmAction: '',
      staffInviteToken: staffInviteParams.token || '', staffInviteCode: staffInviteParams.code || '',
      staffInvitePreview: null, staffInviteLoading: false, staffInviteMessage: '',
      staffMemberships: [], staffShell: false, activeStaffMembershipId: '',
      notificationNotice: '', funnelCloudEvents: [], repeatPending: false,
      picker: null,
      authPrefill: null,
      adminSection: 'pendientes',
      adminQuery: '',
      adminPeriod: 'mes',
      adminCategory: 'todas',
      adminZone: 'todas',
      adminSelectedKey: '',
      adminAlertFilter: 'todas',
      adminReadAlerts: [],
      adminNotice: '',
      adminReasonKey: '',
      adminReasonAction: '',
      adminEvidence: null,
      adminFocus: null,
      adminFilterOpen: '',
      adminAuraOpen: false, adminAuraDraft: '', adminAuraMessages: [],
      adminReviewedToday: 0, adminWhatsAppUrl: '', adminWhatsAppText: '',

      userCoords: null,
      usingLiveGps: false,
      selectedPinId: 'cello',
      hxDrawerOpen: false,
      pinCardMinimized: false,
      hxWhenMode: 'Ahora',
      quickTaxiSheet: false,
      selectedCategory: 'mesas-clubes',
      mobilityTab: 'directo',
      auraOpen: false,
      auraDraft: '',
      collabAuraOpen: false,
      collabAuraDraft: '',
      collabAuraMessages: [],
      dashFocus: '',
      auraMessages: [{ from: 'aura', text: 'Soy Aura. Dime qué plan buscas y te propongo opciones del catálogo Hype.' }],
      searchFeedback: '',
      accountMode: inviteParams.role === 'aliado' || inviteParams.role === 'staff' ? 'aliado' : 'explorador',
      onboardingStep: inviteParams.category ? 2 : 1,
      partnerDraft: window.HypeServices.createPartnerDraft(inviteParams),
      onboardingErrors: [],
      onboardingSubmitted: false,

      guests: 2,
      dateLabel: 'Hoy, 29 nov',
      selectedDay: 29,
      showFullCalendar: false,
      showDateModal: false,
      detailTab: 'reservas',
      promoIndex: 0,
      promoDismissed: false,
      accountCompact: false,

      paymentVariant: 'prepay',
      prepayPerGuest: 500,
      holdPerGuest: 250,
      prepayAccepted: true,

      profileAllergies: [],
      checkedBookingProfileAllergies: [],
      allergyScope: 'owner_and_guests',
      guestAllergies: ['Sin lactosa'],

      restaurant: 'Cello at Banyan Tree',
      timeSlot: '11:00 p. m.',
      editingSlot: false,
      showHelpSheet: false,
      timerSec: 290,
      timerExpired: false,

      // Flujo unificado 2026-12-15
      intent: '',
      walletOpen: false,
      walletTab: 'proximos',
      walletContracted: true,
      walletExpandedFolio: '',
      walletDetailFolio: '', reviewStars: {}, reviewNotice: '',
      walletTearingFolio: '',
      walletPassSeen: {},
      selectedServiceOption: 'Restaurantes',
      cfFlippedId: '', cfSlide: 0, cfHints: false, cfOverlay: '', cfCatFade: false,
      cfBooking: { date: 'Hoy', time: '11:00', people: 2, camastros: 1, nights: 1,
        allergies: [], level: 'Principiante', zone: 'General', tableId: '', unitId: '', unitFilter: 'Todos' },
      pendingBooking: null,
      homeNav: 'Servicios',
      exploreFace: 'map', // 'map' | 'hypeview' — deslizar ↔ en Explorar
      taxiOrigin: '',
      taxiDest: '',
      taxiType: 'HYPE GO',
      byproMode: 'punto',
      byproVehicle: 'Suburban',
      byproItinerary: '',
      byproPickup: '',
      byproReturn: '',
      taxiPeople: 2,
      taxiPeopleOpen: false,
      taxiConfirmed: false,
      taxiMarking: '',
      taxiOriginPin: null,
      taxiOriginCoords: null,
      taxiDestCoords: null,
      taxiDestPin: null,
      profileOpen: false,
      allergyOtherOpen: false,
      guestPhoto: '',
      accountNotice: '',
      draftCategory: 'mar-tours',
      draftType: 'Yates',
      draftFields: { name: '', desc: '', price: '', unit: 'por persona', from: '09:00', to: '18:00', open24: false, detail: '', cap: '', zone: '', lat: '', lng: '' },
      draftBoardingPoints: [
        { id: 'boarding-1', label: '', name: '', zone: '', lat: null, lng: null },
        { id: 'boarding-2', label: '', name: '', zone: '', lat: null, lng: null }
      ],
      draftBoardingActive: 'boarding-1',
      interviewBoardingActive: 'boarding-1',
      draftDays: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
      draftMedia: [],
      draftSpot: { tableBookingEnabled: false, tableCounts: {}, tableCapacity: 4, unitCounts: {} },
      editingServiceId: '',
      draftError: '',
      dashNotice: '',
      scanResult: null,
      checkoutStep: 'form',
      dashModule: '',
      showServiceForm: false,
      staffNotice: '',
      payMethod: 'efectivo',
      pendingReserveCardId: '',
      pendingBoardingPointId: '',
      checkoutPayMethod: 'tarjeta',
      checkoutPassFolios: [],
      returnToCheckout: false,
      checkoutIntent: null,
      taxiTimingMode: 'scheduled',
      selectedTaxiTier: 'taxi',
      includeReturnTaxi: true,
      taxiDecision: 'pending'
    };


    const H = window.HypeServices;
    function currentAccount() {
      const acc = state.partnerRegistry.find(a => a && a.id === state.session?.accountId);
      return acc ? H.ensureAccountShape(acc) : null;
    }
    function moneyMXN(n) {
      return n == null ? 'Precio por confirmar' : '$' + Number(n).toLocaleString('es-MX') + ' MXN';
    }
    // Checkout es una intención explícita y temporal del explorador, nunca
    // una pantalla de respaldo. Staff/admin/colaborador/conductor la cancelan
    // para que una reserva anterior no reaparezca al configurar equipo.
    function clearCheckoutIntent() {
      state.returnToCheckout = false;
      state.checkoutIntent = null;
      state.pendingReserveCardId = '';
      state.pendingBoardingPointId = '';
      state.repeatPending = false;
    }
    function beginCheckoutIntent(source, extra) {
      const now = Date.now();
      state.checkoutIntent = {
        id: 'checkout-' + now.toString(36) + '-' + Math.random().toString(36).slice(2, 9),
        source: source || 'reserva',
        accountId: state.session?.accountId || '',
        createdAt: now,
        expiresAt: now + 10 * 60 * 1000,
        ...(extra || {})
      };
      state.returnToCheckout = true;
      return state.checkoutIntent;
    }
    function hasValidCheckoutIntent() {
      const intent = state.checkoutIntent;
      const accountId = state.session?.accountId || '';
      if (!state.returnToCheckout || !intent || Number(intent.expiresAt) <= Date.now()
          || (intent.accountId && accountId && intent.accountId !== accountId)) {
        clearCheckoutIntent();
        return false;
      }
      return true;
    }
    function consumeCheckoutIntent() {
      if (!hasValidCheckoutIntent()) return null;
      const intent = state.checkoutIntent;
      clearCheckoutIntent();
      return intent;
    }
    function openCheckout(source) {
      beginCheckoutIntent(source || 'reserva-explicita');
      state.checkoutStep = 'form';
      setScreen('checkout');
    }
    function resumeCheckoutIntent() {
      const intent = consumeCheckoutIntent();
      if (!intent) return false;
      if (intent.cardId) {
        state.pendingReserveCardId = intent.cardId;
        state.pendingBoardingPointId = intent.boardingPointId || '';
        state.hxDrawerOpen = false;
        state.quickTaxiSheet = false;
        state.walletOpen = false;
        setScreen('home');
        return true;
      }
      state.checkoutIntent = { ...intent, accountId: state.session?.accountId || intent.accountId || '' };
      state.returnToCheckout = true;
      state.checkoutStep = 'form';
      setScreen('checkout');
      return true;
    }

    function hxStatusLabel(status) { return F.statusLabel(status); }
    function modeHintHtml() {
      if (state.screen !== 'account') return '';
      const hint = F.modeHint(hxAccountModes(), state.modeHintDismissed);
      if (!hint) return '';
      return `<div class="hx-mode-hint lg-float-island" role="status">
        <span class="flex-1"><strong>${escHtml(hint.title)}</strong>${escHtml(hint.text)}</span>
        <button type="button" data-mode-hint-dismiss class="lg-pill-active">Entendido</button>
      </div>`;
    }
    // ===== Staff: invitaciones compartibles, membresías y espacio propio =====
    function staffSecrets() { return loadJsonObj('hx_staff_invite_secrets_v1'); }
    function saveStaffSecret(inviteId, secret) {
      const all = staffSecrets();
      if (secret) all[inviteId] = secret; else delete all[inviteId];
      saveJson('hx_staff_invite_secrets_v1', all);
    }
    function activeStaffMemberships() {
      return (state.staffMemberships || []).filter(m => m.status === 'active' && m.active !== false);
    }
    function scanStaffMembership() {
      return activeStaffMemberships().find(m => m.role === 'staff-escaneo') || null;
    }
    function driverStaffMembership() {
      return activeStaffMemberships().find(m => m.role === 'conductor-flotilla') || null;
    }
    function blockedStaffMembership() {
      return (state.staffMemberships || []).find(m => m.status === 'paused' || m.status === 'revoked') || null;
    }
    function staffBusinessName(acc) {
      if (!acc) return 'Colaborador Hype';
      for (const line of Object.values(acc.lines || {})) {
        const a = line.answers || {};
        if (a.serviceName || a.businessName || a.brand) return a.serviceName || a.businessName || a.brand;
      }
      const svc = (acc.services || [])[0];
      return (svc && svc.name) || acc.name || 'Colaborador Hype';
    }
    function staffScopeOptions(acc) {
      const options = [{ key: 'all', label: 'Todos mis servicios', scopeType: 'all', categoryId: '', categoryTitle: '', serviceId: '', serviceName: '' }];
      const seenCategories = new Set();
      for (const line of Object.values((acc && acc.lines) || {})) {
        const cat = H.SERVICE_CATEGORIES.find(c => c.id === line.categoryId);
        if (!cat || seenCategories.has(cat.id)) continue;
        seenCategories.add(cat.id);
        options.push({ key: 'category:' + cat.id, label: 'Línea: ' + cat.title,
          scopeType: 'category', categoryId: cat.id, categoryTitle: cat.title, serviceId: '', serviceName: '' });
      }
      for (const svc of (acc && acc.services) || []) {
        const cat = H.SERVICE_CATEGORIES.find(c => c.id === svc.categoryId);
        if (!seenCategories.has(svc.categoryId) && cat) {
          seenCategories.add(svc.categoryId);
          options.push({ key: 'category:' + cat.id, label: 'Línea: ' + cat.title,
            scopeType: 'category', categoryId: cat.id, categoryTitle: cat.title, serviceId: '', serviceName: '' });
        }
        options.push({ key: 'service:' + svc.id, label: 'Servicio: ' + svc.name,
          scopeType: 'service', categoryId: svc.categoryId,
          categoryTitle: cat ? cat.title : svc.categoryId,
          serviceId: svc.id, serviceName: svc.name });
      }
      return options;
    }
    function selectedStaffScope(acc) {
      const options = staffScopeOptions(acc);
      return options.find(o => o.key === state.staffScopeKey) || options[0];
    }
    function staffDateLabel(value) {
      const ms = typeof value === 'number' ? value : Date.parse(value || '');
      if (!ms || !Number.isFinite(ms)) return '';
      return new Date(ms).toLocaleString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    }
    function staffStatusChip(status) {
      const label = S.statusLabel(status);
      const cls = status === 'active' || status === 'accepted' ? 'is-active'
        : status === 'pending' ? 'is-review' : 'is-paused';
      return `<span class="hx-status ${cls}">${label}</span>`;
    }
    async function loadOwnerStaffAccess(force) {
      if (!state.cloudEnabled || !state.cloudUser || !window.HXCloud) return;
      if (state.staffAccessLoading || (state.staffAccessLoaded && !force)) return;
      state.staffAccessLoading = true;
      try {
        const data = await window.HXCloud.cloud.loadOwnerStaffAccess(state.cloudUser.uid);
        state.staffInvites = data.invites || [];
        state.staffOwnerMemberships = data.memberships || [];
        const acc = currentAccount();
        if (acc) {
          acc.staffMemberships = state.staffOwnerMemberships;
          acc._staffMembershipsLoaded = true;
        }
        state.staffAccessLoaded = true;
      } catch (_) {
        state.staffNotice = 'No se pudieron cargar las invitaciones staff. Revisa tu conexión y toca Actualizar.';
      } finally {
        state.staffAccessLoading = false;
        if (state.screen === 'partner-dashboard' && state.dashModule === 'staff') renderAfterPhone();
      }
    }
    async function loadMyStaffAccess(account) {
      state.staffMemberships = [];
      if (!state.cloudEnabled || !state.cloudUser || !window.HXCloud) return;
      const cloud = window.HXCloud.cloud;
      try { state.staffMemberships = await cloud.loadMyStaffMemberships(); } catch (_) {}
      let assignment = null;
      try { assignment = await cloud.loadFleetAssignment((account && account.email) || state.cloudUser.email); } catch (_) {}
      // Compatibilidad: staff agregado antes por correo reclama su acceso
      // con su propia cuenta; queda vinculado a uid sin perder el registro.
      if (assignment && assignment.active !== false && assignment.status !== 'paused' && assignment.status !== 'revoked'
          && !state.staffMemberships.some(m => m.ownerUid === assignment.ownerUid && m.status === 'active')) {
        try {
          const claimed = await cloud.claimLegacyStaffAssignment(assignment);
          if (claimed && claimed.ok && claimed.membership) {
            state.staffMemberships = [claimed.membership, ...state.staffMemberships];
          }
        } catch (_) {}
      }
      const driver = driverStaffMembership();
      if (driver) {
        state.fleetAssignment = {
          id: driver.staffEmail, ownerUid: driver.ownerUid, ownerName: driver.ownerName,
          businessName: driver.businessName, email: driver.staffEmail,
          name: driver.staffName, role: driver.role, scopeType: driver.scopeType,
          categoryId: driver.categoryId, serviceId: driver.serviceId,
          serviceType: driver.serviceType, unitId: driver.unitId,
          vehicle: driver.vehicle, plates: driver.plates,
          active: true, status: 'active', membershipId: driver.id
        };
      } else if (assignment && assignment.role === 'conductor-flotilla') {
        state.fleetAssignment = assignment;
      } else {
        state.fleetAssignment = assignment && assignment.role === 'conductor-flotilla' ? assignment : null;
      }
    }
    function openStaffSpace(membership) {
      clearCheckoutIntent();
      const target = membership || scanStaffMembership() || blockedStaffMembership();
      state.staffShell = true;
      state.driverShell = false;
      state.activeStaffMembershipId = target ? target.id : '';
      state.accountMode = 'staff';
      if (target && target.status === 'active') {
        window.HXCloud && window.HXCloud.cloud.touchStaffAccess(target);
      }
      setScreen('staff-space');
    }
    function openDriverStaffSpace() {
      clearCheckoutIntent();
      const driver = driverStaffMembership();
      if (driver) {
        state.fleetAssignment = {
          id: driver.staffEmail, ownerUid: driver.ownerUid, email: driver.staffEmail,
          name: driver.staffName, role: driver.role, serviceType: driver.serviceType,
          unitId: driver.unitId, vehicle: driver.vehicle, plates: driver.plates,
          active: true, status: 'active', membershipId: driver.id
        };
        window.HXCloud && window.HXCloud.cloud.touchStaffAccess(driver);
      }
      state.staffShell = false;
      state.driverShell = true;
      state.driverSection = 'conductor';
      state.dashModule = 'conductor';
      state.accountMode = 'aliado';
      setupTripSubscriptions(currentAccount());
      setScreen('partner-dashboard');
    }
    async function loadStaffInvitePreview() {
      if (!state.cloudEnabled || !window.HXCloud || state.staffInviteLoading) return;
      if (!state.staffInviteToken && !state.staffInviteCode) return;
      state.staffInviteLoading = true;
      try {
        state.staffInvitePreview = state.staffInviteToken
          ? await window.HXCloud.cloud.loadStaffInviteByToken(state.staffInviteToken)
          : await window.HXCloud.cloud.loadStaffInviteByCode(state.staffInviteCode);
        if (!state.staffInvitePreview) {
          state.staffInviteMessage = 'No encontramos esa invitación. Revisa el enlace o el código, o pide uno nuevo al dueño.';
        }
      } catch (_) {
        state.staffInviteMessage = 'No se pudo cargar la invitación. Revisa tu conexión e inténtalo de nuevo.';
      } finally {
        state.staffInviteLoading = false;
        if (state.screen === 'staff-invite') renderAfterPhone();
      }
    }
    async function acceptStaffInviteUi() {
      clearCheckoutIntent();
      const invite = state.staffInvitePreview;
      if (!invite || state.staffBusy) return;
      if (!state.cloudUser) {
        state.authIntent = 'staff-invite';
        state.authTab = 'register';
        state.authMessage = 'Identifícate con tu propia cuenta. Al terminar volverás a esta invitación.';
        setScreen('auth');
        return;
      }
      state.staffBusy = true;
      state.staffInviteMessage = 'Vinculando la invitación a tu cuenta…';
      renderAfterPhone();
      try {
        const acc = currentAccount();
        const res = await window.HXCloud.cloud.acceptStaffInvite(invite.id, {
          staffName: (acc && acc.name) || state.cloudUser.displayName || ''
        });
        if (!res.ok) {
          state.staffInviteMessage = res.error || 'No se pudo aceptar la invitación.';
          await loadStaffInvitePreview();
          return;
        }
        state.staffMemberships = [res.membership,
          ...(state.staffMemberships || []).filter(m => m.id !== res.membership.id)];
        state.staffInvitePreview = { ...invite, status: 'accepted', acceptedUid: state.cloudUser.uid };
        state.staffInviteToken = '';
        state.staffInviteCode = '';
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + '?native=1');
        }
        state.staffInviteMessage = 'Invitación aceptada. Tu acceso quedó vinculado a tu cuenta.';
        if (res.membership.role === 'conductor-flotilla') openDriverStaffSpace();
        else openStaffSpace(res.membership);
      } catch (_) {
        state.staffInviteMessage = 'No se pudo aceptar. Si la invitación es para otro correo, entra con esa cuenta; si venció o fue revocada, pide un enlace nuevo.';
      } finally {
        state.staffBusy = false;
        if (state.screen === 'staff-invite') renderAfterPhone();
      }
    }
    function staffInviteShareData(invite) {
      const secret = staffSecrets()[invite.id] || {};
      const link = secret.token
        ? S.inviteLink(window.location.origin + window.location.pathname + '?native=1', secret.token)
        : '';
      const code = secret.code || '';
      const contact = invite.privateData || {};
      const text = link && code ? S.shareText(invite, link, code) : '';
      return { secret, link, code, contact, text };
    }
    async function copyText(text, successMessage) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          area.remove();
        }
        state.staffNotice = successMessage;
      } catch (_) {
        state.staffNotice = 'No se pudo copiar automáticamente. Mantén presionado el enlace para copiarlo.';
      }
      renderAfterPhone();
    }
    async function shareStaffInvite(invite) {
      const data = staffInviteShareData(invite);
      if (!data.link) {
        state.staffNotice = 'Este enlace se creó en otro dispositivo. Toca Regenerar para crear uno nuevo aquí.';
        renderAfterPhone(); return;
      }
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Invitación staff HYPE XPERIENCE', text: data.text, url: data.link });
          state.staffNotice = 'Invitación compartida.';
        } catch (_) {
          state.staffNotice = 'Compartir se canceló. Puedes copiar el enlace o enviarlo por WhatsApp.';
        }
        renderAfterPhone();
      } else {
        await copyText(data.text, 'Enlace copiado. Pégalo donde quieras compartirlo.');
      }
    }
    function staffScanCardHtml(context) {
      const membership = context === 'staff' ? scanStaffMembership() : null;
      const blocked = context === 'staff' && !membership;
      return `<div class="lg-float-card rounded-3xl p-4 space-y-3 hx-staff-scan-card">
        <div class="font-bold text-sm inline-flex items-center gap-2">${ic('scan', 'w-5 h-5')}Escanear pase QR</div>
        ${membership ? `<div class="lg-muted">Alcance: <strong>${escHtml(S.scopeLabel(membership))}</strong> · ${escHtml(membership.businessName || membership.ownerName || 'Colaborador Hype')}</div>` : ''}
        ${state.scanResult ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="status">${escHtml(state.scanResult.text)}</div>` : ''}
        <video id="scan-video" class="hidden w-full rounded-2xl" playsinline muted></video>
        <button type="button" id="scan-camera" ${blocked ? 'disabled' : ''} class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold inline-flex items-center justify-center gap-2">${ic('camera', 'w-4 h-4')}Abrir cámara</button>
        <div class="flex gap-2">
          <input id="scan-code" ${blocked ? 'disabled' : ''} class="flex-1 min-w-0 lg-fab rounded-full px-4 py-3 outline-none font-semibold" placeholder="O escribe el folio HX-XXXXXX" autocomplete="off" />
          <button type="button" id="scan-verify" ${blocked ? 'disabled' : ''} class="hx-staff-action px-5 py-3 rounded-full lg-fab font-bold shrink-0">Verificar</button>
        </div>
        <div class="lg-muted">Un pase usado no puede volver a entrar. No verás precios ni ingresos.</div>
      </div>`;
    }
    function bindStaffScan(box) {
      if (!box) return;
      // El contenedor persiste y su innerHTML se reemplaza en cada render:
      // se marca cada control actual, no el contenedor, para que los
      // botones nuevos siempre queden enlazados.
      let scanStream = box._hxScanStream || null;
      const stopScan = () => {
        if (scanStream) { scanStream.getTracks().forEach(t => t.stop()); scanStream = null; box._hxScanStream = null; }
        const v = document.getElementById('scan-video');
        if (v) { v.classList.add('hidden'); v.srcObject = null; }
      };
      const verifyScan = async (code) => {
        const cleanCode = String(code || '').trim();
        if (!cleanCode) {
          state.scanResult = { ok: false, text: 'Escribe o escanea el folio del pase.' };
          renderAfterPhone(); return;
        }
        if (state.cloudEnabled && state.cloudUser && window.HXCloud) {
          try {
            const res = await window.HXCloud.cloud.fetchAndMarkPassUsed(cleanCode);
            if (res.ok) {
              H.verifyPass(state.partnerRegistry, cleanCode);
              savePartnerRegistry();
              state.scanResult = { ok: true, text: 'Acceso verificado. ' + res.pass.name + ' · ' + res.pass.type + ' · ' + res.pass.folio + '. El pase quedó marcado como usado.' };
            } else if (res.reason === 'used') {
              state.scanResult = { ok: false, text: 'Este pase ya fue usado. ' + res.pass.name + ' · ' + res.pass.folio + '. No se permite un segundo acceso.' };
            } else if (res.reason === 'pending') {
              state.scanResult = { ok: false, text: 'Reserva pendiente de aceptación. Todavía no da acceso.' };
            } else if (res.reason === 'cancelled') {
              state.scanResult = { ok: false, text: 'Pase cancelado o rechazado. No da acceso.' };
            } else {
              state.scanResult = { ok: false, text: 'Pase no válido para tu alcance o folio inexistente.' };
            }
            stopScan(); renderAfterPhone(); return;
          } catch (_) {
            state.scanResult = { ok: false, text: 'No se pudo verificar en la nube. Puede estar fuera de tu alcance, tu acceso puede estar pausado o no hay conexión.' };
            stopScan(); renderAfterPhone(); return;
          }
        }
        const res = H.verifyPass(state.partnerRegistry, cleanCode);
        state.scanResult = res.ok
          ? { ok: true, text: 'Acceso verificado. ' + res.pass.name + ' · ' + res.pass.type + ' · ' + res.pass.folio + '. El pase quedó marcado como usado.' }
          : res.reason === 'used'
            ? { ok: false, text: 'Este pase ya fue usado. No se permite un segundo acceso.' }
            : { ok: false, text: 'Pase no válido. Ese folio no existe en HYPE WALLET.' };
        if (res.ok) savePartnerRegistry();
        stopScan(); renderAfterPhone();
      };
      const verifyBtn = box.querySelector('#scan-verify');
      if (verifyBtn && !verifyBtn.dataset.hxStaffScanBound) {
        verifyBtn.dataset.hxStaffScanBound = '1';
        verifyBtn.addEventListener('click', () => verifyScan(box.querySelector('#scan-code')?.value || ''));
      }
      const codeInput = box.querySelector('#scan-code');
      if (codeInput && !codeInput.dataset.hxStaffScanBound) {
        codeInput.dataset.hxStaffScanBound = '1';
        codeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') verifyScan(e.target.value); });
      }
      const cameraBtn = box.querySelector('#scan-camera');
      if (cameraBtn && !cameraBtn.dataset.hxStaffScanBound) {
        cameraBtn.dataset.hxStaffScanBound = '1';
        cameraBtn.addEventListener('click', async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          state.scanResult = { ok: false, text: 'Cámara no disponible aquí. Escribe el folio del pase para verificar el acceso.' };
          renderAfterPhone(); return;
        }
        try {
          scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          box._hxScanStream = scanStream;
          const v = document.getElementById('scan-video');
          if (!v) return;
          v.classList.remove('hidden');
          v.srcObject = scanStream;
          await v.play();
          state.scanResult = { ok: true, text: 'Cámara abierta. Apunta al QR del HYPE WALLET del explorador.' };
          const resultEl = box.querySelector('.hx-staff-scan-card [role="status"]');
          if (!resultEl) renderAfterPhone();
          if ('BarcodeDetector' in window) {
            const detector = new BarcodeDetector({ formats: ['qr_code'] });
            let tries = 0;
            const timer = setInterval(async () => {
              if (!scanStream || ++tries > 75) { clearInterval(timer); return; }
              try {
                const codes = await detector.detect(v);
                if (codes && codes.length) { clearInterval(timer); verifyScan(codes[0].rawValue); }
              } catch (_) {}
            }, 400);
          }
        } catch (_) {
          state.scanResult = { ok: false, text: 'No se pudo abrir la cámara. Revisa el permiso o escribe el folio del pase.' };
          renderAfterPhone();
        }
        });
      }
    }

    function hxBottomNavHtml(items, active) {
      return `<nav class="hx-bottom-nav" aria-label="Navegación principal">${items.map(item => `
        <button type="button" data-hx-nav="${item.id}" class="hx-bottom-nav-btn ${(item._active || active === item.id) ? 'is-active' : ''}"
          aria-label="${escHtml(item.label)}" title="${escHtml(item.label)}" aria-current="${(item._active || active === item.id) ? 'page' : 'false'}">
          ${ic(item.icon, 'w-5 h-5')}<span class="hx-nav-label">${escHtml(item.label)}</span>
          ${item.badge ? `<span class="hx-nav-badge">${item.badge}</span>` : ''}
        </button>`).join('')}</nav>`;
    }
    // Claro/oscuro vive solo en Cuenta/perfil (Apariencia), igual que
    // Cerrar sesión. Ningún encabezado lo ofrece.
    function hxCurrentModeId() {
      if (state.cloudIsAdmin && (state.screen === 'admin-review' || state.accountViewMode === 'Administrador')) return 'admin';
      if (state.screen === 'staff-space' || state.accountViewMode === 'Staff') return 'staff';
      if ((state.screen === 'partner-dashboard' && state.driverShell) || state.accountViewMode === 'Conductor') return 'driver';
      if ((['partner-dashboard', 'partner-interview'].includes(state.screen) && !state.driverShell)
          || state.accountViewMode === 'Colaborador') return 'collaborator';
      return 'explorer';
    }
    function setAccountViewMode(label) {
      state.accountViewMode = label;
      try { localStorage.setItem('hx_account_view_mode', label); } catch (_) {}
    }
    function hxAccountModes() {
      const acc = currentAccount();
      const current = hxCurrentModeId();
      if (state.cloudIsAdmin) {
        return [
          { id: 'explorer', label: 'Explorador', active: current === 'explorer' },
          { id: 'admin', label: 'Administrador', active: current === 'admin' }
        ];
      }
      const isCollab = acc && (Object.keys(acc.lines || {}).length > 0 || (acc.services || []).length > 0);
      const modes = [{ id: 'explorer', label: 'Explorador', active: current === 'explorer' }];
      if (isCollab) modes.push({ id: 'collaborator', label: 'Colaborador', active: current === 'collaborator' });
      if ((state.staffMemberships || []).length) modes.push({ id: 'staff', label: 'Staff', active: current === 'staff' });
      if (hasDriverAccess(acc)) modes.push({ id: 'driver', label: 'Conductor', active: current === 'driver' });
      return modes.length > 1 ? modes : [];
    }
    // Pedro 2026-12-21: cambiar modo vive SOLO en Cuenta/perfil. Nunca sobre
    // el mapa, hojas de navegación, Servicios, Taxi, Wallet, Reservas,
    // colaborador, conductor, staff ni administrador.
    function hxModeSwitchHtml() {
      if (state.screen !== 'account') return '';
      const modes = hxAccountModes();
      if (!modes.length) return '';
      const active = modes.find(m => m.active) || modes[0];
      const menu = state.modeMenuOpen ? `
        <div class="hx-profile-menu hx-mode-menu is-right" role="menu" aria-label="Cambiar modo de cuenta">
          <div class="hx-mode-menu-title">Cambiar modo</div>
          ${modes.map(m => `<button type="button" data-profile-mode="${m.id}"
            class="hx-profile-menu-item ${m.active ? 'is-active' : ''}" role="menuitem"
            aria-current="${m.active ? 'true' : 'false'}">
            <span>${escHtml(m.label)}</span>${m.active ? ic('check', 'w-4 h-4') : ''}
          </button>`).join('')}
        </div>` : '';
      return `<span class="hx-mode-switch-wrap is-right">
        <button type="button" data-hx-mode-switch class="hx-mode-switch-btn"
          aria-haspopup="menu" aria-expanded="${state.modeMenuOpen}"
          aria-label="Modo actual: ${escHtml(active.label)}. Cambiar modo">
          <span>${escHtml(active.label)}</span>
        </button>
        ${menu}
      </span>`;
    }
    function hxProfileHtml(btnClass) {
      const acc = currentAccount();
      const inner = state.screen === 'admin-review' && state.cloudIsAdmin ? 'A'
        : acc && acc.profile && acc.profile.photo ? `<img src="${escHtml(acc.profile.photo)}" alt="" />`
        : acc ? `<span class="hx-avatar-initials">${escHtml(String(acc.name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'HX')}</span>`
        : ic('user', 'w-4 h-4');
      // Pedro 2026-12-28: el punto ámbar ya no vive suelto en el avatar;
      // vive con conteo en la campana de notificaciones.
      return `<span class="hx-profile-wrap">
        <button type="button" data-hx-profile class="${btnClass || 'hx-avatar'} hx-profile-avatar"
          title="Cuenta" aria-label="Cuenta">${inner}</button>
      </span>`;
    }
    // Centro de notificaciones (Pedro 2026-12-28): campana con conteo y
    // panel con todo lo accionable en un solo lugar. Respeta los
    // interruptores de avisos; el error de guardado siempre queda en
    // Cuenta con Reintentar aunque «Estado de guardado» esté apagado.
    // Modo Administrador activo (no solo cuenta autorizada): el detalle
    // técnico y el perfil One By Pro viven en ese modo; en Explorador la
    // misma cuenta ve la app como explorador (Pedro 2027-01-01).
    function isAdminModeActive() {
      return !!(state.cloudIsAdmin
        && (state.accountViewMode === 'Administrador' || state.screen === 'admin-review'));
    }
    // Toast admin temporal (video Pedro 2027-01-01): el aviso de
    // comisión guardada quedaba fijo en todas las secciones. Ahora
    // se cierra solo, tiene botón cerrar y no sobrevive navegación.
    function clearAdminNotice() {
      state.adminNotice = '';
      state.adminNoticeShown = '';
      if (state.adminNoticeTimer) { clearTimeout(state.adminNoticeTimer); state.adminNoticeTimer = null; }
    }
    function adminToastHtml() {
      if (!state.adminNotice) return '';
      if (state.adminNoticeShown !== state.adminNotice) {
        state.adminNoticeShown = state.adminNotice;
        if (state.adminNoticeTimer) clearTimeout(state.adminNoticeTimer);
        state.adminNoticeTimer = setTimeout(() => {
          state.adminNotice = ''; state.adminNoticeShown = '';
          if (state.screen === 'admin-review') renderAfterPhone();
        }, 4500);
      }
      return `<div class="hx-admin-toast" role="status"><span>${escHtml(state.adminNotice)}</span>`
        + '<button type="button" data-admin-notice-close aria-label="Cerrar aviso">×</button></div>';
    }
    function hxNotifications(context) {
      const prefs = noticePrefs();
      const items = [];
      const acc = currentAccount();
      if (cloudHasIssue() && (context === 'cuenta' || prefs.guardado)) {
        items.push({ id: 'guardado', kind: 'guardado', icon: 'alert', title: 'Estado de guardado',
          text: cloudStatusText() + (state.cloudNotice ? ' ' + state.cloudNotice : ''),
          action: (state.cloudStatus === 'error-guardado' || state.cloudReadStatus === 'error-lectura')
            ? '<button type="button" data-cloud-retry class="hx-notice-btn lg-pill-active">Reintentar</button>' : '' });
      }
      if (acc) {
        const live = F.liveReservation(acc.passes || [], state.myTrips || []);
        if (live && live.kind === 'reserva' && prefs.reservas && state.liveDismissedFolio !== live.pass.folio) {
          items.push({ id: 'reserva:' + live.pass.folio, kind: 'reserva', icon: 'calendar', title: F.passStatusLabel(live.pass),
            text: live.pass.name + ' · ' + live.pass.folio,
            action: '<button type="button" data-live-open="wallet" class="hx-notice-btn lg-pill-active">Ver pase</button>',
            dismiss: `<button type="button" data-live-dismiss="${escHtml(live.pass.folio)}" class="hx-notice-x lg-fab" aria-label="Ocultar aviso">×</button>` });
        }
        if (live && live.kind === 'viaje' && prefs.viajes) {
          items.push({ id: 'viaje:' + live.trip.id, kind: 'viaje', icon: 'taxi', title: F.tripStatusLabel(live.trip.status),
            text: live.trip.serviceType + ' · ' + live.trip.originText + ' → ' + live.trip.destText,
            action: '<button type="button" data-live-open="taxi" class="hx-notice-btn lg-pill-active">Ver viaje</button>' });
        }
        const completed = (Array.isArray(state.myTrips) ? state.myTrips : []).find(t => t && t.status === 'COMPLETADO' && !t.driverRatingByExplorer);
        if (completed && prefs.viajes && !(live && live.kind === 'viaje')) {
          items.push({ id: 'viaje-completado:' + completed.id, kind: 'viaje', icon: 'taxi', title: 'Viaje completado',
            text: 'Califica a tu conductor cuando quieras.',
            action: '<button type="button" data-live-open="wallet" class="hx-notice-btn lg-pill-active">Ver pase</button>' });
        }
      }
      if (acc && (acc.dataRequests || []).some(r => r && r.status === 'pendiente')) {
        const openReq = acc.dataRequests.filter(r => r && r.status === 'pendiente');
        items.push({ id: 'datos-requeridos', kind: 'datos', icon: 'alert',
          title: 'One By Pro te pide datos',
          text: openReq.map(r => (r.missing || []).join(', ')).filter(Boolean).join(' · ') || 'Completa tu ficha para publicar.',
          action: '<button type="button" data-notif-data-request class="hx-notice-btn lg-pill-active">Completar ahora</button>' });
      }
      if (state.cloudIsAdmin) {
        const pending = window.HypeServices.adminAlerts(state.partnerRegistry, {}).length;
        if (pending) items.push({ id: 'admin-pendientes', kind: 'admin', icon: 'bell',
          title: pending + (pending === 1 ? ' pendiente' : ' pendientes') + ' de One By Pro',
          text: 'Decisiones, evidencia u horarios por rectificar.',
          action: '<button type="button" data-notif-admin class="hx-notice-btn lg-pill-active">Revisar</button>' });
      }
      // Conteo estable (Pedro 2026-12-28): el mismo aviso no cuenta dos
      // veces. notificationNotice y tripNotice pueden traer el mismo
      // texto (mensaje push) y eso hacía saltar la campana 2→3→2 entre
      // renders. Se deduplica por texto normalizado y el mensaje
      // técnico de configuración (VAPID) solo lo ve admin, una vez.
      const seenNotice = new Set(items.map(n => String(n.text || '').trim().toLowerCase()));
      [['accountNotice', state.accountNotice], ['notificationNotice', state.notificationNotice],
       ['tripNotice', state.tripNotice]].forEach(([key, text]) => {
        const clean = String(text || '').trim();
        if (!clean) return;
        const isConfig = /vapid|firebase console/i.test(clean);
        // Técnico de configuración: solo en modo Administrador activo.
        // La cuenta autorizada en modo Explorador ve lenguaje llano.
        if (isConfig && !isAdminModeActive()) return;
        const dedupeKey = clean.toLowerCase();
        if (seenNotice.has(dedupeKey)) return;
        seenNotice.add(dedupeKey);
        items.push({ id: 'estado:' + dedupeKey, kind: 'estado', icon: 'bell',
          title: isConfig ? 'Configuración pendiente' : 'Aviso', text: clean,
          dismiss: `<button type="button" data-notif-dismiss="${key}" class="hx-notice-x lg-fab" aria-label="Descartar aviso">×</button>` });
      });
      // Conteo estable: un aviso, una identidad. El mismo aviso guardado
      // en dos campos o pintado en dos contextos cuenta una sola vez;
      // tocar interruptores no crea avisos nuevos (video 2027-01-01).
      const seenIds = new Set();
      return items.filter(n => {
        const key = n.id || (n.kind + ':' + String(n.title || '').trim().toLowerCase()
          + ':' + String(n.text || '').trim().toLowerCase());
        if (seenIds.has(key)) return false;
        seenIds.add(key);
        return true;
      });
    }
    function hxBellHtml(context) {
      const count = hxNotifications(context).length;
      const label = count ? `Notificaciones, ${count} ${count === 1 ? 'aviso' : 'avisos'}` : 'Notificaciones, sin avisos';
      return `<span class="hx-bell-wrap">
        <button type="button" data-hx-bell class="hx-bell-btn" aria-haspopup="true"
          aria-expanded="${state.notificationsOpen}" aria-label="${label}" title="${label}">${ic('bell', 'w-5 h-5')}</button>
        ${count ? `<span class="hx-bell-badge" aria-hidden="true">${count > 9 ? '9+' : count}</span>` : ''}
      </span>`;
    }
    function notificationsPanelHtml(context) {
      if (!state.notificationsOpen) return '';
      const items = hxNotifications(context);
      return `<section class="hx-notif-panel hx-notif-panel--${context} lg-float-card" aria-label="Notificaciones">
        <div class="hx-notif-head"><strong>Notificaciones</strong>
          <button type="button" data-notif-close class="hx-notice-x lg-fab" aria-label="Cerrar notificaciones">×</button></div>
        ${items.length ? items.map(n => `<div class="hx-notif-row" role="status">
          <span class="hx-notif-icon" aria-hidden="true">${ic(n.icon, 'w-4 h-4')}</span>
          <span class="hx-notif-body"><strong>${escHtml(n.title)}</strong><span>${escHtml(n.text)}</span></span>
          ${n.action || ''}${n.dismiss || ''}
        </div>`).join('')
        : '<div class="hx-notif-empty">Sin notificaciones por ahora.</div>'}
      </section>`;
    }
    function boardingPointsListHtml(points, opts) {
      const o = opts || {};
      const list = (points || []).filter(p => p && String(p.label || p.name || '').trim());
      if (!list.length) return '';
      return `<div class="hx-boarding-points" aria-label="Ubicaciones de abordaje">
        <div class="hx-boarding-title">${ic('anchor', 'w-4 h-4')}<span>${list.length > 1 ? 'Ubicaciones de abordaje' : 'Punto de abordaje'}</span></div>
        ${list.map((point, i) => `<div class="hx-boarding-point ${o.selectedId === point.id ? 'is-selected' : ''}">
          <span class="hx-boarding-number">${i + 1}</span>
          <span class="min-w-0"><strong>${escHtml(point.label || point.name)}</strong>${point.zone ? `<small>${escHtml(point.zone)}</small>` : ''}</span>
        </div>`).join('')}
      </div>`;
    }
    function hxNavItems() {
      const acc = currentAccount();
      if (state.screen === 'admin-review') {
        const pending = window.HypeServices.adminAlerts(state.partnerRegistry, {}).length;
        return { active: state.adminSection, items: [
          { id: 'admin:resumen', icon: 'chart', label: 'Resumen' },
          { id: 'admin:expediente', icon: 'doc', label: 'Expediente' },
          { id: 'admin:operacion', icon: 'trend', label: 'Operación' },
          { id: 'admin:corte', icon: 'receipt', label: 'Corte' },
          { id: 'admin:pendientes', icon: 'bell', label: 'Pendientes', badge: pending || '' }
        ].map(x => ({ ...x, activeId: x.id.slice(6) })) };
      }
      if (state.screen === 'partner-dashboard' && (state.driverShell || state.dashModule === 'conductor' || isFleetWorkerOnly(acc))) {
        return { active: state.driverSection || 'conductor', items: [
          { id: 'driver:conductor', icon: 'taxi', label: 'Conductor', activeId: 'conductor' },
          { id: 'driver:viajes', icon: 'calendar', label: 'Viajes', activeId: 'viajes' },
          { id: 'driver:ganancias', icon: 'trend', label: 'Ganancias', activeId: 'ganancias' },
          { id: 'driver:mis-datos', icon: 'user', label: 'Mis datos', activeId: 'mis-datos' }
        ] };
      }
      if (state.screen === 'partner-dashboard' || state.screen === 'partner-interview') {
        const items = [
          { id: 'collab:panel', icon: 'chart', label: 'Panel' },
          { id: 'collab:servicios', icon: 'grid', label: 'Servicios' },
          { id: 'collab:reservas', icon: 'calendar', label: 'Reservas' },
          { id: 'collab:ingresos', icon: 'trend', label: 'Ingresos' }
        ];
        if (acc && (acc.lines['mesas-clubes'] || acc.lines['playa-day-pass'])) items.push({ id: 'collab:menu', icon: 'utensils', label: 'Menú' });
        items.push({ id: 'collab:staff', icon: 'scan', label: 'Staff' });
        if (hasDriverAccess(acc)) items.push({ id: 'collab:conductor', icon: 'taxi', label: 'Conductor' });
        const active = state.screen === 'partner-interview' ? 'panel' : (state.dashModule || 'panel');
        return { active, items: items.map(x => ({ ...x, activeId: x.id.slice(7) })) };
      }
      if (state.screen === 'staff-invite') {
        return { active: 'invitacion', items: [
          { id: 'staff:invitacion', icon: 'users', label: 'Invitación', activeId: 'invitacion' },
          { id: 'staff:cuenta', icon: 'user', label: 'Cuenta', activeId: 'cuenta' },
          { id: 'staff:explorar', icon: 'pin', label: 'Explorar', activeId: 'explorar' }
        ] };
      }
      if (state.screen === 'staff-space') {
        return { active: 'escaneo', items: [
          { id: 'staff:escaneo', icon: 'scan', label: 'Escaneo', activeId: 'escaneo' },
          { id: 'staff:cuenta', icon: 'user', label: 'Cuenta', activeId: 'cuenta' },
          { id: 'staff:explorar', icon: 'pin', label: 'Explorar', activeId: 'explorar' }
        ] };
      }
      if (state.screen === 'auth') {
        return { active: state.legalDoc ? 'legal' : 'acceso', items: [
          { id: 'access:explorar', icon: 'pin', label: 'Explorar', activeId: 'explorar' },
          { id: 'access:acceso', icon: 'user', label: 'Acceso', activeId: 'acceso' },
          { id: 'access:legal', icon: 'doc', label: 'Legal', activeId: 'legal' }
        ] };
      }
      if (!acc) {
        return { active: state.screen === 'account' ? 'cuenta' : 'explorar', items: [
          { id: 'explorer:explorar', icon: 'pin', label: 'Explorar', activeId: 'explorar' },
          { id: 'explorer:servicios', icon: 'grid', label: 'Servicios', activeId: 'servicios' },
          { id: 'explorer:wallet', icon: 'wallet', label: 'Wallet', activeId: 'wallet' }
        ] };
      }
      let active = 'explorar';
      if (state.screen === 'account') active = 'cuenta';
      else if (state.screen === 'detail' || state.screen === 'checkout' || state.screen === 'ally-profile') active = 'servicios';
      else if (state.walletOpen) active = 'wallet';
      else if (state.quickTaxiSheet) active = 'taxi';
      else if (state.hxDrawerOpen) active = 'servicios';
      // Cuenta y Taxi no tienen destino en la barra: ningún destino se
      // marca activo (antes se fingía Explorar estando en Cuenta).
      return { active, items: [
        { id: 'explorer:explorar', icon: 'pin', label: 'Explorar', activeId: 'explorar' },
        { id: 'explorer:servicios', icon: 'grid', label: 'Servicios', activeId: 'servicios' },
        { id: 'explorer:wallet', icon: 'wallet', label: 'Wallet', activeId: 'wallet' }
      ] };
    }

    // Aura en modo colaborador: barra de chat sobre la navegación del
    // panel (sustituye el botón Aura de la barra). Ayuda a cargar y
    // completar servicios conversando y lleva a la sección exacta.
    function fillDraftFromService(svc) {
      state.draftCategory = svc.categoryId;
      state.draftType = svc.type;
      state.draftBoardingPoints = svc.categoryId === 'mar-tours'
        ? H.migrateBoardingPoints(svc) : H.migrateBoardingPoints([]);
      state.draftBoardingActive = H.isCompleteBoardingPoint(state.draftBoardingPoints[0])
        && !H.isCompleteBoardingPoint(state.draftBoardingPoints[1]) ? 'boarding-2' : 'boarding-1';
      state.draftFields = { name: svc.name, desc: svc.desc || '',
        price: svc.price > 0 ? String(svc.price) : '', unit: svc.unit,
        from: svc.from || '09:00', to: svc.to || '18:00', open24: !!svc.open24,
        detail: svc.detail || '', cap: svc.cap || '', zone: svc.zone || '',
        lat: svc.lat != null ? String(svc.lat) : '', lng: svc.lng != null ? String(svc.lng) : '',
        inclusions: (svc.inclusions || []).join(', '), cancellationPolicy: svc.cancellationPolicy || '' };
      state.draftSpot = { tableBookingEnabled: !!svc.tableBookingEnabled,
        tableCounts: { ...(svc.tableCounts || {}) }, tableCapacity: svc.tableCapacity || 4,
        unitCounts: { ...(svc.unitCounts || {}) } };
      state.draftDays = (svc.days || []).slice();
      state.draftMedia = (svc.media || []).slice();
      state.editingServiceId = svc.id;
      state.draftError = '';
    }
    function fillDraftFromLine(catId) {
      const acc = currentAccount();
      const line = acc && acc.lines[catId];
      const cat = H.SERVICE_CATEGORIES.find(c => c.id === catId);
      state.draftCategory = catId;
      state.draftType = cat ? cat.items[0] : state.draftType;
      state.draftBoardingPoints = catId === 'mar-tours'
        ? H.migrateBoardingPoints(line && line.answers) : H.migrateBoardingPoints([]);
      state.draftBoardingActive = H.isCompleteBoardingPoint(state.draftBoardingPoints[0])
        && !H.isCompleteBoardingPoint(state.draftBoardingPoints[1]) ? 'boarding-2' : 'boarding-1';
      state.draftFields = {
        name: (line && (line.answers.serviceName || line.answers.businessName || line.answers.brand)) || (acc && acc.name) || '',
        desc: '', price: '',
        unit: catId === 'mar-tours' ? 'por hora' : (H.COLLAB_SERVICE_CATEGORIES[catId] || {}).unit || 'por persona',
        from: '09:00', to: '18:00', open24: false,
        detail: state.draftBoardingPoints[0].label || (line && (line.answers.dock || line.answers.zone)) || '',
        cap: (line && line.answers.capacity) || '',
        zone: state.draftBoardingPoints[0].zone || (line && line.answers.zone) || '',
        lat: state.draftBoardingPoints[0].lat != null ? String(state.draftBoardingPoints[0].lat) : '',
        lng: state.draftBoardingPoints[0].lng != null ? String(state.draftBoardingPoints[0].lng) : '' };
      state.draftDays = H.WEEK_DAYS.slice();
      const cover = acc ? H.coverMedia(acc, catId) : null;
      state.draftMedia = cover ? [{ kind: 'image', src: cover.dataUrl, name: cover.name }] : [];
      state.editingServiceId = '';
      state.draftError = '';
    }
    function openCollabServiceForm(focus) {
      state.driverShell = false;
      state.dashModule = 'servicios';
      state.accountMode = 'aliado';
      state.showServiceForm = true;
      state.dashFocus = focus || '#draft-name';
      if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard');
      else renderAfterPhone();
    }
    function collabAuraAction(intent, text) {
      const acc = currentAccount();
      const marSvc = acc && acc.services.find(svc => svc.categoryId === 'mar-tours');
      const priceMatch = String(text || '').replace(/,/g, '').match(/\$?\s*(\d{3,6})(?:\.\d{1,2})?\s*(?:mxn|pesos)?/i);
      if (intent === 'embarcacion') {
        state.draftCategory = 'mar-tours';
        const cat = H.SERVICE_CATEGORIES.find(c => c.id === 'mar-tours');
        state.draftType = cat ? cat.items[0] : state.draftType;
        state.draftBoardingPoints = H.migrateBoardingPoints([]);
        state.draftBoardingActive = 'boarding-1';
        state.draftFields = { name: '', desc: '', price: '', unit: 'por hora', from: '09:00', to: '18:00',
          open24: false, detail: '', cap: '', zone: '', lat: '', lng: '' };
        state.draftDays = H.WEEK_DAYS.slice(); state.draftMedia = [];
        state.editingServiceId = ''; state.draftError = '';
        openCollabServiceForm('#draft-name');
        return 'Te abrí Agregar embarcación. Dime el nombre, la capacidad y el precio, o escríbelos en el formulario; puedes guardar el avance aunque falten los puntos de abordaje.';
      }
      if (intent === 'precio' || intent === 'abordaje') {
        if (marSvc) fillDraftFromService(marSvc); else fillDraftFromLine('mar-tours');
        if (intent === 'precio' && priceMatch) state.draftFields.price = priceMatch[1];
        openCollabServiceForm(intent === 'precio' ? '#draft-price' : '[data-draft-boarding-label="boarding-1"]');
        return intent === 'precio'
          ? (priceMatch ? 'Dejé el precio en $' + priceMatch[1] + ' MXN en el formulario. Revísalo y toca Guardar; si falta abordaje, el avance se conserva igual.'
            : 'Te llevé al precio a reportar. Escríbelo y guarda; el avance se conserva aunque falte completar el abordaje.')
          : 'Te llevé a las ubicaciones de abordaje. Nombra cada punto y marca su pin en el mapa; cada pin se guarda al marcarlo, aunque el segundo quede pendiente.';
      }
      if (intent === 'actividad' || intent === 'asientos') {
        state.driverShell = false; state.dashModule = 'servicios'; state.accountMode = 'aliado';
        state.showServiceForm = false;
        state.dashFocus = intent === 'actividad' ? '[data-act-name]' : '[data-seat-title]';
        if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard'); else renderAfterPhone();
        return marSvc
          ? (intent === 'actividad'
            ? 'En tu embarcación puedes agregar actividades como pesca deportiva o fondo de cristal, cada una con su precio. Te dejé en ese formulario.'
            : 'Te dejé en asientos por evento: título, fecha, cupo y precio por asiento, por ejemplo Año Nuevo con pirotecnia.')
          : 'Primero agrega tu embarcación en Servicios; después podrás sumarle actividades y asientos por evento.';
      }
      if (intent === 'entrevista') {
        state.collabAuraOpen = false;
        setScreen('partner-interview');
        return 'Te abrí la entrevista para agregar otra categoría.';
      }
      if (['falta','ingresos','menu','staff','reservas','media'].includes(intent)) {
        state.driverShell = false; state.accountMode = 'aliado';
        state.dashModule = intent === 'ingresos' ? 'ingresos' : intent === 'staff' ? 'staff'
          : intent === 'reservas' ? 'reservas' : intent === 'menu' ? 'menu' : 'servicios';
        if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard'); else renderAfterPhone();
        if (intent === 'falta') {
          const entries = H.adminEntries([acc || {}]);
          const first = entries[0];
          const check = first ? H.serviceDataChecklist(acc, first) : null;
          return check
            ? (check.complete ? 'Tu ficha está completa según la estructura (' + check.done + ' de ' + check.total + '). One By Pro decide la publicación.'
              : 'Te faltan ' + check.missing.length + ' de ' + check.total + ': ' + check.missing.join(', ') + '. Toca Completar en Servicios y te llevo al campo exacto.')
            : 'Agrega tu primer servicio y te digo qué falta según la estructura de su categoría.';
        }
        if (intent === 'ingresos') return 'En Ingresos ves ventas, comisión Hype y tu monto íntegro a recibir, solo desde pases reales. Sin ventas: cero honesto.';
        if (intent === 'menu') return 'En Menú subes la foto del menú impreso: lo transcribo tal cual, sin inventar platillos ni precios, y tú revisas antes de guardar.';
        if (intent === 'staff') return 'En Staff invitas por enlace, código o QR, 7 días un solo uso. Staff opera pases, no ve finanzas.';
        if (intent === 'reservas') return 'En Reservas aceptas o rechazas con motivo. Al aceptar nace el pase QR en el Wallet del explorador.';
        return 'En Servicios cargas fotos hasta 12 con conteo, pin y mapa de mesas solo si habilitas reserva por mesa. El video hoy vive solo en la sesión: Storage aún no persiste, no lo prometo guardado.';
      }
      // servicio genérico
      if (acc && Object.keys(acc.lines || {}).length) fillDraftFromLine(state.draftCategory || 'mar-tours');
      openCollabServiceForm('#draft-name');
      return 'Te abrí Agregar servicio con el módulo de su categoría. Cuéntame nombre, precio y horario, o captúralos en el formulario; el avance parcial se guarda.';
    }
    function collabAuraIntent(text) {
      const t = String(text || '').toLowerCase();
      if (/falta|publicar|ficha|complet/.test(t)) return 'falta';
      if (/vend|ingreso|corte|gan/.test(t)) return 'ingresos';
      if (/menu|menú|carta|platillo/.test(t)) return 'menu';
      if (/staff|mesero|invit|escan/.test(t)) return 'staff';
      if (/reserva/.test(t)) return 'reservas';
      if (/foto|video|mesa/.test(t)) return 'media';
      if (/embarcaci|lancha|yate|barco/.test(t) && /agreg|nueva|otra|registr/.test(t)) return 'embarcacion';
      if (/abordaje|embarque|muelle|malec|puerto marqu/.test(t)) return 'abordaje';
      if (/asiento|año nuevo|pirotecnia|evento/.test(t)) return 'asientos';
      if (/actividad|pesca|fondo de cristal|snorkel|buceo/.test(t)) return 'actividad';
      if (/precio|cobr|cuesta|\$|pesos/.test(t)) return 'precio';
      if (/categor|entrevista/.test(t)) return 'entrevista';
      if (/embarcaci|lancha|yate|barco/.test(t)) return 'embarcacion';
      return 'servicio';
    }
    function runCollabAura(text) {
      const query = String(text || '').trim();
      if (!query) { state.collabAuraOpen = true; renderAfterPhone(); return; }
      state.collabAuraOpen = true;
      state.collabAuraDraft = '';
      state.collabAuraMessages.push({ from: 'user', text: query });
      const reply = collabAuraAction(collabAuraIntent(query), query);
      const placeholder = { from: 'aura', text: reply };
      state.collabAuraMessages.push(placeholder);
      renderAfterPhone();
      // Gemini si está habilitado: enriquece la respuesta y extrae datos
      // al borrador abierto; ante fallo queda la guía del guion.
      const auraAI = window.HXAuraAI;
      if (auraAI && auraAI.conversationalStatus(window.HX_AURA_CONFIG).ready) {
        auraAI.askAura({ config: window.HX_AURA_CONFIG, mode: 'collaborator',
          categoryId: state.draftCategory, message: query,
          knownFields: { name: (currentAccount() || {}).name || '' }
        }).then(res => {
          if (res && res.ok) {
            const applied = (res.merged && res.merged.applied) || {};
            if (applied.price && !state.draftFields.price) state.draftFields.price = String(applied.price).replace(/[^0-9.]/g, '');
            if (applied.serviceName && !state.draftFields.name) state.draftFields.name = String(applied.serviceName);
            if (applied.capacity && !state.draftFields.cap) state.draftFields.cap = String(applied.capacity);
            placeholder.text = res.data.reply + ' ' + reply;
          }
          renderAfterPhone();
        }).catch(() => {});
      }
    }
    function collabAuraBarHtml() {
      if (state.screen !== 'partner-dashboard' || state.driverShell) return '';
      const quick = [['embarcacion', 'Agregar embarcación'], ['precio', 'Completar precio'],
        ['abordaje', 'Puntos de abordaje'], ['actividad', 'Agregar actividad'],
        ['asientos', 'Asientos por evento'], ['falta', '¿Qué me falta?'],
        ['menu', 'Menú por foto'], ['ingresos', 'Mis ingresos'], ['staff', 'Invitar staff']];
      return `<div class="hx-collab-aura">
        ${state.collabAuraOpen ? `<div class="lg-float-island rounded-3xl p-4 space-y-2.5 hx-collab-aura-card">
          <button type="button" id="collab-aura-close" class="absolute top-2 right-2 w-9 h-9 rounded-full lg-fab flex items-center justify-center" aria-label="Cerrar chat de Aura">${ic('close', 'w-4 h-4')}</button>
          <div class="font-bold text-base pr-10">Aura · tu panel</div>
          <p class="lg-muted">Te ayudo a cargar y completar tus servicios: embarcaciones, precio, puntos de abordaje, actividades y asientos por evento.</p>
          ${state.collabAuraMessages.slice(-4).map(m => `<div class="${m.from === 'aura' ? 'lg-float-card' : 'lg-pill-active'} rounded-2xl px-3 py-2 ${m.from === 'user' ? 'ml-10' : 'mr-6'}">${escHtml(m.text)}</div>`).join('')}
          <div class="flex flex-wrap gap-1.5">${quick.map(([id, label]) =>
            `<button type="button" data-collab-aura-action="${id}" class="lg-pill px-3 py-2 rounded-full font-semibold">${label}</button>`).join('')}</div>
        </div>` : ''}
        <div class="lg-float-island rounded-full p-1.5 flex items-center gap-2">
          <button type="button" id="collab-aura-symbol" class="aura-symbol-btn ${state.collabAuraOpen ? 'open' : ''}"
            aria-expanded="${state.collabAuraOpen}" aria-label="${state.collabAuraOpen ? 'Cerrar chat de Aura' : 'Abrir chat de Aura'}">${ic('sparkles', 'w-5 h-5')}</button>
          <input id="collab-aura-input" class="aura-search-input flex-1 min-w-0 bg-transparent outline-none font-semibold" type="search" autocomplete="off"
            placeholder="Cuéntale a Aura qué quieres cargar…" value="${escHtml(state.collabAuraDraft)}" aria-label="Mensaje para Aura" />
          <button type="button" id="collab-aura-send" class="lg-pill-active w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition" title="Enviar" aria-label="Enviar a Aura">${ic('search', 'w-4 h-4')}</button>
        </div>
      </div>`;
    }
    function adminAuraBarHtml() {
      if (state.screen !== 'admin-review' || !state.cloudIsAdmin) return '';
      const quick = ['¿Quién falta por decidir?', 'Resume el corte', '¿Qué fichas están incompletas?', '¿Reservas esperando?', '¿Conductores en línea?'];
      return `<div class="hx-collab-aura hx-admin-aura">
        ${state.adminAuraOpen ? `<div class="lg-float-island rounded-3xl p-4 space-y-2.5 hx-collab-aura-card">
          <button type="button" id="admin-aura-close" class="absolute top-2 right-2 w-9 h-9 rounded-full lg-fab flex items-center justify-center" aria-label="Cerrar Aura Administrador">${ic('close', 'w-4 h-4')}</button>
          <div class="font-bold text-base pr-10">Aura · Administrador</div>
          <p class="lg-muted">Responde solo desde datos reales del panel. Nunca decide por ti ni inventa cifras.</p>
          ${state.adminAuraMessages.slice(-4).map(m => `<div class="${m.from === 'aura' ? 'lg-float-card' : 'lg-pill-active'} rounded-2xl px-3 py-2 ${m.from === 'user' ? 'ml-10' : 'mr-6'}">${escHtml(m.text)}${m.action ? `<div class="pt-1.5"><button type="button" data-admin-aura-go="${escHtml(m.action)}" data-admin-aura-key="${escHtml(m.entryKey || '')}" class="lg-pill px-3 py-1.5 rounded-full font-bold">Abrir</button></div>` : ''}</div>`).join('')}
          <div class="flex flex-wrap gap-1.5">${quick.map(q =>
            `<button type="button" data-admin-aura-quick="${escHtml(q)}" class="lg-pill px-3 py-2 rounded-full font-semibold">${escHtml(q)}</button>`).join('')}</div>
        </div>` : ''}
        <div class="lg-float-island rounded-full p-1.5 flex items-center gap-2">
          <button type="button" id="admin-aura-symbol" class="aura-symbol-btn ${state.adminAuraOpen ? 'open' : ''}"
            aria-expanded="${state.adminAuraOpen}" aria-label="${state.adminAuraOpen ? 'Cerrar Aura Administrador' : 'Abrir Aura Administrador'}">${ic('sparkles', 'w-5 h-5')}</button>
          <input id="admin-aura-input" class="aura-search-input flex-1 min-w-0 bg-transparent outline-none font-semibold" type="search" autocomplete="off"
            placeholder="Pregúntale a Aura con tus palabras…" value="${escHtml(state.adminAuraDraft)}" aria-label="Mensaje para Aura Administrador" />
          <button type="button" id="admin-aura-send" class="lg-pill-active w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition" title="Enviar" aria-label="Enviar a Aura Administrador">${ic('search', 'w-4 h-4')}</button>
        </div>
      </div>`;
    }
    function runAdminAura(text) {
      const query = String(text || '').trim();
      if (!query) { state.adminAuraOpen = true; renderAfterPhone(); return; }
      state.adminAuraOpen = true; state.adminAuraDraft = '';
      state.adminAuraMessages.push({ from: 'user', text: query });
      const ans = H.adminAuraAnswer(state.partnerRegistry, query, { period: state.adminPeriod, filters: { query: state.adminQuery, category: state.adminCategory, zone: state.adminZone } });
      state.adminAuraMessages.push({ from: 'aura', text: ans.text, action: ans.action, entryKey: ans.entryKey || '' });
      renderAfterPhone();
    }
    function hxChromeHtml() {
      const nav = hxNavItems();
      const items = nav.items.map(item => ({ ...item, id: item.id }));
      // hxBottomNavHtml compara contra activeId cuando existe.
      return `<div class="hx-bottom-nav-wrap">${adminAuraBarHtml()}${collabAuraBarHtml()}${hxBottomNavHtml(items.map(item => ({ ...item, _active: nav.active === item.activeId })), '__none__')}</div>`;
    }
    function hxGoNav(id) {
      const [mode, dest] = String(id).split(':');
      if (['admin', 'staff', 'driver', 'collab'].includes(mode)) clearCheckoutIntent();
      state.auraOpen = false;
      state.collabAuraOpen = false;
      state.modeMenuOpen = false;
      if (mode === 'admin') {
        clearAdminNotice();
        state.adminSection = dest;
        if (state.screen !== 'admin-review') setScreen('admin-review'); else renderAfterPhone();
        return;
      }
      if (mode === 'staff') {
        if (dest === 'cuenta') { setAccountViewMode('Staff'); state.staffShell = false; setScreen('account'); return; }
        if (dest === 'explorar') { state.staffShell = false; state.driverShell = false; setScreen('home'); return; }
        if (dest === 'invitacion') { setScreen('staff-invite'); return; }
        openStaffSpace();
        return;
      }
      if (mode === 'driver') {
        state.staffShell = false;
        state.driverShell = true;
        state.driverSection = dest;
        state.dashModule = 'conductor';
        state.accountMode = 'aliado';
        if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard'); else renderAfterPhone();
        return;
      }
      if (mode === 'collab') {
        if (dest === 'aura') { setScreen('partner-interview'); return; }
        state.driverShell = dest === 'conductor';
        if (dest === 'conductor') state.driverSection = 'conductor';
        state.dashModule = dest === 'panel' ? '' : dest;
        state.accountMode = 'aliado';
        if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard'); else renderAfterPhone();
        return;
      }
      if (mode === 'access') {
        if (dest === 'explorar') { state.legalDoc = null; setScreen('home'); }
        else if (dest === 'legal') { state.legalDoc = state.legalDoc || 'terminos'; if (state.screen !== 'auth') setScreen('auth'); else renderAfterPhone(); }
        else { state.legalDoc = null; if (state.screen !== 'auth') setScreen('auth'); else renderAfterPhone(); }
        return;
      }
      // Explorador
      state.driverShell = false;
      if (!currentAccount() && (dest === 'servicios' || dest === 'wallet' || dest === 'taxi')) {
        state.intent = dest === 'taxi' ? 'Pedir HYPE TAXI' : dest === 'wallet' ? 'Ver mi HYPE Wallet' : 'Ver Servicios y reservar';
        state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); return;
      }
      if (dest === 'cuenta') { state.hxDrawerOpen = false; state.walletOpen = false; state.quickTaxiSheet = false; setScreen('account'); return; }
      if (dest === 'acceso') { state.authIntent = 'explorer'; setScreen('auth'); return; }
      state.homeNav = dest === 'servicios' ? 'Servicios' : dest === 'wallet' ? 'HYPE WALLET' : dest === 'taxi' ? 'Taxi' : 'Explorar';
      state.hxDrawerOpen = dest === 'servicios';
      state.walletOpen = dest === 'wallet';
      state.quickTaxiSheet = dest === 'taxi';
      if (state.quickTaxiSheet) { state.taxiConfirmed = false; state.taxiPeopleOpen = false; }
      if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
    }
    function bindHxChrome(root) {
      root.querySelectorAll('[data-hx-nav]').forEach(b => b.addEventListener('click', () => hxGoNav(b.dataset.hxNav)));
      const collabAuraInput = root.querySelector('#collab-aura-input');
      root.querySelector('#collab-aura-symbol')?.addEventListener('click', () => {
        state.collabAuraOpen = !state.collabAuraOpen; renderAfterPhone();
      });
      root.querySelector('#collab-aura-close')?.addEventListener('click', () => {
        state.collabAuraOpen = false; renderAfterPhone();
      });
      collabAuraInput?.addEventListener('focus', () => {
        if (!state.collabAuraOpen) { state.collabAuraOpen = true; renderAfterPhone(); }
      });
      collabAuraInput?.addEventListener('input', () => { state.collabAuraDraft = collabAuraInput.value; });
      const sendCollabAura = () => runCollabAura(collabAuraInput ? collabAuraInput.value : state.collabAuraDraft);
      root.querySelector('#collab-aura-send')?.addEventListener('click', sendCollabAura);
      collabAuraInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendCollabAura(); });
      root.querySelectorAll('[data-collab-aura-action]').forEach(b => b.addEventListener('click', () => {
        const labels = { embarcacion: 'Quiero agregar una embarcación', precio: 'Completar el precio',
          abordaje: 'Completar los puntos de abordaje', actividad: 'Agregar una actividad',
          asientos: 'Publicar asientos por evento', falta: '¿Qué me falta para publicar?',
          menu: 'Quiero cargar mi menú por foto', ingresos: '¿Cuánto vendí?', staff: 'Invitar staff a escanear' };
        runCollabAura(labels[b.dataset.collabAuraAction] || b.dataset.collabAuraAction);
      }));
      root.querySelectorAll('[data-hx-bell]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        state.notificationsOpen = !state.notificationsOpen;
        state.modeMenuOpen = false;
        renderAfterPhone();
      }));
      root.querySelectorAll('[data-notif-close]').forEach(b => b.addEventListener('click', () => {
        state.notificationsOpen = false; renderAfterPhone();
      }));
      root.querySelectorAll('[data-notif-dismiss]').forEach(b => b.addEventListener('click', () => {
        state[b.dataset.notifDismiss] = ''; renderAfterPhone();
      }));
      const adminAuraInput = root.querySelector('#admin-aura-input');
      root.querySelector('#admin-aura-symbol')?.addEventListener('click', () => {
        state.adminAuraOpen = !state.adminAuraOpen; renderAfterPhone();
      });
      root.querySelector('#admin-aura-close')?.addEventListener('click', () => {
        state.adminAuraOpen = false; renderAfterPhone();
      });
      adminAuraInput?.addEventListener('focus', () => {
        if (!state.adminAuraOpen) { state.adminAuraOpen = true; renderAfterPhone(); }
      });
      adminAuraInput?.addEventListener('input', () => { state.adminAuraDraft = adminAuraInput.value; });
      const sendAdminAura = () => runAdminAura(adminAuraInput ? adminAuraInput.value : state.adminAuraDraft);
      root.querySelector('#admin-aura-send')?.addEventListener('click', sendAdminAura);
      adminAuraInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendAdminAura(); });
      root.querySelectorAll('[data-admin-aura-quick]').forEach(b => b.addEventListener('click', () => runAdminAura(b.dataset.adminAuraQuick)));
      root.querySelectorAll('[data-admin-aura-go]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.adminAuraKey) state.adminSelectedKey = b.dataset.adminAuraKey;
        state.adminSection = b.dataset.adminAuraGo; state.adminAuraOpen = false;
        if (state.screen !== 'admin-review') setScreen('admin-review'); else renderAfterPhone();
      }));
      root.querySelectorAll('[data-notif-data-request]').forEach(b => b.addEventListener('click', () => {
        state.notificationsOpen = false; state.dashModule = 'servicios'; state.driverShell = false;
        setScreen('partner-dashboard');
      }));
      root.querySelectorAll('[data-notif-admin]').forEach(b => b.addEventListener('click', () => {
        if (!state.cloudIsAdmin) return;
        setAccountViewMode('Administrador');
        state.notificationsOpen = false; state.adminSection = 'pendientes';
        setScreen('admin-review');
      }));
      root.querySelectorAll('[data-hx-mode-switch]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        state.modeMenuOpen = !state.modeMenuOpen;
        renderAfterPhone();
      }));
      if (!root.dataset.hxModeOutsideBound) {
        root.dataset.hxModeOutsideBound = '1';
        root.addEventListener('click', (e) => {
          const inMode = e.target.closest && e.target.closest('.hx-mode-switch-wrap');
          const inBell = e.target.closest && (e.target.closest('.hx-bell-wrap') || e.target.closest('.hx-notif-panel'));
          if ((!state.modeMenuOpen || inMode) && (!state.notificationsOpen || inBell)) return;
          if (!inMode) state.modeMenuOpen = false;
          if (!inBell) state.notificationsOpen = false;
          renderAfterPhone();
        });
        root.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && (state.modeMenuOpen || state.notificationsOpen)) {
            state.modeMenuOpen = false;
            state.notificationsOpen = false;
            renderAfterPhone();
          }
        });
      }
      root.querySelectorAll('[data-hx-profile]').forEach(b => b.addEventListener('click', () => {
        state.modeMenuOpen = false;
        if (state.screen === 'account' && currentAccount()) {
          state.profileOpen = !state.profileOpen;
          renderAfterPhone();
        }
        else if (currentAccount() || state.screen === 'admin-review') {
          setAccountViewMode({ explorer: 'Explorador', collaborator: 'Colaborador', driver: 'Conductor', staff: 'Staff', admin: 'Administrador' }[hxCurrentModeId()]);
          setScreen('account');
        }
        else { state.authIntent = 'explorer'; setScreen('auth'); }
      }));
      root.querySelectorAll('[data-profile-mode]').forEach(b => b.addEventListener('click', () => {
        const mode = b.dataset.profileMode;
        state.modeMenuOpen = false;
        if (mode === 'admin' && state.cloudIsAdmin) { setAccountViewMode('Administrador'); state.profileOpen = false; setScreen('account'); return; }
        if (mode === 'staff') { setAccountViewMode('Staff'); openStaffSpace(); return; }
        if (mode === 'driver') {
          state.staffShell = false;
          state.driverShell = true;
          state.driverSection = 'mis-datos';
          state.dashModule = 'conductor';
          setAccountViewMode('Conductor');
          state.accountMode = 'aliado';
          setupTripSubscriptions(currentAccount());
          setScreen('partner-dashboard');
          return;
        }
        if (mode === 'collaborator') {
          state.driverShell = false;
          const acc = currentAccount();
          const hasActive = acc && (Object.values(acc.lines || {}).some(l => l.status === 'ACTIVE') || (acc.services || []).some(svc => svc.status === 'ACTIVE'));
          setAccountViewMode('Colaborador');
          state.accountMode = 'aliado';
          setScreen(hasActive || (acc && acc.services.length) ? 'partner-dashboard' : 'partner-interview');
          return;
        }
        state.driverShell = false;
        setAccountViewMode('Explorador');
        state.accountMode = 'explorador';
        state.profileOpen = false;
        if (state.screen === 'account') renderAfterPhone();
        else if (state.screen === 'admin-review') adminReturnToExplorer();
        else setScreen('home');
      }));
    }

    // Ficha con flujo BoatBooker en todas las categorías (Pedro
    // 2026-12-30): disponibilidad, inclusiones, cancelación y reseñas
    // verificadas. Sin datos: «por confirmar» / vacío honesto.
    function boatFichaHtml(card) {
      if (!card || !H.REVIEW_CATEGORIES.includes(card.categoryId)) return '';
      const passes = (state.partnerRegistry || []).flatMap(a => a
        ? [...(a.passes || []), ...(a._issuedPasses || [])] : []);
      const availability = card.availability && card.availability.length
        ? card.availability : H.availabilityForCategory(card, passes);
      const inclusions = H.normalizeInclusions(card.inclusions);
      const summary = card.reviewSummary || H.reviewSummary(card.reviews || [], card.id);
      const emptyAvail = { 'mar-tours': 'Sin salidas con asientos publicados todavía.',
        'mesas-clubes': 'Sin plano de mesas publicado todavía.',
        'playa-day-pass': 'Sin camastros publicados todavía.',
        'eventos': 'Sin lugares publicados todavía.',
        'estancias-villa': 'Sin unidades publicadas todavía.' }[card.categoryId];
      return `<div class="space-y-1.5 pt-1 hx-boat-ficha">
        <div class="font-bold">Disponibilidad</div>
        ${availability.length ? availability.map(o => `<div class="flex items-center justify-between gap-2">
          <span class="font-semibold">${escHtml(o.label)}
          <span class="lg-muted block">${o.soldOut ? 'Sin ' + escHtml(o.unitLabel) + ' disponibles' : o.available + ' de ' + o.total + ' ' + escHtml(o.unitLabel) + ' disponibles'}</span></span>
          ${o.price ? `<strong>${moneyMXN(o.price)} <span class="lg-muted font-semibold">por lugar</span></strong>` : ''}</div>`).join('')
        : '<div class="lg-muted">' + emptyAvail + ' La disponibilidad se confirma al reservar.</div>'}
        <div class="font-bold pt-1">Qué incluye</div>
        <div class="lg-muted">${inclusions.length ? inclusions.map(escHtml).join(' \u00b7 ') : 'Inclusiones por confirmar con el colaborador.'}</div>
        <div class="font-bold pt-1">Cancelación</div>
        <div class="lg-muted">${card.cancellationPolicy ? escHtml(card.cancellationPolicy) : 'Política de cancelación por confirmar con el colaborador.'}</div>
        <div class="font-bold pt-1">Reseñas verificadas</div>
        <div class="lg-muted">${escHtml(summary.label)}</div>
        ${(card.reviews || []).slice(0, 3).map(r => `<div class="lg-muted">${'\u2605'.repeat(r.stars)}${'\u2606'.repeat(5 - r.stars)}${r.text ? ' \u00b7 ' + escHtml(r.text) : ''}${r.explorerName ? ' \u2014 ' + escHtml(r.explorerName) : ''}</div>`).join('')}
      </div>`;
    }
    function svcCardHtml(card, mode) {
      const cover = card.cover || (card.media && card.media[0]);
      const coverSrc = cover ? (cover.url || cover.src || cover.dataUrl || '') : '';
      const media = cover && coverSrc
        ? (cover.kind === 'video'
            ? `<video src="${escHtml(coverSrc)}" muted playsinline preload="metadata"></video>`
            : `<img src="${escHtml(coverSrc)}" alt="" />`)
        : ic(OPTION_ICONS[card.type] || 'sparkles', 'w-11 h-11');
      const accForFav = currentAccount();
      const isFavorite = !!(accForFav && (accForFav.favorites || []).includes(card.id));
      const stateBadge = mode === 'owner'
        ? `<span class="svc-state ${card.status === 'ACTIVE' ? '' : card.status === 'PENDING_REVIEW' ? 'review' : 'paused'}">${card.status === 'ACTIVE' ? 'Activo' : card.status === 'PENDING_REVIEW' ? 'En revisión' : card.status === 'SUSPENDED' ? 'Pausado' : 'Borrador'}</span>`
        : '';
      const boardingPoints = card.categoryId === 'mar-tours'
        ? (mode === 'owner' ? H.migrateBoardingPoints(card) : H.completeBoardingPoints(card)) : [];
      const meta = [...new Set([card.schedule, card.cap ? 'Hasta ' + card.cap : '',
        boardingPoints.length ? '' : card.zone, boardingPoints.length ? '' : card.detail].filter(Boolean))]
        .map(m => `<span class="lg-pill px-2.5 py-1 rounded-full font-semibold">${escHtml(m)}</span>`).join('');
      const boardingHtml = boardingPointsListHtml(boardingPoints)
        + (mode === 'owner' && card.categoryId === 'mar-tours' && !H.hasTwoBoardingPoints(card)
          ? '<div class="hx-boarding-warning" role="alert">Falta completar las dos ubicaciones de abordaje con nombre y pin distinto. Toca Editar para terminarlas.</div>' : '');
      const actions = mode === 'owner'
        ? (card.legacy
          ? `<div class="flex gap-1.5 flex-wrap pt-1">
               <button data-complete-line="${card.categoryId}" class="complete-line-btn px-3.5 py-2 rounded-full lg-pill-active font-bold">Completar precio y publicar</button>
               <button data-toggle-line="${card.categoryId}" class="toggle-line-btn px-3.5 py-2 rounded-full lg-fab font-bold">${card.status === 'SUSPENDED' ? 'Activar' : 'Pausar'}</button>
             </div>`
          : `<div class="flex gap-1.5 flex-wrap pt-1">
             <button data-edit-service="${card.id}" class="edit-service-btn px-3.5 py-2 rounded-full lg-fab font-bold">Editar</button>
             <button data-toggle-service="${card.id}" class="toggle-service-btn px-3.5 py-2 rounded-full lg-fab font-bold">${card.status === 'SUSPENDED' ? 'Activar' : 'Pausar'}</button>
             <button data-delete-service="${card.id}" class="delete-service-btn px-3.5 py-2 rounded-full lg-fab font-bold">Eliminar</button>
           </div>`)
        : `<div class="grid grid-cols-[1fr_auto] gap-2">
             <button data-reserve-card="${escHtml(card.id)}" class="reserve-card-btn py-2.5 rounded-full lg-pill-active font-bold">Reservar · pase QR</button>
             <button data-favorite-card="${escHtml(card.id)}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}" class="hx-favorite-btn px-4 py-2.5 rounded-full lg-fab font-bold inline-flex items-center gap-1.5">${ic('heart', 'w-4 h-4')}${isFavorite ? 'Favorito' : 'Favorito'}</button>
           </div>`;
      const priceHtml = mode === 'owner'
        ? (card.reportPrice == null
          ? `<div class="font-bold text-sm">Precio a reportar: por definir</div><div class="lg-muted">Comisión Hype ${card.commissionPct}% · el precio final se calcula al publicar tu precio.</div>`
          : `<div class="space-y-0.5"><div class="lg-muted">Precio a reportar: <strong>${moneyMXN(card.reportPrice)}</strong>${card.unit ? ' ' + escHtml(card.unit) : ''}</div>
             <div class="lg-muted">Comisión Hype ${card.commissionPct}%: ${moneyMXN(card.commissionAmount)}</div>
             <div class="font-bold text-sm">Precio final al explorador: ${moneyMXN(card.finalPrice)}</div></div>`)
        : `<div class="font-bold text-sm">${moneyMXN(card.finalPrice != null ? card.finalPrice : card.price)}${card.unit ? ` <span class="lg-muted font-semibold">${escHtml(card.unit)}</span>` : ''}</div>`;
      return `<article class="svc-card lg-float-card">
        <div class="svc-media">${media}<span class="svc-badge">${escHtml(card.type)}</span>${stateBadge}</div>
        <div class="p-3.5 space-y-2">
          <div class="font-bold text-sm leading-tight">${escHtml(card.name)}</div>
          ${card.desc ? `<div class="lg-muted">${escHtml(card.desc)}</div>` : ''}
          ${card.ownerName ? `<div class="lg-muted">Por ${escHtml(card.ownerName)} · verificado por One By Pro</div>` : ''}
          <div class="flex flex-wrap gap-1.5">${meta}</div>
          ${boardingHtml}
          ${(card.activities || []).length ? `<div class="space-y-1 pt-1">
            <div class="font-bold">Actividades en esta embarcación</div>
            ${card.activities.map(a => `<div class="flex items-center justify-between gap-2"><span class="font-semibold">${escHtml(a.name)}${a.cap ? ` <span class="lg-muted">· hasta ${escHtml(a.cap)}</span>` : ''}</span>${a.price ? `<strong>${moneyMXN(a.price)} <span class="lg-muted font-semibold">${escHtml(a.unit)}</span></strong>` : ''}</div>`).join('')}
          </div>` : ''}
          ${boatFichaHtml(card)}
          ${false && (card.seatOffers || []).length ? `<div class="space-y-1 pt-1">
            <div class="font-bold">Asientos por evento</div>
            ${card.seatOffers.map(o => `<div class="flex items-center justify-between gap-2"><span class="font-semibold">${escHtml(o.title)}${o.date ? ` <span class="lg-muted">· ${escHtml(o.date)}${o.time ? ' ' + escHtml(o.time) : ''}</span>` : ''}<span class="lg-muted block">${Math.max(0, o.seatsTotal - o.seatsSold)} de ${o.seatsTotal} asientos disponibles</span></span>${o.price ? `<strong>${moneyMXN(o.price)} <span class="lg-muted font-semibold">por asiento</span></strong>` : ''}</div>`).join('')}
          </div>` : ''}
          ${priceHtml}
          ${mode === 'explorer' && card.menuItems && card.menuItems.length ? `<div class="space-y-1 pt-1">
            <div class="font-bold inline-flex items-center gap-1.5">${ic('utensils', 'w-4 h-4')}Menú</div>
            ${card.menuItems.map(m => `<div class="flex items-start justify-between gap-2">
              <span><span class="font-semibold">${escHtml(m.name)}</span>${m.desc ? `<span class="lg-muted block">${escHtml(m.desc)}</span>` : ''}<span class="lg-muted">${escHtml(m.category)}</span></span>
              <strong class="shrink-0">${moneyMXN(m.price)}</strong></div>`).join('')}
          </div>` : ''}
          ${actions}
        </div>
      </article>`;
    }
    function passCardHtml(pass) {
      const canRepeat = pass.categoryId !== 'movilidad'
        && H.publicServiceCards(state.partnerRegistry).some(c => c.id === pass.serviceId);
      const color = F.passCategoryColor(pass.categoryId);
      const short = F.passShortStatus(pass);
      const tearing = state.walletTearingFolio === pass.folio;
      const used = pass.status === 'Usado';
      const pending = pass.decisionStatus === 'pendiente';
      const rejected = pass.decisionStatus === 'rechazada' || pass.status === 'Rechazado' || pass.status === 'Cancelado';
      const price = pass.finalPrice != null ? pass.finalPrice : pass.price;
      const note = pending
        ? 'El colaborador aún debe aceptar tu reserva. El QR se activa cuando acepte.'
        : rejected
          ? 'Esta reserva no da acceso.'
          : used
            ? 'Pase usado. Comprobante en Historial, sin reingreso.'
            : 'Muestra este QR al llegar. El colaborador lo escanea para verificar tu acceso.';
      const stub = (!used || tearing) ? `
        <div class="hx-pass-perf" aria-hidden="true"><span class="hx-pass-notch hx-pass-notch-l"></span><span class="hx-pass-scissors">${ic('scissors', 'w-4 h-4')}</span><span class="hx-pass-notch hx-pass-notch-r"></span></div>
        <div class="hx-pass-stub">
          <div class="pass-qr-box ${pending ? 'hx-pass-qr-pending' : ''}"><div class="pass-qr-code" data-qr-payload="${escHtml(H.passQrPayload(pass))}"></div></div>
          <div class="hx-pass-folio-label">FOLIO</div>
          <div class="hx-pass-folio">${escHtml(pass.folio)}</div>
          <div class="hx-pass-note">${note}</div>
        </div>` : '';
      return `<article class="hx-pass-ticket ${tearing ? 'hx-pass-tearing' : ''} ${used && !tearing ? 'hx-pass-used' : ''}" style="--pass-color:${color}">
        <div class="hx-pass-top">
          <div class="hx-pass-accent"></div>
          <div class="hx-pass-inner">
            <div class="hx-pass-row">
              <div class="hx-pass-logo"><strong>HYPE</strong> <span>XPERIENCE</span></div>
              <div class="hx-pass-status"><span class="hx-pass-dot"></span>${short}</div>
            </div>
            <div class="hx-pass-cat">${escHtml(pass.categoryTitle || pass.type || 'Servicio')}</div>
            <div class="hx-pass-service">${escHtml(pass.name)}</div>
            <div class="hx-pass-type">${escHtml(pass.type || '')}${pass.schedule ? ' · ' + escHtml(pass.schedule) : ''}</div>
            ${pass.boardingPointLabel ? `<div class="hx-pass-boarding">${ic('anchor', 'w-4 h-4')}<span><strong>Punto de abordaje:</strong> ${escHtml(pass.boardingPointLabel)}${pass.boardingPointZone ? ' · ' + escHtml(pass.boardingPointZone) : ''}</span></div>` : ''}
            ${pass.bookingSummary ? `<div class="hx-pass-boarding">${ic('calendar', 'w-4 h-4')}<span><strong>Tu reserva:</strong> ${escHtml(pass.bookingSummary)}</span></div>` : ''}
            <div class="hx-pass-grid">
              <div><div class="hx-pass-label">PAGO</div><div class="hx-pass-value">${pass.paymentMethod === 'efectivo' ? 'Efectivo' : 'Tarjeta'}</div></div>
              <div><div class="hx-pass-label">PRECIO FINAL</div><div class="hx-pass-value">${price != null ? moneyMXN(price) + (pass.unit ? ' ' + escHtml(pass.unit) : '') : 'Por confirmar'}</div></div>
            </div>
            ${pass.categoryId === 'movilidad' ? fareBreakdownHtml(pass.reportPrice, true) : ''}
            ${used && !tearing ? `<div class="hx-pass-note">${note}</div><div class="hx-pass-folio">${escHtml(pass.folio)}</div>` : ''}
          </div>
        </div>
        ${stub}
        ${(() => { const accR = currentAccount();
          const mine = accR && (accR.reviews || []).find(r => r.folio === pass.folio);
          if (mine) return `<div class="hx-pass-note mt-3">Tu reseña: ${'★'.repeat(mine.stars)}${'☆'.repeat(5 - mine.stars)}${mine.text ? ' · ' + escHtml(mine.text) : ''}</div>`;
          if (!accR || !H.canReviewPass(pass, accR.id)) return '';
          const chosen = state.reviewStars[pass.folio] || 0;
          return `<div class="hx-review-box mt-3">
            <div class="font-bold">¿Cómo fue tu experiencia?</div>
            <div class="lg-muted">Solo quien vivió el servicio puede reseñar: tu pase ya fue escaneado.</div>
            <div class="hx-rating-row" role="group" aria-label="Califica de 1 a 5 estrellas">
              ${[1,2,3,4,5].map(n => `<button type="button" data-review-star="${escHtml(pass.folio)}|${n}" aria-pressed="${chosen === n}" aria-label="${n} estrella(s)" class="hx-rating-btn lg-fab font-bold">${n <= chosen ? '★' : '☆'}</button>`).join('')}
            </div>
            <input data-review-text="${escHtml(pass.folio)}" placeholder="Cuéntalo en una línea (opcional)" class="w-full lg-fab rounded-full px-4 py-2.5 outline-none font-semibold" autocomplete="off" />
            <button type="button" data-review-submit="${escHtml(pass.folio)}" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Publicar reseña verificada</button>
            ${state.reviewNotice ? `<div class="lg-muted font-semibold" role="status">${escHtml(state.reviewNotice)}</div>` : ''}
          </div>`; })()}
        ${canRepeat && used ? `<button data-repeat-pass="${escHtml(pass.folio)}" class="w-full py-2.5 rounded-full lg-fab font-bold mt-3">Reservar otra vez</button>` : ''}
      </article>`;
    }
    let qrCodePromise = null;
    function loadQrCode() {
      if (window.QRCode) return Promise.resolve(window.QRCode);
      if (!qrCodePromise) {
        qrCodePromise = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
          script.onload = () => window.QRCode ? resolve(window.QRCode) : reject(new Error('qr-load'));
          script.onerror = () => reject(new Error('qr-load'));
          document.head.appendChild(script);
        }).catch(() => null);
      }
      return qrCodePromise;
    }
    function renderQrCodes(root) {
      const els = [...(root || document).querySelectorAll('.pass-qr-code')];
      if (!els.length) return;
      const paint = () => els.forEach(el => {
        if (el.dataset.qrDone) return;
        el.dataset.qrDone = '1';
        if (window.QRCode) {
          try {
            new window.QRCode(el, { text: el.dataset.qrPayload, width: 144, height: 144, correctLevel: window.QRCode.CorrectLevel.M });
            return;
          } catch (_) {}
        }
        el.innerHTML = '<div class="font-bold" style="color:#111">' + escHtml(el.dataset.qrLabel || el.dataset.qrPayload.split('|')[1] || '') + '</div>';
      });
      if (window.QRCode) paint();
      else loadQrCode().then(paint);
    }
    function reserveCardById(cardId, boardingPointId, booking) {
      const acc = currentAccount();
      const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === cardId);
      if (!card) return;
      if (!acc) {
        state.intent = 'Reservar ' + card.name;
        const selectedPoint = H.selectBoardingPoint(card, boardingPointId || '');
        beginCheckoutIntent('servicio', {
          cardId: card.id,
          boardingPointId: selectedPoint ? selectedPoint.id : ''
        });
        state.authIntent = 'explorer'; state.authTab = 'register';
        setScreen('auth');
        return;
      }
      // Primero elige abordaje y cómo pagar; el pase QR se crea al confirmar.
      trackFunnel('busca', { categoryId: card.categoryId, serviceId: card.id, resultCount: 1 });
      const selectedPoint = H.selectBoardingPoint(card, boardingPointId || '');
      state.pendingBoardingPointId = selectedPoint ? selectedPoint.id : '';
      state.pendingReserveCardId = cardId;
      state.pendingBooking = booking || null;
      state.hxDrawerOpen = false; state.quickTaxiSheet = false; state.walletOpen = false;
      if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
    }
    function confirmReserveWithPayment() {
      const acc = currentAccount();
      const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === state.pendingReserveCardId);
      if (!acc || !card) { state.pendingReserveCardId = ''; renderAfterPhone(); return; }
      const res = H.createPass(state.partnerRegistry, acc.id, card, {
        paymentMethod: state.payMethod,
        boardingPointId: state.pendingBoardingPointId,
        booking: state.pendingBooking || {}
      });
      if (!res.ok) { state.searchFeedback = res.error; renderAfterPhone(); return; }
      savePartnerRegistry();
      trackFunnel('reserva', { categoryId: card.categoryId, serviceId: card.id });
      trackFunnel('paga', { categoryId: card.categoryId, serviceId: card.id, paymentMethod: state.payMethod });
      if (state.repeatPending) trackFunnel('repite', { categoryId: card.categoryId, serviceId: card.id });
      state.repeatPending = false;
      state.pendingReserveCardId = '';
      state.pendingBoardingPointId = '';
      state.pendingBooking = null;
      state.walletOpen = true; state.homeNav = 'HYPE WALLET'; state.walletTab = 'proximos'; state.walletDetailFolio = res.pass.folio;
      state.searchFeedback = 'Reserva enviada para ' + card.name + ' · ' + res.pass.folio + ' en tu HYPE WALLET · Pago: ' + (state.payMethod === 'efectivo' ? 'Efectivo' : 'Tarjeta') + ' · Pendiente de aceptación del colaborador.';
      renderAfterPhone();
    }
    function paymentSheetHtml() {
      const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === state.pendingReserveCardId);
      if (!card) return '';
      const methodBtn = (id, icon, label, desc) => `
        <button data-pay-method="${id}" aria-pressed="${state.payMethod === id}" class="pay-method-btn w-full p-3 rounded-2xl flex items-center gap-2.5 text-left ${state.payMethod === id ? 'lg-pill-active' : 'lg-float-card'}">
          ${ic(icon, 'w-5 h-5')}<span class="flex-1"><span class="font-bold block">${label}</span><span class="opacity-75 block">${desc}</span></span>
          ${state.payMethod === id ? ic('check', 'w-5 h-5') : ''}
        </button>`;
      const boardingPoints = H.completeBoardingPoints(card);
      const boardingHtml = boardingPoints.length ? `
            <div class="space-y-2" role="group" aria-label="Elige tu punto de abordaje">
              <div class="font-bold inline-flex items-center gap-1.5">${ic('anchor', 'w-4 h-4')}Elige tu punto de abordaje</div>
              ${boardingPoints.map((point, i) => `
                <button type="button" data-boarding-choice="${point.id}"
                  aria-pressed="${state.pendingBoardingPointId === point.id}"
                  class="hx-boarding-choice w-full p-3 rounded-2xl flex items-center gap-2.5 text-left ${state.pendingBoardingPointId === point.id ? 'lg-pill-active' : 'lg-float-card'}">
                  <span class="hx-boarding-number">${i + 1}</span>
                  <span class="flex-1 min-w-0"><span class="font-bold block">${escHtml(point.label)}</span>${point.zone ? `<span class="opacity-75 block">${escHtml(point.zone)}</span>` : ''}</span>
                  ${state.pendingBoardingPointId === point.id ? ic('check', 'w-5 h-5') : ''}
                </button>`).join('')}
            </div>` : '';
      return `
        <div class="absolute inset-0 bg-slate-950/40 z-[700] flex flex-col justify-end p-2.5 pointer-events-auto">
          <div class="lg-float-island rounded-3xl p-4 space-y-3 text-xs">
            <div class="w-10 h-1 bg-current opacity-25 rounded-full mx-auto"></div>
            <div class="relative flex items-center justify-center min-h-[36px]">
              <div class="font-bold text-sm text-center">¿Cómo quieres pagar?</div>
              <button id="pay-cancel" class="absolute right-0 w-9 h-9 rounded-full lg-fab flex items-center justify-center" aria-label="Cancelar reserva">${ic('close', 'w-4 h-4')}</button>
            </div>
            <div class="lg-float-card rounded-2xl p-3 flex items-center justify-between gap-2">
              <span><span class="font-bold block">${escHtml(card.name)}</span><span class="lg-muted">${escHtml(card.type)}${card.schedule ? ' · ' + escHtml(card.schedule) : ''}</span></span>
              <span class="font-bold text-sm shrink-0">${moneyMXN(card.finalPrice != null ? card.finalPrice : card.price)}${card.unit ? ' ' + escHtml(card.unit) : ''}</span>
            </div>
            ${state.pendingBooking && H.normalizeBooking(card, state.pendingBooking, state.partnerRegistry).ok ? `<div class="lg-float-card rounded-2xl p-3 font-semibold">${escHtml(H.normalizeBooking(card, state.pendingBooking, state.partnerRegistry).booking.summary)}</div>` : ''}
            ${boardingHtml}
            ${methodBtn('efectivo', 'wallet', 'Efectivo', 'Pagas al colaborador al llegar.')}
            ${methodBtn('tarjeta', 'card', 'Tarjeta', 'Pago simulado en el prototipo, sin datos reales.')}
            <button id="pay-confirm" class="w-full py-3 rounded-full lg-pill-active font-bold">Confirmar reserva · pase QR</button>
          </div>
        </div>`;
    }
    function bindReserveButtons(root) {
      root.querySelectorAll('.reserve-card-btn').forEach(b =>
        b.addEventListener('click', () => reserveCardById(b.dataset.reserveCard)));
      bindFeatureButtons(root);
    }
    function bindFeatureButtons(root) {
      (root || document).querySelectorAll('[data-favorite-card]').forEach(b => {
        if (b.dataset.boundFavorite) return;
        b.dataset.boundFavorite = '1';
        b.addEventListener('click', () => {
          const acc = currentAccount();
          const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === b.dataset.favoriteCard);
          if (!acc) {
            state.intent = card ? 'Guardar ' + card.name + ' en favoritos' : 'Guardar favoritos';
            state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); return;
          }
          acc.favorites = F.toggleFavorite(acc.favorites || [], b.dataset.favoriteCard);
          savePartnerRegistry(); renderAfterPhone();
        });
      });
      (root || document).querySelectorAll('[data-repeat-pass]').forEach(b => {
        if (b.dataset.boundRepeat) return;
        b.dataset.boundRepeat = '1';
        b.addEventListener('click', () => {
          const acc = currentAccount();
          const pass = acc && (acc.passes || []).find(p => p.folio === b.dataset.repeatPass);
          const card = pass && H.publicServiceCards(state.partnerRegistry).find(c => c.id === pass.serviceId);
          if (!card) { state.searchFeedback = 'Ese servicio ya no está activo; no se creó una nueva reserva.'; renderAfterPhone(); return; }
          state.repeatPending = true;
          reserveCardById(card.id, pass.boardingPointId || '');
        });
      });
      (root || document).querySelectorAll('[data-cloud-retry]').forEach(b => {
        if (b.dataset.boundRetry) return;
        b.dataset.boundRetry = '1';
        b.addEventListener('click', retryCloudSave);
      });
      (root || document).querySelectorAll('[data-cloud-dismiss]').forEach(b => {
        if (b.dataset.boundCloudDismiss) return;
        b.dataset.boundCloudDismiss = '1';
        b.addEventListener('click', () => { state.cloudBannerDismissed = true; renderAfterPhone(); });
      });
      (root || document).querySelectorAll('[data-live-dismiss]').forEach(b => {
        if (b.dataset.boundLiveDismiss) return;
        b.dataset.boundLiveDismiss = '1';
        b.addEventListener('click', () => { state.liveDismissedFolio = b.dataset.liveDismiss || ''; renderAfterPhone(); });
      });
      (root || document).querySelectorAll('[data-mode-hint-dismiss]').forEach(b => {
        if (b.dataset.boundHint) return;
        b.dataset.boundHint = '1';
        b.addEventListener('click', () => {
          state.modeHintDismissed = true;
          try { localStorage.setItem('hx_mode_hint_dismissed', '1'); } catch (_) {}
          renderAfterPhone();
        });
      });
      bindExtraFeatureButtons(root || document);
      (root || document).querySelectorAll('[data-live-open]').forEach(b => {
        if (b.dataset.boundLive) return;
        b.dataset.boundLive = '1';
        b.addEventListener('click', () => {
          if (b.dataset.liveOpen === 'taxi') { state.quickTaxiSheet = true; state.walletOpen = false; }
          else { state.walletOpen = true; state.quickTaxiSheet = false; }
          state.homeNav = b.dataset.liveOpen === 'taxi' ? 'Taxi' : 'HYPE WALLET';
          if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
        });
      });
    }

    let driverQrStream = null;
    let driverQrTimer = null;
    function mediaSrc(m) {
      if (!m) return '';
      if (typeof m === 'string') return m;
      return m.url || m.src || m.dataUrl || '';
    }
    async function uploadDurable(file, opts) {
      if (!file || !state.cloudEnabled || !state.cloudUser || !window.HXCloud
          || !window.HXCloud.cloud.uploadFile) return null;
      try {
        const res = await window.HXCloud.cloud.uploadFile(file, opts || {});
        return res && res.ok ? res : null;
      } catch (_) { return null; }
    }
    async function uploadImageWithFallback(file, opts, maxSide) {
      const uploaded = await uploadDurable(file, { ...(opts || {}), kind: 'image' });
      if (uploaded) {
        return { kind: 'image', name: file.name || uploaded.name || 'foto.jpg',
          src: uploaded.url, url: uploaded.url, path: uploaded.path, dataUrl: '',
          notice: 'Foto guardada en la nube.' };
      }
      const dataUrl = await shrinkImageFile(file, maxSide || 640);
      return dataUrl ? { kind: 'image', name: file.name || 'foto.jpg', src: dataUrl,
        url: '', path: '', dataUrl,
        notice: 'Storage no está disponible todavía: la foto quedó comprimida en este dispositivo.' } : null;
    }
    async function activateNotifications() {
      if (!state.cloudUser) {
        state.notificationNotice = 'Inicia sesión para activar notificaciones en este dispositivo.';
        renderAfterPhone(); return;
      }
      if (!window.HXCloud || !window.HXCloud.cloud.registerPushDevice) {
        state.notificationNotice = 'Notificaciones no disponibles en este navegador.';
        renderAfterPhone(); return;
      }
      const res = await window.HXCloud.cloud.registerPushDevice({
        vapidKey: window.HX_FCM_VAPID_KEY || '',
        onMessage: (payload) => {
          const n = (payload && (payload.notification || payload.data)) || {};
          state.notificationNotice = [n.title, n.body].filter(Boolean).join(' · ')
            || 'Tienes una notificación nueva de Hype.';
          state.tripNotice = state.notificationNotice;
          renderAfterPhone();
        }
      });
      // El detalle técnico (VAPID/Firebase Console) es pendiente de
      // configuración de One By Pro: solo admin lo ve. Al explorador
      // se le dice en lenguaje simple que aún no están disponibles.
      state.notificationNotice = (!res.ok && res.reason === 'falta-vapid' && !isAdminModeActive())
        ? 'Las notificaciones fuera de la app aún no están disponibles.'
        : (res.message || (res.ok
          ? 'Notificaciones activadas en este dispositivo.'
          : 'Todavía no se puede registrar este dispositivo para notificaciones.'));
      renderAfterPhone();
    }
    function noticeSwitchHtml(key, label, desc) {
      const on = noticePrefs()[key];
      return `<div class="hx-notice-row">
        <span class="flex-1 min-w-0"><span class="font-bold block">${label}</span>
        <span class="lg-muted block">${desc}</span></span>
        <button type="button" data-notice-pref="${key}" role="switch" aria-checked="${on}"
          aria-label="${label}" class="hx-switch ${on ? 'is-on' : ''}"><span class="hx-switch-knob"></span></button>
      </div>`;
    }
    function notificationHtml(compact) {
      return `<div class="lg-float-card rounded-3xl p-4 space-y-2">
        <div class="font-bold">Notificaciones</div>
        <div class="lg-muted">${compact
          ? 'Recibe solicitudes y cambios de estado en este dispositivo.'
          : 'Elige qué avisos ves dentro de la app. Se guarda en este dispositivo.'}</div>
        ${compact ? '' : `
        ${noticeSwitchHtml('reservas', 'Reservas', 'Aviso de reserva pendiente y cambios de estado.')}
        ${noticeSwitchHtml('viajes', 'Viajes', 'Avisos de tu viaje y solicitudes HYPE TAXI.')}
        ${noticeSwitchHtml('guardado', 'Estado de guardado', 'Conteo en la campana cuando algo no se guarda en la nube. En Cuenta el aviso con Reintentar siempre queda en la campana.')}
        <div class="lg-muted">Avisos fuera de la app, en este dispositivo:</div>`}
        ${compact && state.notificationNotice ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="status">${escHtml(state.notificationNotice)}</div>` : ''}
        <button type="button" data-enable-notifications class="w-full py-3 rounded-full lg-fab font-bold">Activar notificaciones</button>
      </div>`;
    }
    function liveStatusHtml() {
      const acc = currentAccount();
      if (!acc) return '';
      const live = F.liveReservation(acc.passes || [], state.myTrips || []);
      const completed = (Array.isArray(state.myTrips) ? state.myTrips : [])
        .find(t => t && t.status === 'COMPLETADO' && !t.driverRatingByExplorer);
      if (!live && !completed) return '';
      if (!noticePrefs().viajes && (!live || live.kind !== 'reserva')) return '';
      // Sin viaje completado no hay tarjeta de completado: con reserva
      // activa y avisos de Reservas apagados el flujo caía aquí y
      // tronaba leyendo completed.fare (foto de Pedro 2027-01-01).
      if (!completed && !(live && ((live.kind === 'viaje' && noticePrefs().viajes)
        || (live.kind === 'reserva' && noticePrefs().reservas)))) return '';
      if (live && live.kind === 'viaje' && noticePrefs().viajes) {
        const t = live.trip;
        const expired = t.status === 'SOLICITADO' && F.requestSecondsLeft(t) <= 0;
        return `<div class="lg-float-card rounded-3xl p-3.5 space-y-2 pointer-events-auto" role="status">
          <div class="font-bold">${escHtml(F.tripStatusLabel(t.status))}</div>
          <div class="lg-muted">${escHtml(t.serviceType)} · ${escHtml(t.originText)} → ${escHtml(t.destText)}</div>
          ${fareBreakdownHtml(t.fare, true)}
          ${expired ? '<div class="font-semibold">La solicitud venció sin aceptación. Cancélala y pide otro taxi.</div>' : ''}
          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-live-open="taxi" class="py-2.5 rounded-full lg-pill-active font-bold">Ver viaje</button>
            <button type="button" data-live-open="wallet" class="py-2.5 rounded-full lg-fab font-bold">Ver pase QR</button>
          </div>
        </div>`;
      }
      if (live && live.kind === 'reserva' && noticePrefs().reservas) {
        const pass = live.pass;
        if (state.liveDismissedFolio === pass.folio) return '';
        return `<div class="hx-live-compact hx-notice-wrap lg-float-island" role="status">
          <span class="hx-notice-text"><strong>${escHtml(pass.name)}</strong> · ${escHtml(F.passStatusLabel(pass))} · ${escHtml(pass.folio)}</span>
          <button type="button" data-live-open="wallet" class="hx-notice-btn lg-pill-active">Ver pase</button>
          <button type="button" data-live-dismiss="${escHtml(pass.folio)}" class="hx-notice-x lg-fab" aria-label="Ocultar aviso">×</button>
        </div>`;
      }
      if (!completed || !noticePrefs().viajes) return '';
      return `<div class="lg-float-card rounded-3xl p-3.5 space-y-2 pointer-events-auto" role="status">
        <div class="font-bold">Viaje completado</div>
        ${fareBreakdownHtml(completed.fare, true)}
        <div class="lg-muted">Califica a tu conductor</div>
        <div class="hx-rating-row">${[1,2,3,4,5].map(n => `<button type="button" data-rate-explorer-trip="${escHtml(completed.id)}:${n}" class="hx-rating-btn" aria-label="${n} de 5">${n}</button>`).join('')}</div>
      </div>`;
    }
    function favoritesHtml(acc) {
      const cards = acc ? F.favoriteCards(H.publicServiceCards(state.partnerRegistry), acc.favorites || []) : [];
      return `<div class="lg-float-card rounded-3xl p-4 space-y-3">
        <div class="font-bold">Favoritos</div>
        ${cards.length ? cards.map(c => svcCardHtml(c, 'explorer')).join('')
          : `<div class="hx-empty-action"><strong>Sin favoritos todavía</strong><span>Guarda servicios activos para encontrarlos rápido.</span><button type="button" data-open-services class="py-2.5 px-4 rounded-full lg-fab font-bold">Explorar servicios</button></div>`}
      </div>`;
    }
    function repeatHtml(acc) {
      const rows = acc ? F.repeatCandidates(acc.passes || [], H.publicServiceCards(state.partnerRegistry)) : [];
      return `<div class="lg-float-card rounded-3xl p-4 space-y-3">
        <div class="font-bold">Reservar otra vez</div>
        ${rows.length ? rows.map(r => `<div class="lg-fab rounded-2xl p-3 space-y-2">
            <div class="font-bold">${escHtml(r.card.name)}</div>
            <div class="lg-muted">${escHtml(r.card.type)} · ${escHtml(r.card.zone || r.card.categoryTitle)} · ${r.passCount} ${r.passCount === 1 ? 'reserva anterior' : 'reservas anteriores'}</div>
            <button type="button" data-repeat-card="${escHtml(r.card.id)}" class="w-full py-2.5 rounded-full lg-fab font-bold">Reservar otra vez</button>
          </div>`).join('')
          : `<div class="hx-empty-action"><strong>Sin repeticiones disponibles</strong><span>Cuando reserves un servicio que siga activo, podrás repetirlo desde aquí.</span><button type="button" data-open-services class="py-2.5 px-4 rounded-full lg-fab font-bold">Explorar servicios</button></div>`}
      </div>`;
    }
    function progressHtml(acc) {
      if (!acc) return '';
      H.refreshDataRequests(acc);
      const entries = H.adminEntries([acc]);
      const openReqs = (acc.dataRequests || []).filter(r => r && r.status === 'pendiente');
      if (!entries.length && !openReqs.length) {
        return `<div class="lg-float-card rounded-3xl p-4 space-y-2">
          <div class="font-bold">Completa tu publicación</div>
          <div class="lg-muted">Agrega una categoría con Aura para empezar a publicar servicios.</div>
          <button type="button" data-go-interview class="w-full py-3 rounded-full lg-pill-active font-bold">Empezar entrevista</button>
        </div>`;
      }
      const cards = entries.map(entry => {
        const prog = H.dataRequestProgress(acc, entry);
        const check = prog.checklist;
        const cat = H.SERVICE_CATEGORIES.find(c => c.id === entry.categoryId);
        return `<div class="lg-fab rounded-2xl p-3 space-y-2">
          <div class="flex justify-between gap-2"><strong>${escHtml(entry.name)}</strong><span>${check.done} de ${check.total} · ${escHtml(cat ? cat.title : entry.categoryId)}</span></div>
          <div class="hx-progress ${check.complete ? 'is-complete' : ''}" aria-label="Ficha ${check.percent}%"><i style="width:${check.percent}%"></i></div>
          ${check.items.map(i => `<div class="hx-task-row"><span class="hx-task-dot ${i.ok ? 'is-done' : ''}" aria-hidden="true">${i.ok ? '✓' : '!'}</span><span class="flex-1">${escHtml(i.label)}</span>${i.ok ? '' : `<button type="button" data-progress-module="servicios" data-progress-category="${escHtml(entry.categoryId)}" class="lg-pill px-3 py-1.5 rounded-full font-bold">Completar</button>`}</div>`).join('')}
          ${check.complete
            ? '<div class="lg-muted"><strong>Datos completos, en revisión.</strong> One By Pro decide y te avisa aquí mismo cuando se publique.</div>'
            : `<button type="button" data-progress-module="servicios" data-progress-category="${escHtml(entry.categoryId)}" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Completar ahora: ${escHtml(check.missing[0] || '')}</button>`}
        </div>`;
      }).join('');
      const banner = openReqs.length ? `<div class="hx-data-banner" role="alert">
          <strong>One By Pro te pide ${openReqs.reduce((n, r) => n + (r.missing || []).length, 0)} dato(s)</strong>
          <span>${escHtml(openReqs.map(r => (r.missing || []).join(', ')).filter(Boolean).join(' · '))}</span>
          <button type="button" data-progress-module="servicios" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Completar ahora</button>
        </div>` : '';
      const totalDone = entries.reduce((n, e) => n + H.serviceDataChecklist(acc, e).done, 0);
      const totalAll = entries.reduce((n, e) => n + H.serviceDataChecklist(acc, e).total, 0);
      return `<div class="lg-float-card rounded-3xl p-4 space-y-3">
        ${banner}
        <div class="flex items-center justify-between gap-2"><div class="font-bold">Completa tu servicio</div><strong>${totalAll ? Math.round(totalDone / totalAll * 100) : 0}%</strong></div>
        ${cards}
      </div>`;
    }
    function incomeCutHtml(analytics, acc) {
      const cut = F.incomeCut(analytics, acc);
      return `<div class="lg-float-card rounded-3xl p-4 space-y-2">
        <div class="font-bold">Corte de ingresos</div>
        <div class="flex justify-between gap-2"><span>Ganaste</span><strong>${moneyMXN(cut.earned)}</strong></div>
        <div class="flex justify-between gap-2"><span>Comisión Hype</span><strong>${moneyMXN(cut.hype)}</strong></div>
        <div class="flex justify-between gap-2"><span>Total al explorador</span><strong>${moneyMXN(cut.finalPrice)}</strong></div>
        <div class="flex justify-between gap-2"><span>Reservas pendientes</span><strong>${analytics.pendingCount || 0}</strong></div>
        <div class="lg-muted">${escHtml(cut.payoutLabel)}. Las reservas pendientes no se cuentan como ingreso aceptado hasta que las aceptes.</div>
      </div>`;
    }
    function funnelAdminHtml() {
      const local = loadJson('hx_funnel_events_v1', []);
      const cloud = state.funnelCloudEvents || [];
      const events = cloud.length ? cloud : local;
      const rows = F.funnelSummary(events);
      if (!events.length) return `<details class="hx-card hx-zero-collapse"><summary><strong>Embudo</strong><span>Sin ventas todavía · sin eventos medidos</span></summary>
        <p class="lg-muted">Se medirán entra, busca, reserva, paga y repite sin guardar búsquedas ni datos personales.</p></details>`;
      return `<div class="hx-card">
        <div class="hx-card-head"><strong>Embudo</strong><span>${cloud.length ? 'nube' : 'este dispositivo'} · sin datos sensibles</span></div>
        ${rows.map(r => `<div class="flex justify-between gap-2 py-1"><span>${escHtml(r.type)}</span><strong>${r.count} · ${r.uniqueActors} persona(s)${r.conversionFromPrev == null ? '' : ' · ' + r.conversionFromPrev + '%'}</strong></div>`).join('')}
      </div>`;
    }
    async function decideReservationUi(folio, decision) {
      const holder = state.partnerRegistry.find(a => (a.passes || []).some(p => p.folio === folio));
      const pass = holder && holder.passes.find(p => p.folio === folio);
      if (!pass) return;
      let res = { ok: false };
      if (state.cloudEnabled && state.cloudUser && window.HXCloud && window.HXCloud.cloud.decideReservation) {
        try { res = await window.HXCloud.cloud.decideReservation(folio, decision, ''); } catch (_) {}
      }
      if (!res.ok) {
        const local = F.reservationDecision(pass, decision);
        if (!local.ok) { state.dashNotice = local.message || 'Esa reserva ya fue decidida.'; renderAfterPhone(); return; }
        Object.assign(pass, local.pass);
      } else if (res.pass) Object.assign(pass, res.pass);
      state.dashNotice = decision === 'aceptada'
        ? 'Reserva aceptada. El explorador ya ve su pase activo.'
        : 'Reserva rechazada. El pase quedó cancelado.';
      savePartnerRegistry();
      renderAfterPhone();
    }
    function stopDriverQrCamera() {
      if (driverQrTimer) { clearInterval(driverQrTimer); driverQrTimer = null; }
      if (driverQrStream) { driverQrStream.getTracks().forEach(t => t.stop()); driverQrStream = null; }
      const v = document.getElementById('driver-qr-video');
      if (v) v.srcObject = null;
    }
    async function verifyDriverQr(raw) {
      const trip = driverActiveTrip();
      if (!trip) { state.driverQrMessage = 'No hay un viaje esperando verificación.'; renderAfterPhone(); return; }
      const text = String(raw || '').trim();
      const payload = text.includes('|') ? text
        : 'HYPE-WALLET|' + text.toUpperCase() + '|||' + trip.id + '|' + (trip.driverUid || '');
      const parsed = F.parseQrPayload(payload);
      const pass = state.partnerRegistry.flatMap(a => a.passes || []).find(p => p.folio === parsed.folio);
      const check = F.checkTripQr(trip, payload, { pass, online: navigator.onLine !== false });
      if (!check.ok) {
        state.driverQrMessage = check.message;
        trip.qrAttempts = (trip.qrAttempts || 0) + 1;
        if (window.HXCloud && state.cloudUser) {
          window.HXCloud.cloud.recordTripEvent(trip.id, { type: check.pendingSync ? 'qr-pendiente-sincronizar' : 'qr-rechazado', reason: check.reason, folio: parsed.folio });
          if (!check.pendingSync) {
            try { await window.HXCloud.cloud.updateTrip(trip.id, { qrAttempts: trip.qrAttempts }); } catch (_) {}
          }
        }
        renderAfterPhone(); return;
      }
      const now = Date.now();
      try {
        if (window.HXCloud && state.cloudUser) {
          await window.HXCloud.cloud.updateTrip(trip.id, { qrVerifiedAt: now, qrUsedAt: now });
          window.HXCloud.cloud.recordTripEvent(trip.id, { type: 'qr-verificado', folio: parsed.folio });
        }
        trip.qrVerifiedAt = now; trip.qrUsedAt = now;
        state.driverQrMessage = check.message;
        state.driverQrCameraOpen = false;
        stopDriverQrCamera();
      } catch (_) {
        state.driverQrMessage = 'No se pudo sincronizar la verificación. El viaje no se marcó como verificado; inténtalo con señal.';
      }
      renderAfterPhone();
    }
    async function startDriverQrCamera() {
      const video = document.getElementById('driver-qr-video');
      if (!video || driverQrStream) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        state.driverQrMessage = 'Cámara no disponible en este dispositivo. Escribe el folio del explorador para verificar con el mismo registro.';
        const el = document.getElementById('driver-qr-message');
        if (el) el.textContent = state.driverQrMessage;
        return;
      }
      try {
        driverQrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = driverQrStream;
        await video.play();
        if ('BarcodeDetector' in window) {
          const detector = new BarcodeDetector({ formats: ['qr_code'] });
          driverQrTimer = setInterval(async () => {
            if (!driverQrStream) return;
            try {
              const codes = await detector.detect(video);
              if (codes && codes.length) verifyDriverQr(codes[0].rawValue);
            } catch (_) {}
          }, 450);
        } else {
          state.driverQrMessage = 'La cámara está abierta, pero este navegador no lee QR automáticamente. Escribe el folio para verificar.';
          const el = document.getElementById('driver-qr-message');
          if (el) el.textContent = state.driverQrMessage;
        }
      } catch (_) {
        state.driverQrMessage = 'No se pudo abrir la cámara. Revisa el permiso o escribe el folio del explorador.';
        const el = document.getElementById('driver-qr-message');
        if (el) el.textContent = state.driverQrMessage;
      }
    }
    function bindExtraFeatureButtons(root) {
      const qsa = (sel) => (root || document).querySelectorAll(sel);
      qsa('[data-notice-pref]').forEach(b => {
        if (b.dataset.boundNoticePref) return; b.dataset.boundNoticePref = '1';
        b.addEventListener('click', () => {
          const key = b.dataset.noticePref;
          setNoticePref(key, !noticePrefs()[key]);
          renderAfterPhone();
        });
      });
      qsa('[data-enable-notifications]').forEach(b => {
        if (b.dataset.boundNotifications) return; b.dataset.boundNotifications = '1';
        b.addEventListener('click', activateNotifications);
      });
      qsa('[data-open-services]').forEach(b => {
        if (b.dataset.boundOpenServices) return; b.dataset.boundOpenServices = '1';
        b.addEventListener('click', () => {
          state.walletOpen = false; state.quickTaxiSheet = false; state.hxDrawerOpen = true; state.homeNav = 'Servicios';
          if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
        });
      });
      qsa('[data-open-wallet]').forEach(b => {
        if (b.dataset.boundOpenWallet) return; b.dataset.boundOpenWallet = '1';
        b.addEventListener('click', () => {
          state.walletOpen = true; state.quickTaxiSheet = false; state.hxDrawerOpen = false; state.homeNav = 'HYPE WALLET';
          if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
        });
      });
      qsa('[data-open-taxi]').forEach(b => {
        if (b.dataset.boundOpenTaxi) return; b.dataset.boundOpenTaxi = '1';
        b.addEventListener('click', () => {
          state.quickTaxiSheet = true; state.walletOpen = false; state.hxDrawerOpen = false; state.homeNav = 'Taxi';
          if (state.screen !== 'home') setScreen('home'); else renderAfterPhone();
        });
      });
      qsa('[data-go-interview]').forEach(b => {
        if (b.dataset.boundGoInterview) return; b.dataset.boundGoInterview = '1';
        b.addEventListener('click', () => setScreen('partner-interview'));
      });
      qsa('[data-go-dashboard]').forEach(b => {
        if (b.dataset.boundGoDashboard) return; b.dataset.boundGoDashboard = '1';
        b.addEventListener('click', () => { state.driverShell = false; state.dashModule = ''; setScreen('partner-dashboard'); });
      });
      qsa('[data-aura-open]').forEach(b => {
        if (b.dataset.boundAuraOpen) return; b.dataset.boundAuraOpen = '1';
        b.addEventListener('click', () => {
          const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === b.dataset.auraOpen);
          if (!card) { state.searchFeedback = 'Ese servicio ya no está activo.'; renderAfterPhone(); return; }
          if (card.categoryId === 'movilidad') {
            state.taxiType = card.type; state.quickTaxiSheet = true; state.auraOpen = false; renderAfterPhone(); return;
          }
          state.selectedCategory = card.categoryId;
          state.selectedServiceOption = card.type;
          state.hxDrawerOpen = true; state.auraOpen = false; state.homeNav = 'Servicios';
          renderAfterPhone();
        });
      });
      qsa('[data-repeat-card]').forEach(b => {
        if (b.dataset.boundRepeatCard) return; b.dataset.boundRepeatCard = '1';
        b.addEventListener('click', () => { state.repeatPending = true; reserveCardById(b.dataset.repeatCard); });
      });
      qsa('[data-progress-module]').forEach(b => {
        if (b.dataset.boundProgress) return; b.dataset.boundProgress = '1';
        b.addEventListener('click', () => {
          const mod = b.dataset.progressModule;
          const key = b.dataset.progressKey || '';
          const catId = b.dataset.progressCategory || '';
          if (mod === 'aura') { setScreen('partner-interview'); return; }
          state.driverShell = false;
          state.accountMode = 'aliado';
          if (mod === 'servicios' && catId) {
            const acc = currentAccount();
            const svc = acc && acc.services.find(x => x.categoryId === catId);
            if (key === 'fotos') {
              state.dashModule = 'servicios'; state.showServiceForm = false;
              state.dashFocus = '[data-media-upload="' + catId + '"]';
            } else {
              if (svc) fillDraftFromService(svc); else fillDraftFromLine(catId);
              state.dashModule = 'servicios'; state.showServiceForm = true;
              state.dashFocus = key === 'boarding-points'
                ? '[data-draft-boarding-label="boarding-' + (H.isCompleteBoardingPoint(state.draftBoardingPoints[0]) ? '2' : '1') + '"]'
                : key === 'servicio' ? '#draft-price' : '#draft-name';
            }
          } else {
            state.dashModule = mod === 'panel' ? '' : mod;
          }
          if (state.screen !== 'partner-dashboard') setScreen('partner-dashboard'); else renderAfterPhone();
        });
      });
      qsa('[data-reservation-decision]').forEach(b => {
        if (b.dataset.boundReservationDecision) return; b.dataset.boundReservationDecision = '1';
        b.addEventListener('click', () => {
          const [folio, decision] = String(b.dataset.reservationDecision || '').split(':');
          decideReservationUi(folio, decision);
        });
      });
      qsa('[data-rate-explorer-trip]').forEach(b => {
        if (b.dataset.boundRateExplorer) return; b.dataset.boundRateExplorer = '1';
        b.addEventListener('click', async () => {
          const [tripId, rating] = String(b.dataset.rateExplorerTrip || '').split(':');
          const trip = (state.myTrips || []).find(t => t.id === tripId);
          if (trip) trip.driverRatingByExplorer = Number(rating);
          if (window.HXCloud && state.cloudUser) {
            try { await window.HXCloud.cloud.updateTrip(tripId, { driverRatingByExplorer: Number(rating) }); } catch (_) {}
          }
          state.tripNotice = 'Gracias por calificar tu viaje.';
          renderAfterPhone();
        });
      });
    }
    async function shrinkImageFile(file, maxSide = 640) {
      return new Promise((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
        img.src = url;
      });
    }

    // OCR de menú en el navegador: Tesseract.js se carga solo al usarlo.
    let tesseractPromise = null;
    function loadTesseract() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      if (!tesseractPromise) {
        tesseractPromise = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
          script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('ocr-load'));
          script.onerror = () => reject(new Error('ocr-load'));
          document.head.appendChild(script);
        });
      }
      return tesseractPromise;
    }
    async function runMenuOcr(file, account) {
      state.menuOcr = { status: 'loading', progress: 0, items: [], message: 'Preparando lectura…' };
      state.menuError = ''; state.menuNotice = '';
      renderAfterPhone();
      try {
        const Tesseract = await loadTesseract();
        const logger = (m) => {
          if (m && typeof m.progress === 'number') {
            state.menuOcr.progress = Math.round(m.progress * 100);
            state.menuOcr.message = m.status === 'recognizing text' ? 'Leyendo tu menú…' : 'Preparando lectura…';
            const bar = document.getElementById('menu-ocr-bar');
            const label = document.getElementById('menu-ocr-label');
            if (bar) bar.style.width = state.menuOcr.progress + '%';
            if (label) label.textContent = state.menuOcr.message + ' ' + state.menuOcr.progress + '%';
          }
        };
        let result;
        try { result = await Tesseract.recognize(file, 'spa', { logger }); }
        catch (_) { result = await Tesseract.recognize(file, 'eng', { logger }); }
        const text = (result && result.data && result.data.text) || '';
        const items = H.parseMenuOcrText(text);
        if (!items.length) {
          state.menuOcr = { status: 'error', progress: 0, items: [],
            message: 'No se detectaron platillos en la foto. Quedó guardada como referencia; prueba con una foto más nítida y derecha, o agrega los platillos manualmente.' };
        } else {
          state.menuOcr = { status: 'review', progress: 100, items, message: '' };
        }
      } catch (_) {
        state.menuOcr = { status: 'error', progress: 0, items: [],
          message: 'No se pudo leer la foto en este momento. Quedó guardada como referencia y puedes agregar los platillos manualmente.' };
      }
      renderAfterPhone();
    }

    const promos = [
      { title: 'HX One · Taxi y Sal a comer', desc: '10 % de ahorro en traslados y prioridad en mesas.', badge: '1 / 3' },
      { title: 'Combo Mesa + Taxi redondo', desc: '15 % dto. al programar tu taxi de ida y regreso.', badge: '2 / 3' },
      { title: '10 % Cashback en Viajes y Cenas', desc: 'Saldo acreditado directo en tu Billetera HX.', badge: '3 / 3' }
    ];

    const heuristicsByScreen = {
      home: {
        title: '1. Mapa Geográfico Real (Mapbox GL + OSRM)',
        items: [
          { code: 'MAP', name: 'Mapa Real Interactivo (Zoom, Pan y Ruteo Vial)', before: 'Imagen estática sin navegación geográfica real', after: 'Integración con Mapbox GL JS (oscuro noche / claro día; MapLibre + CARTO Dark Matter sin token) y trazo vial real OSRM en Acapulco Diamante.' },
          { code: 'H8', name: 'Pantalla Completa + Divulgación Progresiva', before: 'Mitad de pantalla bloqueada por listas fijas', after: '100 % del viewport dedicado al mapa; invitado solo ve mapa, Mi GPS y Aura; al registrarse se libera la navegación de iconos Servicios / HYPE WALLET / Taxi y la hoja HYPE XPERIENCE de símbolos.' },
          { code: 'H1+H6', name: 'Etiqueta Viva de Ruta + GPS Real', before: 'Sin costo ni tiempo de traslado sobre el mapa', after: 'Cápsula flotante con minutos y tarifa de Taxi sobre la ruta real, más botón para alternar tu GPS real.' }
        ]
      },
      account: {
        title: '2. Cuenta: perfil y Preferencias',
        items: [
          { code: 'UI+H1', name: 'Isla de Perfil Flotante y Colapsable', before: 'Encabezado plano fijo + contraste 1.5:1 en avatar', after: 'Solo perfil y Preferencias: foto por el círculo verde de cámara o iniciales, datos personales, pago e historial.' },
          { code: 'H5+H7', name: 'Alergias elegidas por el explorador', before: 'Alergias ocultas en fila #17 sin vínculo a mesas', after: 'Nada preseleccionado; chips Mariscos/Nueces/Gluten/Lactosa + Otros escribible, sincronizado al Checkout.' }
        ]
      },
      detail: {
        title: '3. Ficha con FABs Superiores y Hoja Espacial',
        items: [
          { code: 'UI+H4', name: 'FABs Circulares + Barra Inferior Flotante Dual', before: 'Barras rígidas y modal descentrado pegado a la izquierda', after: 'FABs circulares traslúcidos arriba, isla flotante inferior "[Taxi 9 min | Elegir fecha]" y hoja modal flotante despegada.' },
          { code: 'H1', name: 'Cápsula Flotante de Pestañas con Scrollspy', before: 'Logo OpenTable cortado bajo pestañas planas', after: 'Cápsula segmentada flotante que actualiza su estado activo al hacer scroll.' }
        ]
      },
      onboarding: {
        title: '5. Registro progresivo Colaborador / Staff',
        items: [
          { code: 'ID', name: 'Cuenta única con selector de modo', before: 'Cuentas separadas por rol', after: 'Explorador / Colaborador en una sola cuenta, con WhatsApp OTP o Google/Facebook.' },
          { code: 'VER', name: 'Verificación por estados', before: 'Perfil visible sin revisión', after: 'Borrador y En revisión no aparecen en el mapa; solo Activo es público.' }
        ]
      },
      checkout: {
        title: '4. Checkout Flotante + Flujo Opcional de Taxi',
        items: [
          { code: 'UI+H5', name: 'Isla Flotante de Pago y Variantes en Cristal', before: 'Barra inferior plana sin monto MXN y políticas opuestas', after: 'Isla de confirmación suspendida sobre el scroll + tarjetas flotantes para Garantía MXN 0 y Prepago 100 % abonable.' },
          { code: 'H3+H7', name: 'Flujo Post-Reserva de Taxi + Alcance Alergias', before: 'Sin verificación de invitados ni opción de traslado', after: 'Verificación manual (Solo a mí / Mías + Inv. / Solo Inv.) y paso opcional flotante para pedir o programar Taxi.' }
        ]
      }
    };

    // ================= MAPBOX GL + MAPLIBRE FALLBACK + OSRM REAL MAP ENGINE =================
    // Con token público Mapbox (pk.) en mapbox-config.js usa Mapbox GL JS y
    // los estilos dark-v11 / light-v11. Sin token usa MapLibre GL JS con los
    // estilos vectoriales CARTO Dark Matter / Positron (gratis, sin token).
    // La interfaz, marcadores y ruta son los mismos en ambos casos.
    const mapState = {
      map: null,
      gl: null,
      provider: null,
      theme: null,
      canvasEl: null,
      restMarkers: {},
      driverMarkers: {},
      taxiMarkers: {},
      userMarker: null,
      etaMarker: null,
      styleReady: false,
      pendingRoute: null,
      lastFocusedKey: null,
      routeCache: {},
      fetchToken: 0,
      mapboxFailed: false
    };

    // Mapbox carga async sin bloquear el splash ni el primer pintado:
    // Explorar pinta con el fondo/pines SVG y al llegar Mapbox repinta.
    window.__hxMapboxLoaded = () => {
      window.__hxMapboxState = window.mapboxgl ? 'ready' : 'failed';
      if (state.screen === 'home') renderAfterPhone();
    };
    let mapLibrePromise = null;
    function loadMapLibre() {
      if (window.maplibregl) return Promise.resolve(window.maplibregl);
      if (!mapLibrePromise) {
        mapLibrePromise = new Promise((resolve, reject) => {
          const css = document.createElement('link');
          css.rel = 'stylesheet';
          css.href = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
          document.head.appendChild(css);
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
          script.onload = () => window.maplibregl ? resolve(window.maplibregl) : reject(new Error('maplibre-load'));
          script.onerror = () => reject(new Error('maplibre-load'));
          document.head.appendChild(script);
        }).catch(() => null);
      }
      return mapLibrePromise;
    }
    function mapProvider() {
      const token = String(window.HX_MAPBOX_TOKEN || '').trim();
      if (token.startsWith('pk.') && window.mapboxgl && !mapState.mapboxFailed) {
        return { name: 'mapbox', gl: window.mapboxgl, token };
      }
      if (window.maplibregl) {
        return { name: 'maplibre', gl: window.maplibregl, token: '' };
      }
      return null;
    }
    async function ensureMapProvider() {
      const provider = mapProvider();
      if (provider) return provider;
      await loadMapLibre();
      return mapProvider();
    }

    function mapStyleUrl(provider, isNight) {
      if (provider.name === 'mapbox') {
        return isNight ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
      }
      return isNight
        ? 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
        : 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';
    }

    function destroyMap() {
      if (mapState.map) {
        try { mapState.map.remove(); } catch (_) {}
      }
      mapState.map = null;
      mapState.gl = null;
      mapState.provider = null;
      mapState.theme = null;
      mapState.canvasEl = null;
      mapState.restMarkers = {};
      mapState.driverMarkers = {};
      mapState.taxiMarkers = {};
      mapState.userMarker = null;
      mapState.etaMarker = null;
      mapState.styleReady = false;
      mapState.pendingRoute = null;
      mapState.lastFocusedKey = null;
    }


    // Mini-mapas de entrevista: mapa real Mapbox/MapLibre, un pin por categoría.
    const miniMaps = [];
    function destroyMiniMaps() {
      while (miniMaps.length) { try { miniMaps.pop().remove(); } catch (_) {} }
    }
    function initMiniMap(el, opts) {
      const provider = mapProvider();
      if (!el) return false;
      if (!provider) {
        el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Cargando mapa…</div>';
        ensureMapProvider().then((ready) => {
          if (ready && el.isConnected !== false) initMiniMap(el, opts);
          else if (el.isConnected !== false) el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Mapa no disponible. Revisa tu conexión y vuelve a entrar.</div>';
        });
        return true;
      }
      if (provider.name === 'mapbox') provider.gl.accessToken = provider.token;
      const isNight = state.glassTheme === 'night';
      const rawPoints = Array.isArray(opts.points) ? opts.points : null;
      const points = rawPoints ? rawPoints.map((point, i) => ({
        ...point,
        id: point.id || ('boarding-' + (i + 1)),
        index: i + 1,
        lat: point.lat != null && point.lat !== '' ? Number(point.lat) : null,
        lng: point.lng != null && point.lng !== '' ? Number(point.lng) : null
      })) : null;
      const validPoint = (point) => point && Number.isFinite(point.lat) && Number.isFinite(point.lng)
        && point.lat !== 0 && point.lng !== 0;
      let selectedPointId = opts.selectedPointId || (points && points[0] && points[0].id) || '';
      const selectedPoint = points && points.find(p => p.id === selectedPointId && validPoint(p));
      const firstValid = points && points.find(validPoint);
      const hasPin = Number.isFinite(opts.lat) && Number.isFinite(opts.lng) && opts.lat && opts.lng;
      const centerPoint = selectedPoint || firstValid;
      const map = new provider.gl.Map({
        container: el, style: mapStyleUrl(provider, isNight),
        center: centerPoint ? [centerPoint.lng, centerPoint.lat]
          : hasPin ? [opts.lng, opts.lat] : [-99.839, 16.804],
        zoom: centerPoint || hasPin ? 14 : 12, attributionControl: { compact: true }
      });
      miniMaps.push(map);
      let marker = null;
      const markers = new Map();
      const place = (lng, lat) => {
        if (marker) marker.remove();
        const pinEl = document.createElement('div');
        pinEl.innerHTML = `<span class="w-10 h-10 rounded-full lg-pill-active flex items-center justify-center shadow-xl">${ic(opts.icon || 'pin', 'w-5 h-5')}</span>`;
        marker = new provider.gl.Marker({ element: pinEl, anchor: 'center' }).setLngLat([lng, lat]).addTo(map);
      };
      const renderPointMarkers = () => {
        for (const existing of markers.values()) existing.remove();
        markers.clear();
        if (!points) return;
        for (const point of points) {
          if (!validPoint(point)) continue;
          const pinEl = document.createElement('div');
          pinEl.className = 'hx-mini-boarding-marker' + (point.id === selectedPointId ? ' is-selected' : '');
          pinEl.setAttribute('aria-label', 'Punto de abordaje ' + point.index + (point.label ? ': ' + point.label : ''));
          pinEl.innerHTML = `<span>${point.index}</span>`;
          const pointMarker = new provider.gl.Marker({ element: pinEl, anchor: 'center' })
            .setLngLat([point.lng, point.lat]).addTo(map);
          markers.set(point.id, pointMarker);
        }
      };
      if (points) {
        renderPointMarkers();
        const validPoints = points.filter(validPoint);
        if (validPoints.length > 1 && provider.gl.LngLatBounds) {
          try {
            const bounds = new provider.gl.LngLatBounds();
            validPoints.forEach(p => bounds.extend([p.lng, p.lat]));
            map.fitBounds(bounds, { padding: 46, maxZoom: 14, duration: 0 });
          } catch (_) {}
        }
      } else if (hasPin) place(opts.lng, opts.lat);
      if (opts.editable) map.on('click', (e) => {
        if (points) {
          const point = points.find(p => p.id === selectedPointId) || points[0];
          if (!point) return;
          point.lat = e.lngLat.lat;
          point.lng = e.lngLat.lng;
          renderPointMarkers();
          opts.onPick(e.lngLat.lat, e.lngLat.lng, point.id);
        } else {
          place(e.lngLat.lng, e.lngLat.lat);
          opts.onPick(e.lngLat.lat, e.lngLat.lng);
        }
      });
      setTimeout(() => { try { map.resize(); } catch (_) {} }, 80);
      return true;
    }

    function buildCurvedFallbackCoords(uLat, uLng, rLat, rLng) {
      const pts = [];
      const midLat = (uLat + rLat) / 2 + (rLng - uLng) * 0.14;
      const midLng = (uLng + rLng) / 2 - (rLat - uLat) * 0.14;
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const lat = (1 - t) * (1 - t) * uLat + 2 * (1 - t) * t * midLat + t * t * rLat;
        const lng = (1 - t) * (1 - t) * uLng + 2 * (1 - t) * t * midLng + t * t * rLng;
        pts.push([lat, lng]);
      }
      return pts;
    }

    function drawRouteLine(coords, isNight) {
      const map = mapState.map;
      if (!map) return;
      if (!mapState.styleReady) {
        mapState.pendingRoute = { coords, isNight };
        return;
      }
      const color = isNight ? '#8e8e93' : '#8e8e93';
      const data = {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: coords.map(([lat, lng]) => [lng, lat])
        }
      };
      const source = map.getSource('hx-route');
      if (source) {
        source.setData(data);
        map.setPaintProperty('hx-route-glow', 'line-color', color);
        map.setPaintProperty('hx-route-line', 'line-color', color);
        return;
      }
      map.addSource('hx-route', { type: 'geojson', data });
      map.addLayer({
        id: 'hx-route-glow',
        type: 'line',
        source: 'hx-route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': color, 'line-width': 9, 'line-opacity': 0.22 }
      });
      map.addLayer({
        id: 'hx-route-line',
        type: 'line',
        source: 'hx-route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': color,
          'line-width': 3.6,
          'line-opacity': 0.95,
          'line-dasharray': [2.2, 1.4]
        }
      });
    }

    function drawRouteAndEta(coords, activeRest, isNight) {
      if (!mapState.map || !mapState.gl) return;
      drawRouteLine(coords, isNight);

      if (mapState.etaMarker) {
        mapState.etaMarker.remove();
        mapState.etaMarker = null;
      }
      const midPt = coords[Math.floor(coords.length / 2)] || [activeRest.lat, activeRest.lng];
      const etaEl = document.createElement('div');
      etaEl.className = 'lg-map-marker';
      etaEl.style.zIndex = '250';
      etaEl.innerHTML = `
        <div class="flex justify-center">
          <button type="button" class="lg-float-island px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-lg whitespace-nowrap">
            ${ic('taxi', 'w-3.5 h-3.5 ')}
            <span>${activeRest.etaMin} min · MXN ${activeRest.taxiFare}</span>
          </button>
        </div>
      `;
      etaEl.addEventListener('click', () => {
        state.hxDrawerOpen = false;
        state.quickTaxiSheet = true;
        renderAfterPhone();
      });
      mapState.etaMarker = new mapState.gl.Marker({ element: etaEl, anchor: 'center' })
        .setLngLat([midPt[1], midPt[0]])
        .addTo(mapState.map);
    }

    // Marcar origen A / destino B tocando el mapa real (Mapbox/MapLibre).
    function handleTaxiMapPick(lat, lng, pct) {
      if (!state.quickTaxiSheet || !state.taxiMarking) return false;
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
      if (state.taxiMarking === 'origen') {
        state.taxiOrigin = 'Punto marcado en el mapa';
        state.taxiOriginCoords = { lat, lng };
        if (pct) state.taxiOriginPin = pct;
      } else {
        state.taxiDest = 'Punto marcado en el mapa';
        state.taxiDestCoords = { lat, lng };
        if (pct) state.taxiDestPin = pct;
      }
      state.taxiMarking = '';
      renderAfterPhone();
      return true;
    }

    async function syncMap(canvasEl) {
      if (!canvasEl) return;
      const isNight = state.glassTheme === 'night';
      let provider = mapProvider();
      if (!provider && window.__hxMapboxState !== 'loading') {
        provider = await ensureMapProvider();
        if (state.screen !== 'home') return;
      }
      // Con Mapbox en camino no se espera red: pinta el fondo con pines
      // SVG y __hxMapboxLoaded repinta con el mapa real al llegar.
      const pins = window.HypeServices.mapPins(state.partnerRegistry);
      const drivers = window.HypeServices.driverPins(state.driverLocations)
        .filter(d => !(state.cloudUser && d.uid === state.cloudUser.uid));
      const selectDriver = (d) => {
        state.selectedDriverId = d.id;
        state.selectedMapPinId = '';
        if (!state.session) { state.intent = 'Pedir ' + d.serviceType + ' con ' + d.name; state.auraOpen = false; }
        renderAfterPhone();
      };
      const pinIcon = (pin) => pin.categoryId === 'mar-tours' ? 'anchor'
        : (window.HypeServices.SERVICE_CATEGORIES.find(c => c.id === pin.categoryId) || {}).icon || 'pin';
      const selectPin = (pin) => {
        state.selectedMapPinId = pin.id;
        state.pinCardMinimized = false;
        if (!state.session) { state.intent = 'Ver ' + pin.name + ' y reservar'; state.auraOpen = false; }
        renderAfterPhone();
      };

      if (!provider) {
        const proj = (lat, lng) => ({
          x: Math.max(4, Math.min(96, (lng + 99.98) / 0.26 * 100)),
          y: Math.max(6, Math.min(94, (16.92 - lat) / 0.20 * 100))
        });
        const showUser = state.usingLiveGps && state.userCoords;
        const u = showUser ? proj(state.userCoords.lat, state.userCoords.lng) : null;
        canvasEl.innerHTML = `
          <svg viewBox="0 0 360 700" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
            <rect width="360" height="700" fill="${isNight ? '#000000' : '#f2f2f7'}" />
            <path d="M 210,0 Q 275,95 360,155 L 360,0 Z" fill="${isNight ? '#1c1c1e' : '#e5e5ea'}" opacity="0.85" />
            <path d="M 0,515 Q 115,465 225,505 T 360,475 L 360,700 L 0,700 Z" fill="${isNight ? '#111111' : '#d1d1d6'}" opacity="0.92" />
            <path d="M 45,35 L 145,500 M 175,20 L 245,490 M 285,40 L 325,470 M 0,195 L 360,245 M 0,310 L 360,365" stroke="${isNight ? '#2c2c2e' : '#ffffff'}" stroke-width="4.5" fill="none" />
            <path d="M -15,470 Q 95,410 185,320 T 370,120" stroke="${isNight ? '#48484a' : '#ffffff'}" stroke-width="10" fill="none" stroke-linecap="round" />
          </svg>
          ${showUser ? `<div style="left:${u.x}%; top:${u.y}%;" class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
            <span class="relative w-3.5 h-3.5 rounded-full hx-user-dot border-2 border-white shadow"></span>
            <span class="mt-0.5 px-2 py-0.5 rounded-full lg-pill text-xs font-semibold whitespace-nowrap shadow">${USER_LOCATION_LABEL}</span>
          </div>` : ''}
          ${drivers.map(d => {
            const pos = proj(d.lat, d.lng);
            return `<button data-driver-pin="${escHtml(d.id)}" style="left:${pos.x}%; top:${pos.y}%;background:#FFFFFF;color:#000000;" class="fb-driver-btn pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shadow-lg border border-black/20">${ic('taxi', 'w-4 h-4')}<span>${escHtml(d.serviceType)}</span></button>`;
          }).join('')}
          ${pins.map(pin => {
            const pos = proj(pin.lat, pin.lng);
            const isSel = pin.id === state.selectedMapPinId;
            return `<button data-map-pin="${escHtml(pin.id)}" style="left:${pos.x}%; top:${pos.y}%;" aria-label="${escHtml(pin.name)}${pin.boardingPointLabel ? ', punto de abordaje ' + pin.boardingPointIndex + ': ' + escHtml(pin.boardingPointLabel) : ''}" class="fb-pin-btn pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shadow-lg ${isSel ? 'lg-pill-active scale-110' : 'lg-float-island'}">${ic(pinIcon(pin), 'w-3.5 h-3.5')}<span>${escHtml(pin.name)}${pin.boardingPointIndex ? ' · ' + pin.boardingPointIndex : ''}</span></button>`;
          }).join('')}
        `;
        canvasEl.onclick = (e) => {
          if (!state.quickTaxiSheet || !state.taxiMarking) return;
          const rect = canvasEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = Math.max(4, Math.min(96, Math.round((e.clientX - rect.left) / rect.width * 100)));
          const y = Math.max(6, Math.min(94, Math.round((e.clientY - rect.top) / rect.height * 100)));
          handleTaxiMapPick(16.92 - (y / 100) * 0.20, -99.98 + (x / 100) * 0.26, [x, y]);
        };
        canvasEl.querySelectorAll('.fb-driver-btn').forEach(b => {
          b.addEventListener('click', () => {
            const d = drivers.find(x => x.id === b.dataset.driverPin);
            if (d) selectDriver(d);
          });
        });
        canvasEl.querySelectorAll('.fb-pin-btn').forEach(b => {
          b.addEventListener('click', () => {
            const pin = pins.find(x => x.id === b.dataset.mapPin);
            if (pin) selectPin(pin);
          });
        });
        return;
      }

      if (mapState.map && mapState.canvasEl !== canvasEl) {
        destroyMap();
      }

      if (!mapState.map) {
        mapState.canvasEl = canvasEl;
        mapState.gl = provider.gl;
        mapState.provider = provider.name;
        if (provider.name === 'mapbox') {
          provider.gl.accessToken = provider.token;
        }
        mapState.styleReady = false;
        mapState.map = new provider.gl.Map({
          container: canvasEl,
          style: mapStyleUrl(provider, isNight),
          center: [-99.839, 16.804],
          zoom: 13,
          attributionControl: { compact: true }
        });
        mapState.theme = state.glassTheme;
        const onStyleReady = () => {
          mapState.styleReady = true;
          if (mapState.pendingRoute) {
            const pending = mapState.pendingRoute;
            mapState.pendingRoute = null;
            drawRouteLine(pending.coords, pending.isNight);
          }
        };
        mapState.map.on('click', (e) => {
          if (e && e.lngLat) handleTaxiMapPick(e.lngLat.lat, e.lngLat.lng);
        });
        mapState.map.on('load', onStyleReady);
        mapState.map.on('style.load', onStyleReady);
        mapState.map.on('error', () => {
          if (provider.name === 'mapbox' && !mapState.mapboxFailed) {
            mapState.mapboxFailed = true;
            destroyMap();
            loadMapLibre().then(() => { if (state.screen === 'home') renderAfterPhone(); });
          }
        });
      }

      // Tema día/noche: Mapbox dark-v11/light-v11 o CARTO Dark Matter/Positron
      if (mapState.theme !== state.glassTheme) {
        mapState.theme = state.glassTheme;
        mapState.styleReady = false;
        mapState.map.setStyle(mapStyleUrl(provider, isNight));
      }

      // Punto "Tú": solo con GPS real permitido; sin permiso no se dibuja.
      if (mapState.userMarker) {
        mapState.userMarker.remove();
        mapState.userMarker = null;
      }
      if (state.usingLiveGps && state.userCoords) {
      const userEl = document.createElement('div');
      userEl.className = 'lg-map-marker';
      userEl.style.zIndex = '200';
      userEl.innerHTML = `
        <div class="flex flex-col items-center pointer-events-none">
          <div class="relative w-7 h-7 flex items-center justify-center">
            <span class="gps-pulse-ring absolute inset-0 rounded-full hx-user-pulse"></span>
            <span class="relative w-3.5 h-3.5 rounded-full hx-user-dot border-2 border-white shadow"></span>
          </div>
          <span class="mt-0.5 px-2 py-0.5 rounded-full lg-pill text-xs font-semibold whitespace-nowrap shadow">
            ${USER_LOCATION_LABEL}
          </span>
        </div>
      `;
      mapState.userMarker = new mapState.gl.Marker({ element: userEl, anchor: 'center' })
        .setLngLat([state.userCoords.lng, state.userCoords.lat])
        .addTo(mapState.map);
      }

      // Pins A/B de taxi + ruta punteada sobre el mapa real.
      Object.values(mapState.taxiMarkers || {}).forEach(mk => mk.remove());
      mapState.taxiMarkers = {};
      [['A', state.taxiOriginCoords], ['B', state.taxiDestCoords]].forEach(([letter, coords]) => {
        if (!coords) return;
        const el = document.createElement('div');
        el.className = 'lg-map-marker';
        el.style.zIndex = '450';
        el.innerHTML = `<div class="w-8 h-8 rounded-full ${letter === 'A' ? 'lg-pill-active' : 'lg-fab'} flex items-center justify-center font-bold text-xs shadow-xl border border-black/20">${letter}</div>`;
        mapState.taxiMarkers[letter] = new mapState.gl.Marker({ element: el, anchor: 'center' })
          .setLngLat([coords.lng, coords.lat]).addTo(mapState.map);
      });
      const liveTrip = myActiveTrip();
      if (liveTrip && liveTrip.status === 'EN_CAMINO'
          && liveTrip.driverLat != null && liveTrip.originLat != null) {
        drawRouteLine(buildCurvedFallbackCoords(
          liveTrip.driverLat, liveTrip.driverLng,
          liveTrip.originLat, liveTrip.originLng), isNight);
      } else if (state.taxiOriginCoords && state.taxiDestCoords) {
        drawRouteLine(buildCurvedFallbackCoords(
          state.taxiOriginCoords.lat, state.taxiOriginCoords.lng,
          state.taxiDestCoords.lat, state.taxiDestCoords.lng), isNight);
      }

      // Pines de lugares registrados ACTIVE (pin de abordaje de la entrevista)
      Object.values(mapState.restMarkers).forEach(mk => mk.remove());
      mapState.restMarkers = {};
      if (mapState.etaMarker) { mapState.etaMarker.remove(); mapState.etaMarker = null; }
      pins.forEach(pin => {
        const isSel = pin.id === state.selectedMapPinId;
        const pinEl = document.createElement('div');
        pinEl.className = 'lg-map-marker';
        pinEl.style.zIndex = isSel ? '400' : '300';
        pinEl.innerHTML = `
          <div class="flex justify-center">
            <button type="button" aria-label="${escHtml(pin.name)}${pin.boardingPointLabel ? ', punto de abordaje ' + pin.boardingPointIndex + ': ' + escHtml(pin.boardingPointLabel) : ''}" class="px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shadow-lg ${isSel ? 'lg-pill-active scale-110' : 'lg-float-island'}">
              ${ic(pinIcon(pin), 'w-3.5 h-3.5')}
              <span>${escHtml(pin.name)}${pin.boardingPointIndex ? ' · ' + pin.boardingPointIndex : ''}</span>
            </button>
          </div>
        `;
        pinEl.addEventListener('click', () => selectPin(pin));
        const marker = new mapState.gl.Marker({ element: pinEl, anchor: 'center' })
          .setLngLat([pin.lng, pin.lat])
          .addTo(mapState.map);
        mapState.restMarkers[pin.id] = marker;
      });

      // Conductores HYPE TAXI en línea: pin taxi negro sobre píldora clara,
      // se mueve con cada actualización en vivo.
      Object.values(mapState.driverMarkers || {}).forEach(mk => mk.remove());
      mapState.driverMarkers = {};
      drivers.forEach(d => {
        const el = document.createElement('div');
        el.className = 'lg-map-marker';
        el.style.zIndex = '350';
        el.innerHTML = `
          <div class="flex justify-center">
            <button type="button" style="background:#FFFFFF;color:#000000;" class="px-2.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shadow-lg border border-black/20 transition-transform active:scale-95">
              ${ic('taxi', 'w-4 h-4')}<span>${escHtml(d.serviceType)}</span>
            </button>
          </div>`;
        el.addEventListener('click', () => selectDriver(d));
        mapState.driverMarkers[d.id] = new mapState.gl.Marker({ element: el, anchor: 'center' })
          .setLngLat([d.lng, d.lat])
          .addTo(mapState.map);
      });

      setTimeout(() => { if (mapState.map) mapState.map.resize(); }, 60);
    }

    function fmtTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function getActiveRest() {
      return RESTAURANTS[state.selectedPinId] || RESTAURANTS.cello;
    }

    function getPickupSuggestion(slotStr, etaMin) {
      if (slotStr.includes('7:00')) return `6:${60 - etaMin - 10} p. m.`;
      if (slotStr.includes('8:00')) return `7:${60 - etaMin - 10} p. m.`;
      if (slotStr.includes('8:30')) return `8:${30 - etaMin - 10 < 10 ? '0' : ''}${30 - etaMin - 10} p. m.`;
      if (slotStr.includes('9:30')) return `9:${30 - etaMin - 10 < 10 ? '0' : ''}${30 - etaMin - 10} p. m.`;
      return `10:${60 - etaMin - 10} p. m.`;
    }

    function buildKitchenPreview() {
      const ownerPart = (state.allergyScope !== 'guests_only' && state.checkedBookingProfileAllergies.length > 0)
        ? `Titular (Pedro): ${state.checkedBookingProfileAllergies.join(', ')}`
        : '';
      const guestPart = (state.allergyScope !== 'owner_only' && state.guests > 1 && state.guestAllergies.length > 0)
        ? `Invitados (${state.guests - 1}): ${state.guestAllergies.join(', ')}`
        : '';
      if (ownerPart && guestPart) return `${ownerPart} · ${guestPart}`;
      if (ownerPart) return `${ownerPart} (solo titular)`;
      if (guestPart) return `${guestPart} (solo invitados)`;
      return 'Sin alergias reportadas para esta mesa';
    }

    setInterval(() => {
      if (state.screen === 'checkout' && state.checkoutStep === 'form' && !state.timerExpired) {
        if (state.timerSec > 0) {
          state.timerSec--;
          const el = document.getElementById('live-timer-val');
          if (el) el.textContent = fmtTime(state.timerSec);
        } else {
          state.timerExpired = true;
      
    document.getElementById('enter-native-btn')?.addEventListener('click', () => {
      state.nativeMode = true;
      renderPhones();
    });

    document.getElementById('exit-native-btn')?.addEventListener('click', () => {
      state.nativeMode = false;
      renderPhones();
    });

    renderPhones();
        }
      }
    }, 1000);

    // ================= BEFORE SCREENS (Baseline Reference) =================
    function renderBeforePhone() {
      const box = document.getElementById('phone-before');
      if (!box) return;

      if (state.screen === 'home') {
        box.innerHTML = `
          <div class="px-3.5 pt-3 pb-2 border-b border-neutral-200 space-y-2 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-semibold">Ubicación actual</span><span>Notificaciones</span>
            </div>
            <div class="flex justify-between text-neutral-500 pt-1">
              <span class="hx-red-text line-through">Entrega</span>
              <span>Viajes</span>
              <span class="hx-red-text line-through">Recolección</span>
              <span class="text-neutral-900 font-bold border-b-2 border-neutral-900 pb-1">Sal a comer</span>
            </div>
          </div>
          <div class="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
            <div class="h-20 rounded-xl bg-neutral-100 border-2 border-red-400 flex flex-col items-center justify-center p-2 text-center">
              <span class="bg-white px-3 py-1 rounded-full shadow-sm font-medium">Consultar el mapa</span>
              <span class="hx-red-text font-semibold mt-1">Imagen estática sin pins ni FABs flotantes</span>
            </div>
            <div class=" border border-amber-300 p-2.5 rounded-lg ">
              Diseño plano pegado a los bordes, con reparto mezclado y sin funciones del Home de HX bajo el mapa.
            </div>
            <div class="rounded-xl border border-neutral-200 p-2.5 space-y-1.5">
              <div class="h-20 rounded-lg  flex items-center justify-center text-neutral-600 font-medium">Tarjeta plana · Meztizza</div>
              <div class="font-semibold">Meztizza Restaurante</div>
              <div class="flex gap-1.5">
                <span class="border border-neutral-300 rounded px-2 py-1">7:00 PM</span>
                <span class="border border-neutral-300 rounded px-2 py-1">8:00 PM</span>
              </div>
            </div>
          </div>
          <div class="p-2.5 bg-white border-t border-neutral-200 flex items-center gap-2 text-xs">
            <div class="px-2.5 py-1.5 rounded-full border">Perfil</div>
            <div class="flex-1 rounded-full border px-3 py-1.5 text-neutral-400">Buscar</div>
            <div class="px-2.5 py-1.5 rounded-full border-2 border-red-500  hx-red-text font-semibold">Carrito (1)</div>
          </div>
        `;
      } else {
        box.innerHTML = `
          <div class="flex-1 flex flex-col items-center justify-center p-6 space-y-2 text-center text-xs">
            <div class="font-semibold text-neutral-900">Versión anterior (baseline)</div>
            <div class="text-neutral-500">Esta pantalla no existía en el diseño plano original. Cambia a “Después (Liquid Glass)” para ver el flujo actual.</div>
          </div>
        `;
      }
    }

    // Pantallas del flujo actual (Cuenta, registro, entrevista, admin,
    // panel de colaborador, ficha y checkout) en el box Después/nativo.
    // Paneles propios liquid glass para fecha/hora/unidad: los selectores
    // nativos de Android no se pueden pintar con el diseño de la página.
    const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    function pickerButton(kind, target, value, placeholder) {
      const label = value
        ? (kind === 'date' ? formatPickerDate(value) : value)
        : placeholder;
      return `<button type="button" class="glass-picker-btn w-full lg-fab rounded-2xl px-3.5 py-2.5 font-semibold text-left" data-kind="${kind}" data-target="${target}">${escHtml(label)}</button><input id="${target}" type="hidden" value="${escHtml(value || '')}" />`;
    }
    function formatPickerDate(v) {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
      return m ? `${Number(m[3])} ${MESES[Number(m[2]) - 1].slice(0, 3).toLowerCase()} ${m[1]}` : v;
    }
    function openPicker(kind, target) {
      const current = document.getElementById(target)?.value || '';
      const now = new Date();
      let y = now.getFullYear(), mo = now.getMonth(), sel = current;
      const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(current);
      if (dm) { y = Number(dm[1]); mo = Number(dm[2]) - 1; }
      let hh = 12, mm = 0;
      const tm = /^(\d{2}):(\d{2})$/.exec(current);
      if (tm) { hh = Number(tm[1]); mm = Number(tm[2]); }
      state.picker = { kind, target, sel, y, mo, hh, mm };
      renderPhones();
    }
    function closePicker(accept) {
      const pk = state.picker;
      if (!pk) return;
      if (accept) {
        const value = pk.kind === 'time' ? String(pk.hh).padStart(2, '0') + ':' + String(pk.mm).padStart(2, '0') : pk.sel;
        state.picker = null;
        renderPhones();
        const input = document.getElementById(pk.target);
        if (input) { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); }
        const btn = document.querySelector(`.glass-picker-btn[data-target="${pk.target}"]`);
        if (btn) btn.textContent = pk.kind === 'date' ? formatPickerDate(value) : value;
        return;
      }
      state.picker = null;
      renderPhones();
    }
    function renderPickerOverlay(box) {
      document.querySelectorAll('.glass-picker-btn').forEach(b => b.addEventListener('click', () => openPicker(b.dataset.kind, b.dataset.target)));
      const pk = state.picker;
      if (!pk) return;
      let body = '';
      if (pk.kind === 'date') {
        const first = new Date(pk.y, pk.mo, 1).getDay();
        const days = new Date(pk.y, pk.mo + 1, 0).getDate();
        let cells = '';
        for (let i = 0; i < first; i++) cells += '<span></span>';
        for (let d = 1; d <= days; d++) {
          const v = `${pk.y}-${String(pk.mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          cells += `<button type="button" data-pick-day="${v}" class="py-2 rounded-full font-bold ${pk.sel === v ? 'lg-pill-active' : 'lg-pill'}">${d}</button>`;
        }
        body = `
          <div class="flex items-center gap-2">
            <button type="button" id="pick-prev" class="w-9 h-9 rounded-full lg-fab font-bold" aria-label="Mes anterior">‹</button>
            <div class="flex-1 text-center font-bold">${MESES[pk.mo]} de ${pk.y}</div>
            <button type="button" id="pick-next" class="w-9 h-9 rounded-full lg-fab font-bold" aria-label="Mes siguiente">›</button>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="pick-year-down" class="px-3 py-1.5 rounded-full lg-fab font-bold">− año</button>
            <div class="flex-1 text-center lg-muted font-semibold">${pk.sel ? formatPickerDate(pk.sel) : 'Selecciona una fecha'}</div>
            <button type="button" id="pick-year-up" class="px-3 py-1.5 rounded-full lg-fab font-bold">+ año</button>
          </div>
          <div class="grid grid-cols-7 gap-1 text-center lg-muted font-bold"><span>D</span><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span></div>
          <div class="grid grid-cols-7 gap-1 text-center">${cells}</div>`;
      } else if (pk.kind === 'unit') {
        body = `
          <div class="space-y-1.5">
            ${H.SERVICE_UNITS.map(u => `<button type="button" data-pick-unit="${escHtml(u)}" aria-pressed="${pk.sel === u}" class="w-full text-left px-3.5 py-2.5 rounded-2xl font-bold ${pk.sel === u ? 'lg-pill-active' : 'lg-fab'}">${escHtml(u)}</button>`).join('')}
          </div>`;
      } else {
        const step = (id, label) => `<button type="button" id="${id}" class="w-10 h-10 rounded-full lg-fab font-bold text-base">${label}</button>`;
        body = `
          <div class="flex items-center justify-center gap-3 py-2">
            <div class="text-center space-y-2">${step('pick-h-up', '+')}<div class="text-3xl font-bold">${String(pk.hh).padStart(2, '0')}</div>${step('pick-h-down', '−')}</div>
            <div class="text-3xl font-bold">:</div>
            <div class="text-center space-y-2">${step('pick-m-up', '+')}<div class="text-3xl font-bold">${String(pk.mm).padStart(2, '0')}</div>${step('pick-m-down', '−')}</div>
          </div>`;
      }
      const overlay = document.createElement('div');
      overlay.className = 'absolute inset-0 z-50 flex items-end sm:items-center justify-center p-3';
      overlay.style.background = 'rgba(0,0,0,.45)';
      overlay.innerHTML = `
        <div class="lg-float-island rounded-[28px] p-4 w-full max-w-sm space-y-3 text-xs" role="dialog" aria-label="${pk.kind === 'date' ? 'Selecciona una fecha' : pk.kind === 'unit' ? 'Selecciona la unidad de cobro' : 'Selecciona una hora'}">
          <div class="font-bold text-sm">${pk.kind === 'date' ? 'Selecciona una fecha' : pk.kind === 'unit' ? 'Selecciona la unidad de cobro' : 'Selecciona una hora'}</div>
          ${body}
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" id="pick-cancel" class="py-2.5 rounded-full lg-fab font-bold">Cancelar</button>
            <button type="button" id="pick-accept" class="py-2.5 rounded-full lg-pill-active font-bold">Aceptar</button>
          </div>
        </div>`;
      box.appendChild(overlay);
      overlay.addEventListener('click', (e) => { if (e.target === overlay) closePicker(false); });
      overlay.querySelector('#pick-cancel')?.addEventListener('click', () => closePicker(false));
      overlay.querySelector('#pick-accept')?.addEventListener('click', () => closePicker(true));
      overlay.querySelector('#pick-prev')?.addEventListener('click', () => { pk.mo--; if (pk.mo < 0) { pk.mo = 11; pk.y--; } renderPhones(); });
      overlay.querySelector('#pick-next')?.addEventListener('click', () => { pk.mo++; if (pk.mo > 11) { pk.mo = 0; pk.y++; } renderPhones(); });
      overlay.querySelector('#pick-year-down')?.addEventListener('click', () => { pk.y--; renderPhones(); });
      overlay.querySelector('#pick-year-up')?.addEventListener('click', () => { pk.y++; renderPhones(); });
      overlay.querySelectorAll('[data-pick-day]').forEach(b => b.addEventListener('click', () => { pk.sel = b.dataset.pickDay; renderPhones(); }));
      overlay.querySelectorAll('[data-pick-unit]').forEach(b => b.addEventListener('click', () => { pk.sel = b.dataset.pickUnit; renderPhones(); }));
      const adj = (id, fn) => overlay.querySelector('#' + id)?.addEventListener('click', () => { fn(); renderPhones(); });
      adj('pick-h-up', () => { pk.hh = (pk.hh + 1) % 24; });
      adj('pick-h-down', () => { pk.hh = (pk.hh + 23) % 24; });
      adj('pick-m-up', () => { pk.mm = (pk.mm + 5) % 60; });
      adj('pick-m-down', () => { pk.mm = (pk.mm + 55) % 60; });
    }

    function renderAfterScreens(box) {
      if (state.screen === 'account') {
        const acc = currentAccount();
        const allergies = acc ? acc.profile.allergies : state.profileAllergies;
        const customAllergies = allergies.filter(a => !ALL_PROFILE_ALLERGIES.includes(a));
        const photo = acc ? acc.profile.photo : state.guestPhoto;
        const initials = acc
          ? (acc.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'HX')
          : 'HX';
        const isCollab = acc && (Object.keys(acc.lines).length > 0 || acc.services.length > 0);
        const hasActive = acc && (Object.values(acc.lines).some(l => l.status === 'ACTIVE') || acc.services.some(svc => svc.status === 'ACTIVE'));
        const reservas = acc ? acc.passes.filter(ps => ps.categoryId !== 'movilidad') : [];
        const viajes = acc ? acc.passes.filter(ps => ps.categoryId === 'movilidad') : [];
        // Perfil según modo activo (Pedro 2027-01-01): su cuenta especial
        // en Administrador ve perfil One By Pro, no el de explorador.
        const isAdminProfile = !!(acc && state.cloudIsAdmin && state.accountViewMode === 'Administrador');
        const adminPending = isAdminProfile ? window.HypeServices.adminAlerts(state.partnerRegistry, {}).length : 0;
        const adminTotals = isAdminProfile
          ? window.HypeServices.adminAnalytics(state.partnerRegistry, { period: 'todo' }).totals : null;
        box.innerHTML = `
          <div class="flex-1 overflow-y-auto px-3 pt-2 pb-28 space-y-2 text-xs hx-content hx-account-screen">
            <header class="hx-account-header lg-float-card">
              <button type="button" id="account-back-btn" class="hx-account-back" aria-label="Volver a Explorar" title="Volver a Explorar">${ic('arrowLeft', 'w-5 h-5')}</button>
              <h1 class="hx-account-title">Cuenta</h1>
              <span class="hx-account-header-actions">${hxBellHtml('cuenta')}${hxAccountModes().length ? hxModeSwitchHtml() : ''}</span>
            </header>
            ${notificationsPanelHtml('cuenta')}
            ${modeHintHtml()}
            <div class="lg-float-card rounded-3xl p-3 space-y-2 hx-account-card hx-profile-card">
              <div class="flex items-center gap-3">
                <span class="hx-account-avatar-wrap">
                  ${hxProfileHtml('avatar-cam-btn')}
                  <button type="button" id="profile-photo-btn" class="cam-badge" aria-label="${photo ? 'Cambiar foto de perfil desde tu dispositivo' : 'Subir foto de perfil desde tu dispositivo'}">${ic('camera', 'w-4 h-4')}</button>
                </span>
                <input id="profile-photo-input" type="file" accept="image/*" class="hidden" />
                <div class="min-w-0 flex-1">
                  <div class="hx-profile-name font-bold" title="${acc ? escHtml(acc.name) : 'Invitado'}">${acc ? escHtml(acc.name) : 'Invitado'}</div>
                  ${isAdminProfile ? '<div class="lg-muted font-bold">Administrador One By Pro</div><div class="lg-muted">Apariencia</div>'
                    : acc ? '<div class="lg-muted">Apariencia</div>' : '<div class="lg-muted">Explora sin cuenta. Regístrate cuando quieras.</div>'}
                </div>
                <button id="theme-toggle-btn" class="hx-theme-btn px-3 py-1.5 rounded-full lg-fab font-bold shrink-0" aria-label="Cambiar apariencia, ahora ${state.glassTheme === 'day' ? 'claro' : 'oscuro'}">${state.glassTheme === 'day' ? 'Claro' : 'Oscuro'}</button>
              </div>
              ${acc ? `
                ${isAdminProfile
                  ? '<button type="button" data-admin-profile-go="pendientes" class="w-full py-2 rounded-full lg-pill-active font-bold hx-profile-toggle">Abrir panel One By Pro</button>'
                  : `<button id="profile-toggle" class="w-full py-2 rounded-full lg-pill-active font-bold hx-profile-toggle" aria-expanded="${state.profileOpen}">${state.profileOpen ? 'Ocultar mi perfil' : 'Ver mi perfil'}</button>`}
              ` : `
                <div class="space-y-2">
                  <button id="acc-open-auth" class="w-full py-3 rounded-full lg-pill-active font-bold">Crear Cuenta</button>
                  <div class="grid grid-cols-2 gap-2">
                    <button id="acc-open-login" class="py-2.5 rounded-full lg-fab font-bold">Iniciar sesión</button>
                    <button id="acc-explore" class="py-2.5 rounded-full lg-fab font-bold">Seguir explorando</button>
                  </div>
                </div>`}
            </div>

            ${acc && state.profileOpen && !isAdminProfile ? `
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Mi perfil</div>
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold">Datos personales</div>
                <label class="block space-y-1"><span class="font-semibold">Nombre</span>
                  <input id="profile-name" value="${escHtml(acc.name)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="name" /></label>
                <label class="block space-y-1"><span class="font-semibold">Cumpleaños</span>
                  ${pickerButton('date', 'profile-birthday', acc.profile.birthday, 'Selecciona tu cumpleaños')}</label>
                <label class="block space-y-1"><span class="font-semibold">Correo electrónico</span>
                  <input id="profile-email" type="email" value="${escHtml(acc.email)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="email" /></label>
                ${photo ? `<div class="flex items-center gap-3"><span class="font-semibold flex-1">Foto de perfil</span><button id="profile-photo-remove" class="px-3.5 py-2 rounded-full lg-fab font-bold">Quitar foto</button></div>` : ''}
                <label class="block space-y-1"><span class="font-semibold">Número de teléfono</span>
                  <input id="profile-phone" type="tel" value="${escHtml(acc.profile.phone || acc.whatsapp || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="tel" /></label>
              </div>
              <div class="lg-float-card rounded-3xl p-4 space-y-2">
                <div class="font-bold">Datos de pago</div>
                <div class="flex justify-between gap-3 py-1"><span class="lg-muted">HYPE WALLET</span><strong>En la pantalla inicial</strong></div>
                <div class="flex justify-between gap-3 py-1"><span class="lg-muted">Método de pago</span><strong>Sin método guardado</strong></div>
              </div>
              <div class="lg-float-card rounded-3xl p-4 space-y-2">
                <div class="font-bold">Historial</div>
                <div class="lg-fab rounded-2xl p-3"><strong>Reservas</strong><div class="lg-muted">${reservas.length ? reservas.map(ps => escHtml(ps.name) + ' · ' + escHtml(ps.folio) + ' · ' + escHtml(F.passStatusLabel(ps))).join('<br>') : 'Aún no tienes reservas en tu historial.'}</div></div>
                <div class="lg-fab rounded-2xl p-3"><strong>Viajes</strong><div class="lg-muted">${viajes.length ? viajes.map(ps => escHtml(ps.name) + ' · ' + escHtml(ps.folio) + ' · ' + escHtml(F.passStatusLabel(ps))).join('<br>') : 'Aún no tienes viajes en tu historial.'}</div></div>
              </div>
            </div>` : ''}
            ${state.cloudUser && state.cloudUser.email && !state.cloudUser.emailVerified ? `
            <div class="lg-float-card rounded-3xl p-4 space-y-2">
              <div class="font-bold">Verifica tu correo</div>
              <div class="lg-muted">Te enviamos un enlace a ${escHtml(state.cloudUser.email)}. Ábrelo para confirmar que el correo es tuyo; sin verificar no puede vincularse acceso staff a este correo.</div>
              <button id="acc-verify-email" class="w-full py-3 rounded-full lg-pill-active font-bold">Reenviar correo de verificación</button>
            </div>` : ''}
            ${isAdminProfile ? `
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Administración</div>
              <div class="lg-float-card rounded-3xl p-4 space-y-3 hx-admin-profile-card">
                <div class="flex items-center gap-3">
                  <div class="flex-1 min-w-0"><div class="font-bold">Pendientes por revisar</div>
                  <div class="lg-muted">${adminPending ? 'Decisiones, evidencia u horarios por rectificar.' : 'Sin pendientes por revisar.'}</div></div>
                  <strong class="hx-admin-profile-count" aria-label="${adminPending} pendientes">${adminPending}</strong>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="lg-muted">Ventas</div><strong>${moneyMXN(adminTotals.sales)}</strong></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="lg-muted">Reservas</div><strong>${adminTotals.reservations}</strong></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="lg-muted">Comisión Hype</div><strong>${moneyMXN(adminTotals.commission)}</strong></div>
                </div>
                <div class="lg-muted">Resumen histórico real. Los pases pendientes de aceptación no cuentan como venta hasta aceptarse.</div>
                <div class="grid grid-cols-2 gap-2">
                  ${[['pendientes','Pendientes'],['resumen','Resumen'],['expediente','Expediente'],['operacion','Operación'],['corte','Corte']].map(([id,label]) =>
                    `<button type="button" data-admin-profile-go="${id}" class="py-2.5 rounded-full lg-fab font-bold">${label}</button>`).join('')}
                </div>
              </div>
              ${notificationHtml(false)}
            </div>` : ''}
            ${acc && !isAdminProfile ? `
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Actividad</div>
              ${favoritesHtml(acc)}
              ${repeatHtml(acc)}
            </div>` : ''}
            ${acc && !isAdminProfile && hasDriverAccess(acc) ? `<div class="lg-float-card rounded-3xl p-4 space-y-2">
              <div class="font-bold">Modo conductor</div>
              <div class="lg-muted">Tu unidad, documentos, pagos, calificación, viajes y ganancias propias.</div>
              <button id="acc-driver-mode" class="w-full py-3 rounded-full lg-fab font-bold">Modo conductor · Mis datos</button>
            </div>` : ''}
            ${isAdminProfile ? '' : `
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Preferencias</div>
              ${acc ? notificationHtml(false) : ''}
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div>
                  <div class="font-bold">Alergias alimentarias</div>
                  <div class="lg-muted">${allergies.length ? 'Seleccionaste ' + allergies.length + (allergies.length === 1 ? ' alergia: ' : ' alergias: ') + escHtml(allergies.join(', ')) + '.' : 'Sin alergias guardadas. Nada viene preseleccionado: tú eliges qué guardar en tu perfil.'}</div>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${ALL_PROFILE_ALLERGIES.concat(customAllergies).map(alg => {
                    const isOn = allergies.includes(alg);
                    return `<button data-palg="${escHtml(alg)}" class="prof-alg-btn px-3 py-2.5 rounded-full font-bold inline-flex items-center gap-1 ${isOn ? 'lg-pill-active' : 'lg-pill'}" aria-pressed="${isOn}">${isOn ? '✓ ' : ''}${escHtml(alg)}</button>`;
                  }).join('')}
                  <button id="allergy-other-toggle" class="px-3 py-2.5 rounded-full font-bold ${state.allergyOtherOpen ? 'lg-pill-active' : 'lg-pill'}" aria-pressed="${state.allergyOtherOpen}">Otros</button>
                </div>
                ${state.allergyOtherOpen ? `
                <div class="space-y-2">
                  <input id="allergy-other-input" type="text" placeholder="Escribe tu alergia en específico" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" />
                  <button id="allergy-other-add" class="w-full py-2.5 rounded-full lg-fab font-bold">Agregar alergia</button>
                </div>` : ''}
                ${allergies.length ? `<button id="save-allergies" class="w-full py-2.5 rounded-full lg-pill-active font-bold">${acc ? 'Guardar en mi perfil' : 'Guardar al crear mi cuenta'}</button>` : ''}
              </div>
            </div>

            `}
            ${isAdminProfile ? '' : (state.staffMemberships || []).length ? `<div class="lg-float-card rounded-3xl p-3.5 flex items-center gap-3">
              <div class="flex-1 min-w-0"><div class="font-bold">Mi acceso staff</div>
              <div class="lg-muted">${escHtml((scanStaffMembership() || blockedStaffMembership() || {}).businessName || 'Equipo Hype')} · ${escHtml(S.roleLabel((scanStaffMembership() || blockedStaffMembership() || {}).role))}</div></div>
              <button id="acc-staff-mode" class="hx-staff-action px-4 py-2.5 rounded-full lg-fab font-bold shrink-0">Entrar</button>
            </div>` : `<div class="lg-float-card rounded-3xl p-3.5 flex items-center gap-3">
              <div class="flex-1 min-w-0"><div class="font-bold">¿Te invitaron como staff?</div>
              <div class="lg-muted">Abre el enlace del dueño o escribe tu código corto para vincularlo a tu cuenta.</div></div>
              <button id="acc-staff-code" class="hx-staff-action px-4 py-2.5 rounded-full lg-fab font-bold shrink-0">Tengo un código</button>
            </div>`}
            ${(state.cloudIsAdmin || isCollab || isAdminProfile) ? '' : `
            <div class="lg-float-card rounded-3xl p-4 flex items-center gap-3">
              <div class="flex-1 min-w-0">
                <div class="font-bold">¿Ofreces un servicio?</div>
                <div class="lg-muted">Únete como colaborador con la misma cuenta. Aura te entrevista después de registrarte.</div>
              </div>
              <button id="acc-collab-cta" class="px-4 py-2.5 rounded-full lg-fab font-bold shrink-0">Quiero colaborar</button>
            </div>`}
            ${acc ? '<button id="acc-logout" class="w-full py-3 rounded-full lg-fab font-bold">Cerrar sesión</button>' : ''}
            <div class="hx-account-bottom-spacer" aria-hidden="true"></div>
          </div>
        `;

        document.getElementById('account-back-btn')?.addEventListener('click', () => {
          state.modeMenuOpen = false;
          state.notificationsOpen = false;
          state.hxDrawerOpen = false; state.walletOpen = false; state.quickTaxiSheet = false;
          state.homeNav = 'Explorar';
          setScreen('home');
        });
        box.querySelectorAll('[data-admin-profile-go]').forEach(b => b.addEventListener('click', () => {
          if (!state.cloudIsAdmin) return;
          setAccountViewMode('Administrador');
          state.adminSection = b.dataset.adminProfileGo;
          state.notificationsOpen = false;
          setScreen('admin-review');
        }));
        document.getElementById('acc-verify-email')?.addEventListener('click', async () => {
          if (!window.HXCloud) return;
          const res = await window.HXCloud.cloud.resendEmailVerification();
          state.accountNotice = res.ok
            ? (res.alreadyVerified ? 'Tu correo ya está verificado.' : 'Correo de verificación reenviado. Revisa tu bandeja y spam.')
            : 'No se pudo reenviar el correo de verificación. Espera un momento e inténtalo de nuevo.';
          renderAfterPhone();
        });
        document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
          state.glassTheme = state.glassTheme === 'day' ? 'night' : 'day';
          try { localStorage.setItem('hx_glass_theme', state.glassTheme); } catch (_) {}
          renderPhones();
        });
        document.getElementById('acc-explore')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('acc-open-auth')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); });
        document.getElementById('acc-open-login')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'login'; setScreen('auth'); });
        document.getElementById('profile-toggle')?.addEventListener('click', () => { state.profileOpen = !state.profileOpen; renderAfterPhone(); });
        document.getElementById('acc-staff-mode')?.addEventListener('click', () => openStaffSpace());
        document.getElementById('acc-staff-code')?.addEventListener('click', () => {
          state.staffInviteToken = ''; state.staffInviteCode = '';
          state.staffInvitePreview = null; state.staffInviteMessage = '';
          setScreen('staff-invite');
        });
        document.getElementById('profile-photo-btn')?.addEventListener('click', () => document.getElementById('profile-photo-input')?.click());
        document.getElementById('profile-photo-input')?.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          if (file.type && !file.type.startsWith('image/')) {
            state.accountNotice = 'Ese archivo no es una imagen. Elige una foto de tu dispositivo.';
            renderAfterPhone(); return;
          }
          const uploaded = acc ? await uploadImageWithFallback(file, { purpose: 'perfil', categoryId: 'perfil', visibility: 'private' }, 256) : null;
          const dataUrl = uploaded ? uploaded.src : await shrinkImageFile(file, 256);
          if (!dataUrl) { state.accountNotice = 'No se pudo cargar esa imagen. Prueba con otra foto.'; renderAfterPhone(); return; }
          if (acc) { acc.profile.photo = dataUrl; acc.profile.photoPath = uploaded ? uploaded.path : ''; savePartnerRegistry(); state.accountNotice = uploaded && uploaded.url ? 'Foto de perfil guardada en la nube.' : 'Foto de perfil actualizada en este dispositivo.'; }
          else { state.guestPhoto = dataUrl; state.accountNotice = 'Foto lista. Crea tu cuenta para guardarla en tu perfil.'; }
          renderAfterPhone();
        });
        document.getElementById('profile-photo-remove')?.addEventListener('click', () => {
          if (acc) { acc.profile.photo = ''; savePartnerRegistry(); }
          state.guestPhoto = '';
          state.accountNotice = 'Foto eliminada. Se muestran tus iniciales.';
          renderAfterPhone();
        });
        const profileField = (id, apply) => document.getElementById(id)?.addEventListener('input', (e) => {
          if (!acc) return;
          apply(e.target.value);
          savePartnerRegistry();
        });
        profileField('profile-name', v => { acc.name = v; });
        profileField('profile-birthday', v => { acc.profile.birthday = v; });
        profileField('profile-email', v => { acc.email = v.trim().toLowerCase(); });
        profileField('profile-phone', v => { acc.profile.phone = v; acc.whatsapp = v; });
        const setAllergies = (next) => {
          if (acc) { acc.profile.allergies = next; savePartnerRegistry(); }
          state.profileAllergies = next.slice();
          state.checkedBookingProfileAllergies = next.slice();
        };
        box.querySelectorAll('.prof-alg-btn').forEach(b => {
          b.addEventListener('click', () => {
            const alg = b.dataset.palg;
            setAllergies(allergies.includes(alg) ? allergies.filter(x => x !== alg) : allergies.concat([alg]));
            renderAfterPhone();
          });
        });
        document.getElementById('allergy-other-toggle')?.addEventListener('click', () => {
          state.allergyOtherOpen = !state.allergyOtherOpen;
          renderAfterPhone();
          if (state.allergyOtherOpen) document.getElementById('allergy-other-input')?.focus({ preventScroll: true });
        });
        const addOtherAllergy = () => {
          const v = (document.getElementById('allergy-other-input')?.value || '').trim();
          if (!v) return;
          if (!allergies.includes(v)) setAllergies(allergies.concat([v]));
          state.allergyOtherOpen = false;
          renderAfterPhone();
        };
        document.getElementById('allergy-other-add')?.addEventListener('click', addOtherAllergy);
        document.getElementById('allergy-other-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addOtherAllergy(); });
        document.getElementById('save-allergies')?.addEventListener('click', () => {
          if (acc) { state.accountNotice = 'Tus alergias quedaron guardadas en tu perfil.'; renderAfterPhone(); }
          else {
            state.intent = 'Guardar mis alergias en mi perfil';
            state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth');
          }
        });
        document.getElementById('acc-driver-mode')?.addEventListener('click', () => {
          state.driverShell = true; state.driverSection = 'mis-datos'; state.dashModule = 'conductor';
          state.accountMode = 'aliado'; setupTripSubscriptions(acc); setScreen('partner-dashboard');
        });
        document.getElementById('acc-collab-cta')?.addEventListener('click', () => {
          if (isCollab) { state.accountMode = 'aliado'; setScreen('partner-dashboard'); }
          else if (acc) { state.accountMode = 'aliado'; setScreen('partner-interview'); }
          else { state.authIntent = 'ally'; state.authTab = 'register'; setScreen('auth'); }
        });
        document.getElementById('acc-logout')?.addEventListener('click', () => {
          stopDriverMode();
          if (state.cloudEnabled) cloudSignOut();
          state.session = H.logoutSession();
          saveSession();
          state.profileOpen = false;
          setAccountViewMode('Explorador');
          state.accountNotice = '';
          state.dashModule = '';
          state.walletOpen = false; state.hxDrawerOpen = false; state.quickTaxiSheet = false;
          state.searchFeedback = 'Sesión cerrada. Estás explorando sin cuenta.';
          setScreen('home');
        });

      } else if (['auth', 'partner-interview', 'admin-review', 'partner-dashboard', 'ally-profile', 'staff-invite', 'staff-space'].includes(state.screen)) {
        const H = window.HypeServices;
        const myAccount = state.partnerRegistry.find(a => a.id === state.session?.accountId);
        const catTitle = (id) => H.SERVICE_CATEGORIES.find(c => c.id === id)?.title || id;
        const statusChip = (st) => `<span class="hx-status ${st === 'ACTIVE' || st === 'Activo' ? 'is-active' : st === 'PENDING_REVIEW' || st === 'En revisión' ? 'is-review' : ''}">${H.adminStatusLabel ? H.adminStatusLabel(st) : hxStatusLabel(st).toUpperCase()}</span>`;
        const adminHeader = () => `
          <div class="px-3 pt-3 pb-1 shrink-0 z-30 hx-screen-header">
            <div class="hx-admin-title-row">
              <span class="hx-header-mode-spacer" aria-hidden="true"></span>
              <div class="hx-admin-title lg-float-island" aria-hidden="true"><strong>HYPE</strong> <span>XPERIENCE</span></div>
              <span class="hx-header-mode-spacer" aria-hidden="true"></span>
            </div>
            <div class="hx-topbar">
              <label class="hx-search">${ic('search', 'w-4 h-4')}<input id="admin-search" type="search" value="${escHtml(state.adminQuery)}" placeholder="Buscar colaborador, negocio, categoría, zona, correo, teléfono" autocomplete="off" aria-label="Buscar en administrador" />
              ${state.adminQuery ? `<button type="button" id="admin-search-clear" class="hx-search-clear" aria-label="Limpiar búsqueda">${ic('close', 'w-3.5 h-3.5')}</button>` : ''}</label>
              ${hxProfileHtml('hx-avatar')}
            </div>
          </div>`;
        const header = (title, sub, showTitle) => {
          return `
          <div class="px-3 pt-3 pb-1 shrink-0 z-30 hx-screen-header">
            <div class="hx-topbar hx-topbar-context">
              <div class="min-w-0 flex-1">${showTitle ? `<div class="font-bold truncate">${title}</div>` : ''}<div class="lg-muted text-xs truncate">${sub}</div></div>
              ${hxProfileHtml('hx-avatar')}
            </div>
          </div>`;
        };

        if (state.screen === 'staff-invite' || state.screen === 'staff-space') {
          const invite = state.staffInvitePreview;
          const inviteStatus = invite ? S.inviteStatusAt(invite) : '';
          const permissions = invite ? S.permissionsFor(invite) : null;
          const membership = scanStaffMembership() || blockedStaffMembership();
          const driverMembership = driverStaffMembership();
          const isOwnerInvite = !!(invite && state.cloudUser && invite.ownerUid === state.cloudUser.uid);
          const acceptedByMe = !!(invite && state.cloudUser && invite.acceptedUid === state.cloudUser.uid);
          const inviteHtml = `
            ${header('Invitación staff', invite ? escHtml(invite.businessName || invite.ownerName || 'Colaborador Hype') : 'Acceso seguro para tu equipo', true)}
            <div data-scroll-keep="staff-invite" class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-36 space-y-3.5 text-xs hx-staff-scroll">
              ${state.staffInviteMessage ? `<div class="lg-float-card rounded-2xl p-3.5 font-semibold" role="status">${escHtml(state.staffInviteMessage)}</div>` : ''}
              ${!invite && !state.staffInviteToken && !state.staffInviteCode ? `
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold text-sm inline-flex items-center gap-2">${ic('users', 'w-5 h-5')}Entrar como staff</div>
                <div class="lg-muted">Escribe el código corto que te compartió el dueño. Después te identificarás con tu propia cuenta Google o correo y contraseña.</div>
                <label class="block space-y-1"><span class="font-semibold">Código de invitación</span>
                  <input id="staff-invite-code-input" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-bold tracking-[0.14em] uppercase" placeholder="XXXX-XXXX-XXXX" autocomplete="one-time-code" /></label>
                <button type="button" id="staff-invite-code-submit" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Buscar invitación</button>
                <button type="button" id="staff-invite-explore" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Explorar sin cuenta</button>
              </div>` : ''}
              ${state.staffInviteLoading ? '<div class="lg-float-card rounded-3xl p-4 font-semibold" role="status">Cargando invitación segura…</div>' : ''}
              ${invite ? `
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="lg-muted font-bold uppercase tracking-wider">Te invita</div>
                    <div class="font-bold text-base leading-tight">${escHtml(invite.businessName || invite.ownerName || 'Colaborador Hype')}</div>
                    <div class="lg-muted">${escHtml(invite.ownerName || '')}</div>
                  </div>
                  ${staffStatusChip(inviteStatus)}
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <div class="lg-fab rounded-2xl p-3"><div class="lg-muted">Rol</div><strong>${escHtml(S.roleLabel(invite.role))}</strong></div>
                  <div class="lg-fab rounded-2xl p-3"><div class="lg-muted">Alcance</div><strong>${escHtml(S.scopeLabel(invite))}</strong></div>
                  <div class="lg-fab rounded-2xl p-3"><div class="lg-muted">Vigencia</div><strong>${inviteStatus === 'accepted' ? 'Ya aceptada' : 'Vence ' + escHtml(staffDateLabel(invite.expiresAt))}</strong></div>
                  <div class="lg-fab rounded-2xl p-3"><div class="lg-muted">Cuenta invitada</div><strong>${invite.emailRequired ? escHtml(invite.invitedEmailMasked || 'Correo específico') : 'La cuenta que acepte'}</strong></div>
                </div>
                ${invite.role === 'conductor-flotilla' ? `<div class="lg-fab rounded-2xl p-3"><strong>Unidad asignada:</strong> ${escHtml(invite.serviceType || 'HYPE GO')} · ${escHtml(invite.vehicle || invite.unitId || 'Por asignar')}${invite.plates ? ' · ' + escHtml(invite.plates) : ''}</div>` : ''}
                <div class="space-y-1.5">
                  <div class="font-bold inline-flex items-center gap-1.5">${ic('check', 'w-4 h-4')}Podrás</div>
                  ${permissions.can.map(item => `<div class="lg-muted">• ${escHtml(item)}</div>`).join('')}
                </div>
                <div class="space-y-1.5">
                  <div class="font-bold inline-flex items-center gap-1.5">${ic('shield', 'w-4 h-4')}No podrás ver</div>
                  ${permissions.cannot.map(item => `<div class="lg-muted">• ${escHtml(item)}</div>`).join('')}
                </div>
                <div class="lg-muted">El enlace/código es de un solo uso. WhatsApp solo comparte la invitación; tu identidad se confirma con tu cuenta.</div>
                ${isOwnerInvite ? `
                  <div class="lg-fab rounded-2xl p-3 font-semibold">Esta invitación es de tu cuenta. Compártela desde Staff; no necesitas aceptarla tú.</div>
                  <button type="button" id="staff-invite-manage" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Ir a Staff y compartir</button>`
                : acceptedByMe ? `
                  <button type="button" id="staff-invite-enter" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Entrar a mi espacio staff</button>`
                : inviteStatus !== 'pending' ? `
                  <div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">${inviteStatus === 'paused'
                    ? 'El dueño pausó esta invitación. Pídele que la reactive.'
                    : inviteStatus === 'expired'
                      ? 'Esta invitación venció. Pide al dueño que regenere el enlace.'
                      : inviteStatus === 'accepted'
                        ? 'Esta invitación ya fue aceptada por otra cuenta.'
                        : 'El dueño revocó esta invitación. Pide un enlace nuevo.'}</div>
                  <button type="button" id="staff-invite-new-code" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Escribir otro código</button>`
                : !state.cloudUser ? `
                  <div class="font-bold">Identifícate para aceptar</div>
                  <div class="lg-muted">Usa tu propia cuenta. Si no tienes, créala aquí y volverás a esta invitación sin perderla.</div>
                  <button type="button" id="staff-invite-register" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Crear cuenta</button>
                  <button type="button" id="staff-invite-login" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Iniciar sesión</button>
                  <button type="button" id="staff-invite-google" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Continuar con Google</button>`
                : `
                  <div class="lg-fab rounded-2xl p-3"><span class="lg-muted">Aceptarás como</span><br><strong>${escHtml(state.cloudUser.email || '')}</strong></div>
                  <button type="button" id="staff-invite-accept" ${state.staffBusy ? 'disabled' : ''} class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">${state.staffBusy ? 'Vinculando…' : 'Aceptar invitación'}</button>
                  <button type="button" id="staff-invite-change-account" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Usar otra cuenta</button>`}
              </div>` : ''}
              ${!invite && (state.staffInviteToken || state.staffInviteCode) && !state.staffInviteLoading ? `
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold">Invitación no disponible</div>
                <div class="lg-muted">Puede haber vencido, estar pausada o revocada, o el código no es correcto.</div>
                <button type="button" id="staff-invite-retry" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Intentar de nuevo</button>
                <button type="button" id="staff-invite-new-code" class="hx-staff-action w-full py-3 rounded-full lg-fab font-bold">Escribir código</button>
              </div>` : ''}
            </div>`;
          const spacePermissions = membership ? S.permissionsFor(membership) : null;
          const spaceHtml = `
            ${header('Mi espacio staff', membership ? escHtml(membership.businessName || membership.ownerName || 'Colaborador Hype') : 'Acceso de equipo', true)}
            <div data-scroll-keep="staff-space" class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-36 space-y-3.5 text-xs hx-staff-scroll">
              ${state.staffInviteMessage ? `<div class="lg-float-card rounded-2xl p-3.5 font-semibold" role="status">${escHtml(state.staffInviteMessage)}</div>` : ''}
              ${membership ? `
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="font-bold text-base leading-tight">${escHtml(membership.businessName || membership.ownerName || 'Colaborador Hype')}</div>
                    <div class="lg-muted">${escHtml(S.roleLabel(membership.role))} · ${escHtml(S.scopeLabel(membership))}</div>
                    <div class="lg-muted">Cuenta: ${escHtml(membership.staffEmail || '')}</div>
                  </div>
                  ${staffStatusChip(membership.status)}
                </div>
                ${membership.status !== 'active' ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">${membership.status === 'paused'
                  ? 'El dueño pausó tu acceso staff. No puedes escanear pases hasta que lo reactive.'
                  : 'El dueño revocó tu acceso staff. Pídele una invitación nueva si debes volver a entrar.'}</div>` : ''}
                ${spacePermissions ? `<div class="space-y-1.5">
                  <div class="font-bold">Tu acceso incluye</div>
                  ${spacePermissions.can.map(item => `<div class="lg-muted">• ${escHtml(item)}</div>`).join('')}
                  <div class="font-bold pt-1">No incluye</div>
                  ${spacePermissions.cannot.map(item => `<div class="lg-muted">• ${escHtml(item)}</div>`).join('')}
                </div>` : ''}
              </div>
              ${membership.role === 'staff-escaneo' ? staffScanCardHtml('staff') : ''}` : `
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold text-sm">Sin acceso staff activo</div>
                <div class="lg-muted">Si el dueño te compartió un enlace o código, ábrelo o escríbelo para vincularlo a tu cuenta.</div>
                <button type="button" id="staff-space-code" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Tengo un código de staff</button>
              </div>`}
              ${driverMembership ? `<button type="button" id="staff-space-driver" class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">Entrar a Conductor</button>` : ''}
              <div class="grid grid-cols-2 gap-2">
                <button type="button" id="staff-space-account" class="hx-staff-action py-3 rounded-full lg-fab font-bold">Mi cuenta</button>
                <button type="button" id="staff-space-explore" class="hx-staff-action py-3 rounded-full lg-fab font-bold">Explorar</button>
              </div>
            </div>`;
          box.innerHTML = state.screen === 'staff-invite' ? inviteHtml : spaceHtml;
          const goAuth = (tab) => {
            state.authIntent = 'staff-invite';
            state.authTab = tab;
            state.authMessage = 'Identifícate con tu propia cuenta. Al terminar volverás a esta invitación.';
            setScreen('auth');
          };
          box.querySelector('#staff-invite-code-submit')?.addEventListener('click', async () => {
            const code = box.querySelector('#staff-invite-code-input')?.value || '';
            if (S.normalizeCode(code).length < 8) {
              state.staffInviteMessage = 'Escribe el código completo que te compartió el dueño.';
              renderAfterPhone(); return;
            }
            state.staffInviteToken = '';
            state.staffInviteCode = code;
            state.staffInvitePreview = null;
            state.staffInviteMessage = '';
            renderAfterPhone();
            await loadStaffInvitePreview();
          });
          box.querySelector('#staff-invite-code-input')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') box.querySelector('#staff-invite-code-submit')?.click();
          });
          box.querySelector('#staff-invite-explore')?.addEventListener('click', () => setScreen('home'));
          box.querySelector('#staff-invite-register')?.addEventListener('click', () => goAuth('register'));
          box.querySelector('#staff-invite-login')?.addEventListener('click', () => goAuth('login'));
          box.querySelector('#staff-invite-google')?.addEventListener('click', () => goAuth('register'));
          box.querySelector('#staff-invite-accept')?.addEventListener('click', acceptStaffInviteUi);
          box.querySelector('#staff-invite-enter')?.addEventListener('click', () => {
            if (driverStaffMembership() && !scanStaffMembership()) openDriverStaffSpace();
            else openStaffSpace();
          });
          box.querySelector('#staff-invite-manage')?.addEventListener('click', () => {
            state.driverShell = false;
            state.dashModule = 'staff';
            state.accountMode = 'aliado';
            setScreen('partner-dashboard');
            loadOwnerStaffAccess(true);
          });
          box.querySelector('#staff-invite-change-account')?.addEventListener('click', async () => {
            await cloudSignOut();
            state.session = null;
            state.staffMemberships = [];
            saveSession();
            goAuth('login');
          });
          box.querySelectorAll('#staff-invite-new-code').forEach(b => b.addEventListener('click', () => {
            state.staffInviteToken = '';
            state.staffInviteCode = '';
            state.staffInvitePreview = null;
            state.staffInviteMessage = '';
            renderAfterPhone();
          }));
          box.querySelector('#staff-invite-retry')?.addEventListener('click', loadStaffInvitePreview);
          box.querySelector('#staff-space-code')?.addEventListener('click', () => setScreen('staff-invite'));
          box.querySelector('#staff-space-driver')?.addEventListener('click', openDriverStaffSpace);
          box.querySelector('#staff-space-account')?.addEventListener('click', () => setScreen('account'));
          box.querySelector('#staff-space-explore')?.addEventListener('click', () => setScreen('home'));
          bindStaffScan(box);
          if (state.screen === 'staff-invite' && !invite && (state.staffInviteToken || state.staffInviteCode)
              && !state.staffInviteLoading && !state.staffInviteMessage) {
            loadStaffInvitePreview();
          }
        } else if (state.screen === 'auth' || ((state.screen === 'partner-interview' || state.screen === 'partner-dashboard') && !myAccount)) {

          const isRegister = state.authTab === 'register';
          if (!state.authIntent) state.authIntent = (state.screen === 'partner-interview' || state.screen === 'partner-dashboard') ? 'ally' : 'explorer';
          const staffInviteMode = state.authIntent === 'staff-invite';
          const allyMode = !staffInviteMode && (state.authIntent === 'ally' || state.authIntent === 'interview' || state.authIntent === 'dashboard');
          box.innerHTML = `
            <div class="px-3 pt-3 pb-1 shrink-0 z-30 hx-screen-header"><div class="hx-topbar hx-topbar-context">
              <span class="flex-1"></span>
              ${hxProfileHtml('hx-avatar')}
            </div></div>
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              ${state.intent ? `<div class="lg-float-card rounded-2xl p-3.5">
                <div class="font-bold uppercase tracking-wider" style="color:currentColor">Tu plan se conserva</div>
                <div>“${escHtml(state.intent)}”. Al terminar vuelves al mapa y sigues donde ibas.</div>
              </div>` : ''}
              <div class="flex items-center justify-between px-1">
                <span class="lg-pill px-2.5 py-1 rounded-full font-bold">${staffInviteMode ? 'STAFF' : allyMode ? 'COLABORADOR' : 'EXPLORADOR'}</span>
                ${staffInviteMode
                  ? '<button type="button" id="auth-back-staff-invite" class="font-bold underline underline-offset-2">Volver a la invitación</button>'
                  : `<button data-auth-intent="${allyMode ? 'explorer' : 'ally'}" class="auth-intent-btn font-bold underline underline-offset-2">${allyMode ? 'Soy explorador' : 'Quiero colaborar'}</button>`}
              </div>
              <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                <button data-auth-tab="register" class="auth-tab-btn py-2.5 rounded-full font-bold ${isRegister ? 'lg-pill-active' : 'lg-muted'}" aria-selected="${isRegister}">Crear Cuenta</button>
                <button data-auth-tab="login" class="auth-tab-btn py-2.5 rounded-full font-bold ${!isRegister ? 'lg-pill-active' : 'lg-muted'}" aria-selected="${!isRegister}">Iniciar sesión</button>
              </div>
              ${state.authMessage ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.authMessage)}</div>` : ''}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                ${isRegister ? `
                <label class="block space-y-1"><span class="font-semibold">${allyMode ? 'Nombre o negocio' : 'Tu nombre'}</span>
                  <input id="auth-name" value="${escHtml(state.authPrefill?.name || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="name" /></label>
                ${allyMode ? `<label class="block space-y-1"><span class="font-semibold">WhatsApp de contacto del negocio</span>
                  <input id="auth-whatsapp" type="tel" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="tel" /></label>` : ''}` : ''}
                <label class="block space-y-1"><span class="font-semibold">Correo</span>
                  <input id="auth-email" type="email" value="${escHtml(state.authPrefill?.email || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="email" /></label>
                <label class="block space-y-1"><span class="font-semibold">Contraseña</span>
                  <span class="relative block">
                    <input id="auth-password" type="password" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 pr-20 outline-none font-semibold" autocomplete="${isRegister ? 'new-password' : 'current-password'}" />
                    <button type="button" id="auth-toggle-pass" class="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full lg-pill font-bold">Mostrar</button>
                  </span>
                  ${isRegister ? '<span class="lg-muted block">Mínimo 8 caracteres, con mayúscula, número y símbolo recomendado.</span>' : ''}</label>
                ${!isRegister ? '<button type="button" id="auth-forgot" class="font-bold underline underline-offset-2">¿Olvidaste tu contraseña?</button>' : ''}
                ${isRegister ? `
                <div class="flex items-start gap-2.5">
                  <button type="button" id="auth-terms" class="hx-check ${state.termsChecked ? 'is-on' : ''}" role="checkbox" aria-checked="${state.termsChecked}" aria-label="Aceptar términos">${state.termsChecked ? ic('check','w-3.5 h-3.5') : ''}</button>
                  <span>Acepto los <button type="button" data-legal="terminos" class="legal-link font-bold underline underline-offset-2">Términos y Condiciones</button> y el <button type="button" data-legal="privacidad" class="legal-link font-bold underline underline-offset-2">Aviso de Privacidad</button>${allyMode ? ' y el <button type="button" data-legal="contrato-aliado" class="legal-link font-bold underline underline-offset-2">Contrato de Colaborador</button>' : ''}.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <button type="button" id="auth-marketing" class="hx-check ${state.marketingChecked ? 'is-on' : ''}" role="checkbox" aria-checked="${state.marketingChecked}" aria-label="Recibir avisos comerciales">${state.marketingChecked ? ic('check','w-3.5 h-3.5') : ''}</button>
                  <span>Quiero recibir avisos comerciales y promociones. <span class="lg-muted">(Opcional, puedes negarte sin afectar tu cuenta.)</span></span>
                </div>` : ''}
                <button id="auth-submit" class="w-full py-3 rounded-full lg-pill-active font-bold">${isRegister ? (staffInviteMode ? 'Crear cuenta y volver a la invitación' : allyMode ? 'Crear cuenta y hablar con Aura' : 'Crear cuenta de Explorador') : staffInviteMode ? 'Iniciar sesión y volver a la invitación' : 'Iniciar sesión'}</button>
                ${state.cloudEnabled ? '<button id="auth-google" class="w-full py-3 rounded-full lg-fab font-bold">Continuar con Google</button>' : ''}
                <div class="lg-muted text-center">${escHtml(cloudStatusText())}</div>
                <button id="auth-explore" class="w-full py-3 rounded-full lg-fab font-bold">${staffInviteMode ? 'Volver a la invitación' : 'Explorar sin cuenta'}</button>
                <button type="button" id="auth-staff-code" class="w-full py-3 rounded-full lg-fab font-bold inline-flex items-center justify-center gap-2">${ic('scan', 'w-4 h-4')}Tengo un código de staff</button>
              </div>
              ${state.legalDoc ? `<div class="lg-float-card rounded-3xl p-4 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-bold text-sm">${state.legalDoc === 'terminos' ? 'Términos y Condiciones' : state.legalDoc === 'privacidad' ? 'Aviso de Privacidad' : 'Contrato de Colaborador'}</div>
                  <button id="legal-close" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="lg-muted">Versión 2026-12-13 · Borrador para revisión legal antes del lanzamiento.</div>
                ${state.legalDoc === 'terminos' ? `
                  <p><strong>1. Servicio.</strong> HYPE XPERIENCE es una plataforma que conecta Exploradores con colaboradores verificados de servicios turísticos en Acapulco. El servicio lo presta el colaborador; la plataforma gestiona reserva, pago y comprobante.</p>
                  <p><strong>2. Precios.</strong> Todo precio se muestra en MXN con IVA incluido y costo total antes de pagar, conforme a la Ley Federal de Protección al Consumidor.</p>
                  <p><strong>3. Cancelación.</strong> Cada servicio muestra su política de cancelación y reembolso antes de la compra; el comprobante electrónico detalla servicio, fecha, total y proveedor.</p>
                  <p><strong>4. Cuenta.</strong> Eres responsable de tu contraseña. Puedes cerrar tu cuenta y ejercer tus derechos ARCO en cualquier momento.</p>`
                : state.legalDoc === 'privacidad' ? `
                  <p><strong>Responsable.</strong> One By Pro, operador de HYPE XPERIENCE en Acapulco, Guerrero. Domicilio y correo de contacto se publicarán en la versión final.</p>
                  <p><strong>Datos.</strong> Nombre, correo, WhatsApp, reservas y, solo si los registras, datos de salud como alergias alimentarias, que son datos sensibles y requieren tu consentimiento expreso.</p>
                  <p><strong>Finalidades.</strong> Crear tu cuenta, gestionar reservas y pagos, seguridad y soporte. Los avisos comerciales son opcionales y requieren tu aceptación separada.</p>
                  <p><strong>Derechos ARCO.</strong> Puedes acceder, rectificar, cancelar u oponerte al uso de tus datos, y revocar tu consentimiento, escribiendo al correo de contacto. Respondemos en los plazos de la LFPDPPP vigente.</p>`
                : `
                  <p><strong>1. Verificación.</strong> Cada línea de servicio se activa solo tras evidencia y aceptación de One By Pro. Solo líneas activas se ofertan.</p>
                  <p><strong>2. Comisión.</strong> 5% los primeros 30 días desde la activación y 10% desde el día 31, sobre el precio con IVA; las propinas son 100% del personal.</p>
                  <p><strong>3. Precios y cupo.</strong> El colaborador mantiene precios, horarios y capacidad reales y actualizados; la plataforma muestra el total al Explorador.</p>
                  <p><strong>4. Pagos.</strong> Liquidación periódica por SPEI a la CLABE registrada o Stripe Connect, con comprobante por corte.</p>`}
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <button id="legal-decline" class="py-2.5 rounded-full lg-fab font-bold">No acepto</button>
                  <button id="legal-accept" class="py-2.5 rounded-full lg-pill-active font-bold">Leí y acepto</button>
                </div>
                <div class="lg-muted">Tu elección marca o desmarca la casilla de aceptación del registro.</div>
              </div>` : ''}
              ${state.authTab === 'recover' ? `<div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold text-sm">Recuperar contraseña</div>
                <div class="lg-muted">Escribe tu correo y te enviaremos un enlace seguro de un solo uso para crear una contraseña nueva. El enlace caduca y, al usarlo, se cierran las demás sesiones.</div>
                <input id="recover-email" type="email" placeholder="tu@correo.com" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="email" />
                <button id="recover-submit" class="w-full py-3 rounded-full lg-pill-active font-bold">Enviar enlace de recuperación</button>
                <button id="recover-back" class="w-full py-2.5 rounded-full lg-fab font-bold">Volver a iniciar sesión</button>
              </div>` : ''}
            </div>`;
          box.querySelectorAll('.auth-intent-btn').forEach(b => b.addEventListener('click', () => {
            state.authIntent = b.dataset.authIntent; state.authMessage = ''; renderAfterPhone();
          }));
          box.querySelectorAll('.auth-tab-btn').forEach(b => b.addEventListener('click', () => {
            state.authTab = b.dataset.authTab; state.authMessage = ''; renderAfterPhone();
          }));
          document.getElementById('auth-explore')?.addEventListener('click', () => setScreen(staffInviteMode ? 'staff-invite' : 'home'));
          document.getElementById('auth-back-staff-invite')?.addEventListener('click', () => setScreen('staff-invite'));
          document.getElementById('auth-staff-code')?.addEventListener('click', () => {
            state.staffInviteToken = '';
            state.staffInviteCode = '';
            state.staffInvitePreview = null;
            state.staffInviteMessage = '';
            setScreen('staff-invite');
          });
          document.getElementById('auth-toggle-pass')?.addEventListener('click', (e) => {
            const input = document.getElementById('auth-password');
            if (input) { input.type = input.type === 'password' ? 'text' : 'password'; e.target.textContent = input.type === 'password' ? 'Mostrar' : 'Ocultar'; }
          });
          box.querySelectorAll('.legal-link').forEach(b => b.addEventListener('click', (e) => {
            e.preventDefault(); state.legalDoc = b.dataset.legal; renderAfterPhone();
          }));
          document.getElementById('legal-close')?.addEventListener('click', () => { state.legalDoc = null; renderAfterPhone(); });
          document.getElementById('auth-terms')?.addEventListener('click', () => { state.termsChecked = !state.termsChecked; renderAfterPhone(); });
          document.getElementById('auth-marketing')?.addEventListener('click', () => { state.marketingChecked = !state.marketingChecked; renderAfterPhone(); });
          document.getElementById('legal-accept')?.addEventListener('click', () => {
            state.termsChecked = true; state.legalDoc = null;
            state.authMessage = 'Aceptaste los documentos. La casilla quedó marcada; ya puedes crear tu cuenta.';
            renderAfterPhone();
          });
          document.getElementById('legal-decline')?.addEventListener('click', () => {
            state.termsChecked = false; state.legalDoc = null;
            state.authMessage = 'No aceptaste. La casilla quedó desmarcada y no se puede crear la cuenta sin aceptar.';
            renderAfterPhone();
          });
          document.getElementById('auth-forgot')?.addEventListener('click', () => { state.authTab = 'recover'; state.authMessage = ''; renderAfterPhone(); });
          document.getElementById('recover-back')?.addEventListener('click', () => { state.authTab = 'login'; renderAfterPhone(); });
          document.getElementById('recover-submit')?.addEventListener('click', async () => {
            const email = document.getElementById('recover-email')?.value || '';
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { state.authMessage = 'Escribe un correo válido.'; renderAfterPhone(); return; }
            if (state.cloudEnabled && window.HXCloud) {
              try { await window.HXCloud.cloud.resetPassword(email.trim()); } catch (_) {}
            }
            state.authTab = 'login';
            state.authMessage = 'Si existe una cuenta con ese correo, te enviamos un enlace para restablecer tu contraseña. Revisa tu bandeja y spam.';
            renderAfterPhone();
          });
          document.getElementById('auth-google')?.addEventListener('click', async () => {
            if (isRegister && !state.termsChecked) {
              state.authMessage = 'Acepta los Términos y Condiciones y el Aviso de Privacidad para crear tu cuenta.';
              renderAfterPhone(); return;
            }
            state.pendingAuth = {
              isRegister, allyMode, google: true, staffInvite: staffInviteMode,
              name: document.getElementById('auth-name')?.value || '',
              whatsapp: document.getElementById('auth-whatsapp')?.value || '',
              marketingOptIn: !!state.marketingChecked
            };
            try { await window.HXCloud.cloud.signInGoogle(); }
            catch (err) { state.pendingAuth = null; state.authMessage = cloudAuthError(err); renderAfterPhone(); }
          });
          document.getElementById('auth-submit')?.addEventListener('click', async () => {
            const email = document.getElementById('auth-email')?.value || '';
            const password = document.getElementById('auth-password')?.value || '';
            if (password.length < 8) { state.authMessage = 'La contraseña debe tener al menos 8 caracteres.'; renderAfterPhone(); return; }
            if (isRegister && !state.termsChecked) { state.authMessage = 'Acepta los Términos y Condiciones y el Aviso de Privacidad para crear tu cuenta.'; renderAfterPhone(); return; }
            if (state.cloudEnabled && window.HXCloud) {
              // Firebase Auth: la sesión y los datos llegan por onAuthStateChanged
              // (initCloud), que migra lo local y navega según la intención.
              state.pendingAuth = {
                isRegister, allyMode, staffInvite: staffInviteMode,
                name: document.getElementById('auth-name')?.value || '',
                whatsapp: document.getElementById('auth-whatsapp')?.value || '',
                marketingOptIn: !!state.marketingChecked
              };
              try {
                if (isRegister) await window.HXCloud.cloud.signUp(email.trim(), password, state.pendingAuth.name);
                else await window.HXCloud.cloud.signIn(email.trim(), password);
                state.authMessage = 'Conectando con tu cuenta en la nube…';
              } catch (err) {
                state.pendingAuth = null;
                state.authMessage = cloudAuthError(err);
              }
              renderAfterPhone(); return;
            }
            const passwordHash = await hashPassword(password);
            const res = isRegister
              ? H.registerPartner(state.partnerRegistry, {
                  name: document.getElementById('auth-name')?.value || '',
                  whatsapp: document.getElementById('auth-whatsapp')?.value || '',
                  email, passwordHash, termsVersion: '2026-12-13',
                  marketingOptIn: !!state.marketingChecked
                })
              : H.authenticatePartner(state.partnerRegistry, email, passwordHash);
            if (!res.ok) { state.authMessage = res.error; renderAfterPhone(); return; }
            state.session = res.session;
            state.authMessage = '';
            savePartnerRegistry(); saveSession();
            const acc = state.partnerRegistry.find(a => a.id === res.session.accountId);
            if (acc) {
              H.ensureAccountShape(acc);
              if (isRegister && state.guestPhoto && !acc.profile.photo) acc.profile.photo = state.guestPhoto;
              if (isRegister && state.profileAllergies.length && !acc.profile.allergies.length) {
                acc.profile.allergies = state.profileAllergies.slice();
              }
              state.profileAllergies = acc.profile.allergies.slice();
              state.checkedBookingProfileAllergies = acc.profile.allergies.slice();
              savePartnerRegistry();
            }
            if (staffInviteMode) {
              state.accountMode = 'staff';
              state.staffInviteMessage = 'Tu cuenta local quedó creada, pero aceptar staff entre dispositivos requiere la nube. Activa Firebase para vincular la invitación.';
              setScreen('staff-invite');
            } else if (state.authIntent === 'ally' || state.authIntent === 'interview' || state.authIntent === 'dashboard') {
              state.accountMode = 'aliado';
              setScreen('partner-dashboard');
            } else if (hasValidCheckoutIntent()) {
              state.accountMode = 'explorador';
              resumeCheckoutIntent();
            } else {
              state.accountMode = 'explorador';
              state.searchFeedback = state.intent
                ? 'Listo. Conservé tu plan: “' + state.intent + '”. Ya puedes reservar y usar Servicios, HYPE WALLET y Taxi.'
                : 'Listo. Ya puedes reservar y usar Servicios, HYPE WALLET y Taxi.';
              setScreen('home');
            }
            state.authIntent = null;
          });

        } else if (state.screen === 'partner-interview') {
          // Entrevista como chat progresivo con Aura: un mensaje a la vez,
          // respuestas anteriores como burbujas editables. Al enviar a
          // revisión la entrevista desaparece y queda el panel.
          const lines = Object.values(myAccount.lines);
          const draftLines = lines.filter(l => l.status === 'DRAFT');
          const auraMsg = (html, anim) => `
            <div class="flex gap-2 items-start ${anim ? 'chat-msg-in' : ''}">
              <span class="w-8 h-8 rounded-full lg-icon-orb flex items-center justify-center shrink-0">${ic('sparkles', 'w-4 h-4')}</span>
              <div class="lg-float-card rounded-3xl rounded-tl-md px-3.5 py-2.5 max-w-[88%]">${html}</div>
            </div>`;
          const replyBox = (html, anim) => `
            <div class="flex justify-end ${anim ? 'chat-msg-in' : ''}">
              <div class="lg-float-island rounded-3xl rounded-tr-md px-3.5 py-3 w-[88%] space-y-2">${html}</div>
            </div>`;
          const doneBubble = (idx, text) => `
            <div class="flex justify-end">
              <div class="lg-pill-active rounded-3xl rounded-tr-md px-3.5 py-2.5 max-w-[88%] flex items-center gap-2">
                <span class="font-semibold break-words">${escHtml(text || '—')}</span>
                <button data-int-edit="${idx}" class="int-edit-btn shrink-0 px-2.5 py-1 rounded-full lg-fab font-bold text-[11px]">Editar</button>
              </div>
            </div>`;
          const WEEK = [['L','Lunes'],['M','Martes'],['X','Miércoles'],['J','Jueves'],['V','Viernes'],['S','Sábado'],['D','Domingo']];
          const PIN_CATEGORIES = ['movilidad', 'mar-tours', 'mesas-clubes', 'playa-day-pass', 'eventos', 'estancias-villa'];
          const pinIconFor = (cat) => cat === 'mar-tours' ? 'anchor' : cat === 'movilidad' ? 'taxi'
            : cat === 'mesas-clubes' ? 'utensils' : cat === 'estancias-villa' ? 'bed'
            : cat === 'eventos' ? 'ticket' : cat === 'playa-day-pass' ? 'sun' : 'pin';
          const scheduleHtml = (line) => {
            const a = line.answers;
            const days = String(a.scheduleDays || '').split(' ').filter(Boolean);
            return `
              <div class="flex flex-wrap gap-1.5" role="group" aria-label="Días de servicio">
                ${WEEK.map(([d, label]) => `<button type="button" data-int-day="${line.categoryId}:${d}" aria-pressed="${days.includes(d)}" aria-label="${label}"
                  class="int-day-btn w-9 h-9 rounded-full font-bold ${days.includes(d) ? 'lg-pill-active' : 'lg-pill'}">${d}</button>`).join('')}
              </div>
              <div class="grid grid-cols-2 gap-2">
                <label class="space-y-1"><span class="lg-muted font-bold">Desde</span>
                  ${pickerButton('time', 'int-sched-from-' + line.categoryId, a.scheduleFrom || '', 'Hora inicial')}</label>
                <label class="space-y-1"><span class="lg-muted font-bold">Hasta</span>
                  ${pickerButton('time', 'int-sched-to-' + line.categoryId, a.scheduleTo || '', 'Hora final')}</label>
              </div>
              ${a.scheduleFrom && a.scheduleFrom === a.scheduleTo && !a.schedule24Confirmed ? `
              <div class="lg-fab rounded-2xl p-3 space-y-2" role="group" aria-label="Confirmar horario">
                <div class="font-bold">¿Abres 24 horas?</div>
                <div class="lg-muted">Pusiste la misma hora de inicio y término. Sin tu confirmación se mostrará «horario por confirmar».</div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" data-int-open24="${line.categoryId}" class="py-2.5 rounded-full lg-pill-active font-bold">Sí, 24 horas</button>
                  <button type="button" data-int-fix-schedule="${line.categoryId}" class="py-2.5 rounded-full lg-pill font-bold">Corregir horario</button>
                </div>
              </div>` : ''}
              ${a.schedule ? `<div class="lg-muted font-semibold">${escHtml(H.lineScheduleText(a))}</div>` : ''}`;
          };
          const pinHtml = (line) => {
            const hasPin = Number(line.answers.pinLat) && Number(line.answers.pinLng);
            return `
              <div class="relative rounded-3xl overflow-hidden h-52">
                <div data-int-pinmap="${line.categoryId}" class="absolute inset-0" role="application"
                  aria-label="Mapa real de Acapulco. Toca para marcar tu ubicación"></div>
                <span class="absolute left-3 top-2.5 lg-pill px-2.5 py-1 rounded-full font-bold text-[11px] pointer-events-none z-10">Acapulco</span>
              </div>
              <div class="lg-muted font-semibold">${hasPin ? 'Pin guardado. Toca el mapa para moverlo.' : 'Toca el mapa para poner tu pin donde te verán los exploradores.'}</div>`;
          };
          const boardingHtml = (line) => {
            const slots = H.migrateBoardingPoints(line.answers);
            const activeId = slots.some(p => p.id === state.interviewBoardingActive)
              ? state.interviewBoardingActive : 'boarding-1';
            return `
              <div class="space-y-3">
                <div class="font-bold">Ubicaciones de abordaje</div>
                <div class="lg-muted">Escribe el nombre de cada punto y marca su pin. Deben ser dos ubicaciones distintas.</div>
                ${slots.map((point, i) => `
                  <div class="hx-boarding-editor ${activeId === point.id ? 'is-active' : ''}">
                    <div class="flex items-center gap-2">
                      <span class="hx-boarding-number">${i + 1}</span>
                      <strong class="flex-1">Punto de abordaje ${i + 1}</strong>
                      <span data-boarding-status="${point.id}" class="lg-muted font-semibold">${H.isCompleteBoardingPoint(point) ? 'Completo' : point.lat != null ? 'Pin marcado' : 'Sin pin'}</span>
                    </div>
                    <label class="block space-y-1"><span class="font-semibold">Nombre o lugar</span>
                      <input data-int-boarding-label="${line.categoryId}:${point.id}" value="${escHtml(point.label)}"
                        placeholder="${i === 0 ? 'Ej. Puerto Marqués' : 'Ej. Malecón del Zócalo'}"
                        class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                    <label class="block space-y-1"><span class="font-semibold">Zona (opcional)</span>
                      <input data-int-boarding-zone="${line.categoryId}:${point.id}" value="${escHtml(point.zone)}"
                        placeholder="Ej. Diamante o Tradicional"
                        class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                    <div class="grid grid-cols-2 gap-2">
                      <button type="button" data-int-boarding-select="${point.id}" aria-pressed="${activeId === point.id}"
                        class="py-2.5 rounded-full font-bold ${activeId === point.id ? 'lg-pill-active' : 'lg-pill'}">Marcar punto ${i + 1}</button>
                      <button type="button" data-int-boarding-remove="${line.categoryId}:${point.id}"
                        class="py-2.5 rounded-full lg-pill font-bold" ${point.lat == null ? 'disabled' : ''}>Quitar pin ${i + 1}</button>
                    </div>
                  </div>`).join('')}
                <div class="relative rounded-3xl overflow-hidden h-56">
                  <div data-int-boarding-map="${line.categoryId}" class="absolute inset-0" role="application"
                    aria-label="Mapa real de Acapulco con dos puntos de abordaje numerados. Toca para marcar el punto seleccionado"></div>
                  <span class="absolute left-3 top-2.5 lg-pill px-2.5 py-1 rounded-full font-bold text-[11px] pointer-events-none z-10">Acapulco · 1 y 2</span>
                </div>
                <div class="lg-muted font-semibold">Estás marcando el punto ${activeId === 'boarding-2' ? '2' : '1'}. Toca el mapa para poner o mover solo ese pin.</div>
              </div>`;
          };
          // Pasos del chat en orden.
          const steps = [];
          steps.push({ kind: 'identity', prompt: 'Primero, ¿cómo te llamas o cómo se llama tu negocio, y a qué WhatsApp te escribimos?',
            summary: () => [myAccount.name, myAccount.whatsapp].filter(Boolean).join(' · ') });
          steps.push({ kind: 'categories', prompt: '¿Qué categorías operas? Toca para agregar o quitar.',
            summary: () => lines.map(l => catTitle(l.categoryId)).join(', ') || 'Sin categorías' });
          for (const line of draftLines) {
            const req = H.CATEGORY_REQUIREMENTS[line.categoryId];
            for (const [field, prompt] of req.questions) {
              if (line.categoryId === 'mar-tours' && field === 'dock') continue;
              if (field === 'schedule') steps.push({ kind: 'schedule', cat: line.categoryId, prompt: `¿Qué días das servicio en ${catTitle(line.categoryId)} y en qué horario?`,
                summary: () => H.lineScheduleText(line.answers) });
              else steps.push({ kind: 'answer', cat: line.categoryId, field, prompt,
                summary: () => line.answers[field] || '' });
            }
            if (PIN_CATEGORIES.includes(line.categoryId)) {
              steps.push({ kind: 'pin', cat: line.categoryId,
                prompt: line.categoryId === 'mar-tours'
                  ? '¿Cuáles son tus dos puntos de abordaje? Nómbralos y marca cada pin en el mapa real; el explorador elegirá uno al reservar.'
                  : `Marca la ubicación de ${catTitle(line.categoryId)} en el mapa real; así te verán los exploradores al abrir la app.`,
                summary: () => line.categoryId === 'mar-tours'
                  ? (H.hasTwoBoardingPoints(line.answers)
                    ? H.completeBoardingPoints(line.answers).map(p => p.label).join(' · ') : '')
                  : ((Number(line.answers.pinLat) && Number(line.answers.pinLng)) ? 'Ubicación marcada en el mapa' : '') });
            }
            for (const [field, prompt] of req.evidence) {
              steps.push({ kind: 'evidence', cat: line.categoryId, field, prompt: `Adjunta tu evidencia: ${prompt}.`,
                summary: () => line.evidence[field] || '' });
            }
            steps.push({ kind: 'submit', cat: line.categoryId,
              prompt: `Tu expediente de ${catTitle(line.categoryId)} está listo. ¿Lo envío a revisión de One By Pro?`,
              summary: () => '' });
          }
          const stepDone = (st) => st.kind === 'identity'
            ? !!(myAccount.name.trim() && myAccount.whatsapp.replace(/\D/g, '').length >= 10)
            : st.kind === 'categories' ? lines.length > 0
            : st.kind === 'submit' ? false
            : !!String(st.summary() || '').trim();
          if (state.interviewStep == null) {
            const firstPending = steps.findIndex(st => !stepDone(st));
            state.interviewStep = firstPending < 0 ? steps.length - 1 : firstPending;
            state.interviewFurthest = state.interviewStep;
          }
          state.interviewStep = Math.max(0, Math.min(state.interviewStep, steps.length - 1));
          const cur = state.interviewStep;
          const finished = !draftLines.length && lines.length > 0 && !state.interviewAdding;
          const stepInput = (st) => {
            if (st.kind === 'identity') return `
                <input id="int-name" value="${escHtml(myAccount.name)}" placeholder="Tu nombre o negocio" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" aria-label="Tu nombre o negocio" />
                <input id="int-whatsapp" value="${escHtml(myAccount.whatsapp)}" type="tel" placeholder="WhatsApp de contacto" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" aria-label="WhatsApp de contacto" />`;
            if (st.kind === 'categories') return `
                <div class="grid grid-cols-2 gap-2">
                  ${H.SERVICE_CATEGORIES.map(c => `
                    <button data-int-category="${c.id}" aria-pressed="${!!myAccount.lines[c.id]}" class="int-category-btn ${myAccount.lines[c.id] ? 'lg-pill-active' : 'lg-float-card'} rounded-2xl p-3 text-left font-bold min-h-[52px]">
                      ${c.title}${myAccount.lines[c.id] ? `<div class="text-[11px] opacity-80">${myAccount.lines[c.id].status === 'ACTIVE' ? 'Validada' : myAccount.lines[c.id].status === 'PENDING_REVIEW' ? 'En revisión' : myAccount.lines[c.id].status === 'SUSPENDED' ? 'Pausada' : 'En borrador'}</div>` : ''}
                    </button>`).join('')}
                </div>`;
            const line = myAccount.lines[st.cat];
            if (!line) return '';
            if (st.kind === 'schedule') return scheduleHtml(line);
            if (st.kind === 'pin') return st.cat === 'mar-tours' ? boardingHtml(line) : pinHtml(line);
            if (st.kind === 'evidence') return `
                    <label class="flex items-center gap-2.5 cursor-pointer">
                      <span class="px-4 py-2.5 rounded-full lg-pill-active font-bold inline-flex items-center gap-1.5 shrink-0">${ic('plus', 'w-4 h-4')}Adjuntar</span>
                      <span class="lg-muted font-semibold truncate">${line.evidence[st.field] ? escHtml(line.evidence[st.field]) : 'Sin adjuntar'}</span>
                      <input data-int-evidence="${st.cat}:${st.field}" type="file" accept="image/*,.pdf" class="int-evidence hidden" />
                    </label>`;
            if (st.kind === 'submit') {
              const check = H.lineChecklist(myAccount, st.cat);
              return check.complete
                ? `<button data-int-submit="${st.cat}" class="int-submit-btn w-full py-2.5 rounded-full lg-pill-active font-bold">Enviar ${catTitle(st.cat)} a revisión</button>`
                : `<div class="font-semibold">Todavía faltan ${check.missingQuestions.length} datos y ${check.missingEvidence.length} evidencias. Toca Editar en la respuesta que falta.</div>`;
            }
            return `<input data-int-answer="${st.cat}:${st.field}" value="${escHtml(line.answers[st.field] || '')}" class="int-answer w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" aria-label="${escHtml(st.prompt)}" />`;
          };
          const statusLine = (line) => {
            const color = line.status === 'ACTIVE' ? '#12805c' : '#d70015';
            const label = line.status === 'ACTIVE' ? 'Validada' : line.status === 'PENDING_REVIEW' ? 'En revisión' : line.status === 'SUSPENDED' ? 'Pausada' : 'En borrador';
            return `<div class="flex items-center justify-between gap-2"><span class="font-bold">${catTitle(line.categoryId)}</span><span class="font-bold" style="color:${color}">${label}</span></div>
              ${line.declineReason ? `<div><strong>Declinado:</strong> ${escHtml(line.declineReason)}<div class="lg-muted">Corrige y reenvía; no pierdes lo capturado.</div></div>` : ''}`;
          };
          const auraChatReady = !!(window.HXAuraAI
            && window.HXAuraAI.conversationalStatus(window.HX_AURA_CONFIG).ready);
          box.innerHTML = `
            ${header('Entrevista de Colaborador', 'Aura te entrevista y preconfigura tu perfil')}
            <div data-scroll-keep="interview" class="hx-aura-column flex-1 overflow-y-auto px-3.5 pt-3 pb-28 space-y-3.5 text-xs">
              ${auraMsg(`<strong>Hola, soy Aura.</strong> Te pregunto de una en una y dejo tu perfil preconfigurado. One By Pro revisa cada línea por separado y solo lo validado aparece en el mapa.`)}
              ${state.interviewMessage ? auraMsg(`<strong>${escHtml(state.interviewMessage)}</strong>`, true) : ''}
              ${finished ? `
                ${auraMsg('Tu entrevista ya terminó. Este es el estado de tus líneas:')}
                ${replyBox(lines.map(statusLine).join('') + `
                  <button id="int-go-dashboard" class="w-full py-3 rounded-full lg-pill-active font-bold">Ver mi panel de colaborador</button>
                  <button id="int-add-category" class="w-full py-3 rounded-full lg-fab font-bold">Agregar otra categoría</button>
`, true)}
              ` : `
                ${steps.slice(0, cur).map((st, i) => auraMsg(escHtml(st.prompt)) + doneBubble(i, st.summary())).join('')}
                ${auraMsg(escHtml(steps[cur].prompt), true)}
                ${replyBox(stepInput(steps[cur]) + (steps[cur].kind !== 'submit'
                  ? `<button id="int-continue" class="w-full py-2.5 rounded-full lg-pill-active font-bold">${state.interviewEditReturn != null ? 'Guardar y volver' : 'Continuar'}</button>` : ''), true)}
                ${auraChatReady ? replyBox(`
                  <div class="font-bold">O cuéntaselo a Aura con tus palabras</div>
                  <textarea id="aura-chat-input" rows="2" placeholder="Ej. Tengo una lancha para 15 personas, salimos del Malecón a las 11" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" aria-label="Mensaje para Aura"></textarea>
                  <button id="aura-chat-send" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Enviar a Aura</button>`, true) : ''}
                ${replyBox(`<button id="int-go-dashboard" class="w-full py-3 rounded-full lg-fab font-bold">Ver mi panel de colaborador</button>`)}
              `}
            </div>`;
          const syncIdentity = () => {
            const n = document.getElementById('int-name'), w = document.getElementById('int-whatsapp');
            if (n) myAccount.name = n.value;
            if (w) myAccount.whatsapp = w.value;
          };
          const composeSchedule = (cat) => {
            const line = myAccount.lines[cat];
            if (!line) return;
            if (line.answers.scheduleFrom !== line.answers.scheduleTo) line.answers.schedule24Confirmed = '';
            line.answers.schedule = H.lineScheduleText(line.answers);
          };
          const advance = () => {
            syncIdentity();
            const st = steps[cur];
            if (st.kind === 'identity' && !stepDone(st)) {
              state.interviewMessage = 'Escribe tu nombre y un WhatsApp válido para continuar.';
              savePartnerRegistry(); renderAfterPhone(); return;
            }
            if (st.kind === 'categories' && !lines.length) {
              state.interviewMessage = 'Elige al menos una categoría para continuar.';
              savePartnerRegistry(); renderAfterPhone(); return;
            }
            if (st.kind === 'pin' && st.cat === 'mar-tours') {
              const line = myAccount.lines[st.cat];
              const errors = H.boardingPointErrors(H.migrateBoardingPoints(line && line.answers));
              if (errors.length) {
                state.interviewMessage = errors[0] + '.';
                savePartnerRegistry(); renderAfterPhone(); return;
              }
            }
            state.interviewMessage = '';
            if (state.interviewEditReturn != null) {
              state.interviewStep = state.interviewEditReturn;
              state.interviewEditReturn = null;
            } else {
              state.interviewStep = Math.min(cur + 1, steps.length - 1);
              state.interviewFurthest = Math.max(state.interviewFurthest, state.interviewStep);
            }
            state.chatScrollBottom = true;
            savePartnerRegistry(); renderAfterPhone();
          };
          document.getElementById('int-continue')?.addEventListener('click', advance);
          // Aura conversacional en la entrevista: solo visible si está
          // habilitada. Extrae datos del mensaje libre y los fusiona sin
          // pisar lo ya capturado; ante fallo, el guion sigue intacto.
          document.getElementById('aura-chat-send')?.addEventListener('click', async () => {
            const input = document.getElementById('aura-chat-input');
            const message = String(input && input.value || '').trim();
            if (!message) return;
            syncIdentity();
            const cat = steps[cur].cat || (draftLines[0] && draftLines[0].categoryId) || '';
            const line = cat ? myAccount.lines[cat] : null;
            state.interviewMessage = 'Aura está pensando…';
            renderAfterPhone();
            const res = await window.HXAuraAI.askAura({
              config: window.HX_AURA_CONFIG, mode: 'collaborator', categoryId: cat,
              message,
              knownFields: { name: myAccount.name, whatsapp: myAccount.whatsapp, ...(line ? line.answers : {}) }
            }).catch(() => null);
            if (!res || !res.ok) {
              state.interviewMessage = 'Aura conversacional no respondió ahora; sigue con las tarjetas de la entrevista.';
              savePartnerRegistry(); renderAfterPhone(); return;
            }
            for (const [field, value] of Object.entries(res.merged.applied)) {
              if (field === 'name' && !myAccount.name.trim()) myAccount.name = String(value);
              else if (field === 'whatsapp' && !myAccount.whatsapp.trim()) myAccount.whatsapp = String(value);
              else if (field === 'categoryId' && !myAccount.lines[value]) H.addServiceLine(myAccount, value);
              else if (line && field !== 'categoryId') H.setLineAnswer(myAccount, cat, field, String(value));
            }
            state.interviewMessage = res.data.reply;
            state.interviewStep = null; // recalcula el primer paso pendiente
            state.chatScrollBottom = true;
            savePartnerRegistry(); renderAfterPhone();
          });
          box.querySelectorAll('.int-edit-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            state.interviewEditReturn = cur;
            state.interviewStep = Number(b.dataset.intEdit);
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.int-category-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            const cat = b.dataset.intCategory;
            if (myAccount.lines[cat]) H.removeServiceLine(myAccount, cat);
            else { H.addServiceLine(myAccount, cat); state.interviewAdding = false; state.interviewStep = null; }
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.int-answer').forEach(input => input.addEventListener('input', () => {
            const [cat, field] = input.dataset.intAnswer.split(':');
            H.setLineAnswer(myAccount, cat, field, input.value); savePartnerRegistry();
          }));
          const updateInterviewBoarding = (cat, pointId, patch) => {
            const line = myAccount.lines[cat];
            if (!line) return;
            const slots = H.migrateBoardingPoints(line.answers);
            const point = slots.find(p => p.id === pointId);
            if (!point) return;
            Object.assign(point, patch);
            point.name = point.label;
            H.setLineBoardingPoints(myAccount, cat, slots);
            savePartnerRegistry();
          };
          box.querySelectorAll('[data-int-boarding-label]').forEach(input => input.addEventListener('input', () => {
            const [cat, pointId] = input.dataset.intBoardingLabel.split(':');
            updateInterviewBoarding(cat, pointId, { label: input.value });
          }));
          box.querySelectorAll('[data-int-boarding-zone]').forEach(input => input.addEventListener('input', () => {
            const [cat, pointId] = input.dataset.intBoardingZone.split(':');
            updateInterviewBoarding(cat, pointId, { zone: input.value });
          }));
          box.querySelectorAll('[data-int-boarding-select]').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            state.interviewBoardingActive = b.dataset.intBoardingSelect;
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('[data-int-boarding-remove]').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            const [cat, pointId] = b.dataset.intBoardingRemove.split(':');
            state.interviewBoardingActive = pointId;
            updateInterviewBoarding(cat, pointId, { lat: null, lng: null });
            renderAfterPhone();
          }));
          box.querySelectorAll('.int-day-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            const [cat, day] = b.dataset.intDay.split(':');
            const line = myAccount.lines[cat];
            if (!line) return;
            const order = ['L','M','X','J','V','S','D'];
            let days = String(line.answers.scheduleDays || '').split(' ').filter(Boolean);
            days = days.includes(day) ? days.filter(d => d !== day) : days.concat(day);
            line.answers.scheduleDays = order.filter(d => days.includes(d)).join(' ');
            composeSchedule(cat);
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('[data-int-open24]').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            const line = myAccount.lines[b.dataset.intOpen24];
            if (!line) return;
            line.answers.schedule24Confirmed = 'si';
            composeSchedule(b.dataset.intOpen24);
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('[data-int-fix-schedule]').forEach(b => b.addEventListener('click', () => {
            state.interviewMessage = 'Corrige la hora de inicio o de término.';
            renderAfterPhone();
          }));
          for (const line of draftLines) {
            for (const [suffix, field] of [['from', 'scheduleFrom'], ['to', 'scheduleTo']]) {
              document.getElementById(`int-sched-${suffix}-${line.categoryId}`)?.addEventListener('input', (e) => {
                H.setLineAnswer(myAccount, line.categoryId, field, e.target.value);
                composeSchedule(line.categoryId);
                savePartnerRegistry(); renderAfterPhone();
              });
            }
          }
          box.querySelectorAll('[data-int-pinmap]').forEach(el => {
            const cat = el.dataset.intPinmap;
            const line = myAccount.lines[cat];
            if (!line) return;
            const ok = initMiniMap(el, {
              lat: Number(line.answers.pinLat), lng: Number(line.answers.pinLng),
              icon: pinIconFor(cat), editable: true,
              onPick: (lat, lng) => {
                syncIdentity();
                H.setLineAnswer(myAccount, cat, 'pinLat', lat.toFixed(6));
                H.setLineAnswer(myAccount, cat, 'pinLng', lng.toFixed(6));
                savePartnerRegistry();
              }
            });
            if (!ok) el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Mapa no disponible. Revisa tu conexión y vuelve a entrar.</div>';
          });
          box.querySelectorAll('[data-int-boarding-map]').forEach(el => {
            const cat = el.dataset.intBoardingMap;
            const line = myAccount.lines[cat];
            if (!line) return;
            const ok = initMiniMap(el, {
              points: H.migrateBoardingPoints(line.answers),
              selectedPointId: state.interviewBoardingActive,
              icon: 'anchor', editable: true,
              onPick: (lat, lng, pointId) => {
                syncIdentity();
                updateInterviewBoarding(cat, pointId, { lat, lng });
                const point = H.migrateBoardingPoints(line.answers).find(p => p.id === pointId);
                const status = box.querySelector('[data-boarding-status="' + pointId + '"]');
                if (status && point) status.textContent = H.isCompleteBoardingPoint(point) ? 'Completo' : 'Pin marcado';
              }
            });
            if (!ok) el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Mapa no disponible. Revisa tu conexión y vuelve a entrar.</div>';
          });
          box.querySelectorAll('.int-evidence').forEach(input => input.addEventListener('change', async () => {
            syncIdentity();
            const [cat, field] = input.dataset.intEvidence.split(':');
            const file = input.files?.[0];
            if (!file) return;
            const uploaded = await uploadDurable(file, { purpose: 'evidencia', categoryId: cat, visibility: 'private', kind: file.type.startsWith('image/') ? 'image' : 'document' });
            H.addLineEvidence(myAccount, cat, field, file.name, uploaded ? { name: file.name, url: uploaded.url, path: uploaded.path, kind: uploaded.kind || '', uploadedAt: new Date().toISOString() } : { name: file.name });
            state.interviewMessage = uploaded ? 'Evidencia guardada en la nube.' : 'Evidencia registrada. Storage no está disponible todavía: One By Pro verá el nombre, pero la vista previa puede no estar en la nube.';
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.int-submit-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            if (!myAccount.name.trim() || myAccount.whatsapp.replace(/\D/g, '').length < 10) {
              state.interviewMessage = 'Antes de enviar: escribe tu nombre y un WhatsApp válido.';
              state.interviewStep = 0; renderAfterPhone(); return;
            }
            const res = H.submitServiceLine(myAccount, b.dataset.intSubmit);
            savePartnerRegistry();
            if (res.ok) {
              state.interviewMessage = '';
              state.interviewStep = null; state.interviewFurthest = 0; state.interviewEditReturn = null;
              state.dashNotice = `${catTitle(b.dataset.intSubmit)} enviado a revisión. One By Pro lo valida y tu estatus cambia a verde.`;
              setScreen('partner-dashboard');
            } else {
              state.interviewMessage = `Expediente incompleto: faltan ${res.missingQuestions.length} datos y ${res.missingEvidence.length} evidencias.`;
              renderAfterPhone();
            }
          }));
          document.getElementById('int-add-category')?.addEventListener('click', () => {
            state.interviewAdding = true; state.interviewStep = 1; state.interviewEditReturn = null; renderAfterPhone();
          });
          document.getElementById('int-go-dashboard')?.addEventListener('click', () => { syncIdentity(); savePartnerRegistry(); setScreen('partner-dashboard'); });
        } else if (state.screen === 'admin-review' && state.cloudEnabled && !state.cloudIsAdmin) {
          box.innerHTML = `
            ${adminHeader()}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              <div class="lg-float-card rounded-3xl p-4 space-y-3">
                <div class="font-bold text-sm">${state.cloudUser ? 'Esta cuenta no es administradora' : 'Inicia sesión como administrador'}</div>
                <div class="lg-muted">${state.cloudUser
                  ? 'Tu cuenta (' + escHtml(state.cloudUser.email || '') + ') no está en admins/ de Firestore. One By Pro se habilita creando admins/{tu uid} en la consola de Firebase; nadie se autoasigna admin desde la app.'
                  : 'Con la nube activa, el panel One By Pro exige sesión de una cuenta registrada en admins/ de Firestore. Inicia sesión con esa cuenta para aceptar, pausar y fijar comisiones.'}</div>
                ${state.cloudUser ? '<div class="lg-muted">Para cerrar sesión entra a tu perfil con el avatar de arriba.</div>'
                  : '<button id="admin-login" class="w-full py-3 rounded-full lg-pill-active font-bold">Iniciar sesión</button>'}
                <button id="admin-home" class="w-full py-3 rounded-full lg-fab font-bold">Ir al mapa</button>
              </div>
            </div>`;
          document.getElementById('admin-login')?.addEventListener('click', () => {
            state.authIntent = 'explorer'; state.authTab = 'login'; setScreen('auth');
          });
          document.getElementById('admin-home')?.addEventListener('click', adminReturnToExplorer);
          box.querySelectorAll('.back-home-btn').forEach(b => {
            b.classList.remove('back-home-btn');
            b.addEventListener('click', adminReturnToExplorer);
          });

        } else if (state.screen === 'admin-review') {
          {
            const filters = { query: state.adminQuery, period: state.adminPeriod, category: state.adminCategory, zone: state.adminZone };
            const analytics = H.adminAnalytics(state.partnerRegistry, filters);
            const alerts = H.adminAlerts(state.partnerRegistry, filters);
            const queue = H.adminDecisionQueue(state.partnerRegistry, filters);
            const todayAnalytics = H.adminAnalytics(state.partnerRegistry, { period: 'hoy' });
            const entries = analytics.entries;
            if (!entries.some(e => e.key === state.adminSelectedKey)) state.adminSelectedKey = entries[0] ? entries[0].key : '';
            const selected = entries.find(e => e.key === state.adminSelectedKey) || null;
            const money = (n) => '$' + Number(n || 0).toLocaleString('es-MX') + ' MXN';
            const periodLabel = { hoy: 'Hoy', semana: 'Semana', mes: 'Mes', todo: 'Todo' }[state.adminPeriod] || 'Mes';
            const filtersHtml = `
              <div class="hx-admin-filters">
                <div class="hx-segment" role="group" aria-label="Periodo">
                  ${[['hoy','Hoy'],['semana','Semana'],['mes','Mes'],['todo','Todo']].map(([v,l]) => `<button type="button" data-admin-period="${v}" class="${state.adminPeriod === v ? 'is-active' : ''}">${l}</button>`).join('')}
                </div>
                <div class="hx-filter-menu">
                  <button type="button" data-admin-filter-open="category" class="hx-select" aria-expanded="${state.adminFilterOpen === 'category'}">${escHtml(state.adminCategory === 'todas' ? 'Categoría' : (H.SERVICE_CATEGORIES.find(c => c.id === state.adminCategory) || {}).title || 'Categoría')}${ic('chevDown','w-3.5 h-3.5')}</button>
                  ${state.adminFilterOpen === 'category' ? `<div class="hx-filter-options">
                    <button type="button" data-admin-category="todas" class="${state.adminCategory === 'todas' ? 'is-active' : ''}">Todas</button>
                    ${H.SERVICE_CATEGORIES.map(c => `<button type="button" data-admin-category="${c.id}" class="${state.adminCategory === c.id ? 'is-active' : ''}">${c.title}</button>`).join('')}
                  </div>` : ''}
                </div>
                <div class="hx-filter-menu">
                  <button type="button" data-admin-filter-open="zone" class="hx-select" aria-expanded="${state.adminFilterOpen === 'zone'}">${escHtml(state.adminZone === 'todas' ? 'Zona' : state.adminZone)}${ic('chevDown','w-3.5 h-3.5')}</button>
                  ${state.adminFilterOpen === 'zone' ? `<div class="hx-filter-options">
                    <button type="button" data-admin-zone="todas" class="${state.adminZone === 'todas' ? 'is-active' : ''}">Todas</button>
                    ${H.ADMIN_ZONES.map(z => `<button type="button" data-admin-zone="${escHtml(z)}" class="${state.adminZone === z ? 'is-active' : ''}">${escHtml(z)}</button>`).join('')}
                  </div>` : ''}
                </div>
              </div>`;
            const kpisHtml = `
              <div class="hx-kpis hx-kpi-strip" aria-label="Indicadores">
                <div class="hx-kpi"><span>Ventas hoy</span><strong>${money(todayAnalytics.totals.sales)}</strong><small>precio final</small></div>
                <div class="hx-kpi"><span>Reservas</span><strong>${analytics.totals.reservations}</strong><small>${periodLabel} · ${analytics.totals.used} pases usados</small></div>
                <div class="hx-kpi"><span>Comisión</span><strong>${money(analytics.totals.commission)}</strong><small>${periodLabel} · Hype</small></div>
                <div class="hx-kpi"><span>Por decidir</span><strong>${queue.length}</strong><small>cola de decisiones</small></div>
              </div>`;
            const tableHtml = (rows, compact) => `
              <div class="hx-table-wrap"><table class="hx-table">
                <thead><tr><th>Colaborador</th><th>Negocio</th><th>Categoría</th><th>Zona</th><th>Estado</th>${compact ? '' : '<th>Ventas</th><th>Reservas</th><th>Ingreso</th><th>Comisión</th>'}</tr></thead>
                <tbody>${rows.length ? rows.map(row => {
                  const entry = row.entries[0];
                  return `<tr ${entry ? `data-admin-open="${escHtml(entry.key)}"` : ''} tabindex="0" class="hx-table-row ${entry && entry.key === state.adminSelectedKey ? 'is-selected' : ''}">
                    <td><strong>${escHtml(row.name)}</strong><small>${escHtml(row.email || row.phone || 'Sin contacto registrado')}</small></td>
                    <td>${escHtml(row.businesses.join(', ') || '—')}</td>
                    <td>${escHtml(row.categories.join(', ') || '—')}</td>
                    <td>${escHtml(row.zones.join(', ') || 'Sin zona registrada')}</td>
                    <td>${entry ? statusChip(entry.status) : ''}</td>
                    ${compact ? '' : `<td>${money(row.sales)}</td><td>${row.reservations}</td><td class="${row.collaboratorIncome ? 'hx-green-text' : ''}">${money(row.collaboratorIncome)}</td><td>${money(row.commission)}</td>`}
                  </tr>`;
                }).join('') : `<tr><td colspan="${compact ? 5 : 9}" class="hx-empty-cell">Sin colaboradores para este filtro.</td></tr>`}</tbody>
              </table></div>`;
            const chartMax = Math.max(1, ...analytics.series.map(x => x.sales));
            const chartHtml = `
              <div class="hx-card">
                <div class="hx-card-head"><strong>Ingresos</strong><span>${periodLabel} · ${money(analytics.totals.sales)}</span></div>
                <div class="hx-chart" aria-label="Gráfica de ingresos">${analytics.series.map(x => `
                  <div class="hx-chart-col" title="${escHtml(x.label)}: ${money(x.sales)}">
                    <span>${x.sales ? money(x.sales).replace(' MXN','') : '$0'}</span>
                    <i style="height:${Math.max(3, Math.round((x.sales / chartMax) * 100))}%"></i>
                    <small>${escHtml(x.label)}</small>
                  </div>`).join('')}</div>
                ${analytics.totals.sales ? '' : '<p class="lg-muted">Sin ventas registradas en este periodo. La gráfica se llenará con pases reales.</p>'}
              </div>`;
            const rankingHtml = !analytics.totals.sales ? `
              <details class="hx-card hx-zero-collapse"><summary><strong>Ranking</strong><span>Sin ventas todavía en el periodo</span></summary>
                ${analytics.ranking.length ? analytics.ranking.map((row, i) => `
                  <button type="button" ${row.entries[0] ? `data-admin-open="${escHtml(row.entries[0].key)}"` : 'disabled'} class="hx-rank-row">
                    <span>${i + 1}</span><strong>${escHtml(row.name)}</strong>
                    <small>${row.reservations} reservas</small><b>${money(row.sales)}</b>
                  </button>`).join('') : '<p class="lg-muted">Sin colaboradores para este filtro.</p>'}
              </details>` : `
              <div class="hx-card">
                <div class="hx-card-head"><strong>Ranking</strong><span>por ventas del periodo</span></div>
                ${analytics.ranking.length ? analytics.ranking.map((row, i) => `
                  <button type="button" ${row.entries[0] ? `data-admin-open="${escHtml(row.entries[0].key)}"` : 'disabled'} class="hx-rank-row">
                    <span>${i + 1}</span><strong>${escHtml(row.name)}</strong>
                    <small>${row.reservations} reservas</small><b>${money(row.sales)}</b>
                  </button>`).join('') : '<p class="lg-muted">Sin colaboradores para este filtro.</p>'}
              </div>`;
            const entryDetailHtml = (entry) => {
              if (!entry) return `<div class="hx-card"><strong>Sin expediente para este filtro</strong><p class="lg-muted">Ajusta la búsqueda o los filtros. Cuando un colaborador envíe una línea, aparecerá aquí para rectificarla.</p></div>`;
              const acc = entry.account;
              const item = entry.kind === 'line' ? entry.line : entry.service;
              const answers = entry.kind === 'line' ? (entry.line.answers || {}) : {};
              const phoneRaw = String(acc.whatsapp || (acc.profile && acc.profile.phone) || '').replace(/\D/g, '');
              const phoneHref = phoneRaw ? 'tel:+' + (phoneRaw.length === 10 ? '52' + phoneRaw : phoneRaw) : '';
              const waHref = phoneRaw ? 'https://wa.me/' + (phoneRaw.length === 10 ? '52' + phoneRaw : phoneRaw) : '';
              const labels = { businessName: 'Negocio', serviceName: 'Servicio / embarcación', brand: 'Marca', tier: 'Gama', model: 'Unidad', plates: 'Placas', dock: 'Muelle de salida', venue: 'Recinto', zone: 'Zona', capacity: 'Capacidad', inventory: 'Inventario', schedule: 'Horario', rules: 'Reglas' };
              const boardingSlots = entry.categoryId === 'mar-tours'
                ? H.migrateBoardingPoints(entry.kind === 'service' ? entry.service : answers) : [];
              const boardingRows = boardingSlots.map((point, i) => [
                'Punto de abordaje ' + (i + 1),
                point.label
                  ? point.label + (point.zone ? ' · ' + point.zone : '')
                    + (point.lat != null ? ' · ' + Number(point.lat).toFixed(5) + ', ' + Number(point.lng).toFixed(5) : ' · sin pin')
                  : 'Falta nombre y pin'
              ]);
              const dataRows = entry.kind === 'service'
                ? [['Servicio', entry.service.name], ['Tipo', entry.service.type], ['Precio a reportar', entry.service.reportPrice != null ? money(entry.service.reportPrice) : 'Sin precio'], ['Horario', H.scheduleText(entry.service)], ['Zona', entry.zone], ['Capacidad', entry.service.cap || entry.service.capacity || '—'], ...boardingRows]
                : Object.entries(answers).filter(([k, v]) => !['pinLat','pinLng','boardingPoints','photo','scheduleDays','scheduleFrom','scheduleTo','schedule24Confirmed'].includes(k) && String(v || '').trim())
                    .map(([k, v]) => [labels[k] || k, k === 'schedule' ? H.lineScheduleText(answers) : v])
                    .concat(boardingRows);
              const req = H.CATEGORY_REQUIREMENTS[entry.categoryId] || { evidence: [] };
              const gallery = (H.mediaList ? H.mediaList(acc, entry.categoryId) : ((acc.media || {})[entry.categoryId] || [])).filter(m => m && typeof m === 'object');
              const evidenceRows = entry.kind === 'line'
                ? req.evidence.map(([field, label]) => {
                    const fileName = String((entry.line.evidence || {})[field] || '');
                    const media = gallery.find(m => m.name === fileName || m.fileName === fileName);
                    const fileInfo = (entry.line.evidenceFiles || {})[field] || {};
                    return { label, fileName, src: fileInfo.url || fileInfo.dataUrl || mediaSrc(media) };
                  })
                : (entry.service.media || []).filter(m => m && typeof m === 'object').map((m, i) => ({ label: 'Foto del servicio ' + (i + 1), fileName: m.name || 'Archivo del servicio', src: mediaSrc(m) }));
              const audit = (acc.audit || []).filter(a => a && typeof a === 'object' && a.categoryId === entry.categoryId && (entry.kind === 'line' || !a.serviceId || a.serviceId === entry.service.id)).slice().reverse();
              const timeline = F.adminTimeline(acc, {
                passes: state.partnerRegistry.flatMap(a => (a && a.passes) || []).filter(pass => pass && typeof pass === 'object' && pass.ownerId === acc.id),
                trips: [...(state.myTrips || []), ...(state.driverTrips || [])].filter(t => t && typeof t === 'object' && (t.driverUid === acc.id || t.explorerUid === acc.id))
              });
              const commission = H.commissionPctFor(item);
              const checklist = H.serviceDataChecklist(acc, entry);
              const reportSvc = entry.kind === 'service' ? entry.service : (acc.services || []).find(x => x.categoryId === entry.categoryId);
              const breakdown = H.priceBreakdown(reportSvc ? reportSvc.price : null, item);
              const reasonOpen = state.adminReasonKey === entry.key;
              return `
              <div class="hx-admin-detail">
                <div class="hx-card hx-detail-head">
                  <div class="min-w-0 flex-1">
                    <div class="hx-detail-title"><strong>${escHtml(acc.name)}</strong>${statusChip(entry.status)}</div>
                    <div class="lg-muted">${escHtml(entry.name)} · ${escHtml(entry.categoryTitle)} · ${escHtml(entry.zone)}</div>
                    <div class="lg-muted">${escHtml(acc.email || 'Sin correo registrado')}${phoneRaw ? ' · ' + escHtml(acc.whatsapp || acc.profile.phone) : ''}</div>
                  </div>
                  <div class="hx-contact-row">
                    ${phoneHref ? `<a class="hx-contact-btn" href="${phoneHref}" aria-label="Llamar">${ic('phone','w-4 h-4')}<span>Llamar</span></a>` : '<button type="button" class="hx-contact-btn" disabled aria-label="Llamar sin teléfono">'+ic('phone','w-4 h-4')+'<span>Llamar</span></button>'}
                    ${waHref ? `<a class="hx-contact-btn is-whatsapp" href="${waHref}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('message','w-4 h-4')}<span>WhatsApp</span></a>` : '<button type="button" class="hx-contact-btn" disabled aria-label="WhatsApp sin teléfono">'+ic('message','w-4 h-4')+'<span>WhatsApp</span></button>'}
                    ${acc.email ? `<a class="hx-contact-btn" href="mailto:${escHtml(acc.email)}" aria-label="Correo">${ic('mail','w-4 h-4')}<span>Correo</span></a>` : '<button type="button" class="hx-contact-btn" disabled aria-label="Correo sin dirección">'+ic('mail','w-4 h-4')+'<span>Correo</span></button>'}
                    <button type="button" class="hx-contact-btn" data-admin-map="${escHtml(entry.key)}" aria-label="Ver en mapa">${ic('pin','w-4 h-4')}<span>Mapa</span></button>
                  </div>
                </div>
                ${state.adminFocus && state.adminFocus.key === entry.key ? `
                  <div class="hx-card">
                    <div class="hx-card-head"><strong>${escHtml(state.adminFocus.name)}</strong><button type="button" id="admin-focus-close" class="hx-icon-btn" aria-label="Cerrar mapa">${ic('close','w-4 h-4')}</button></div>
                    <div id="admin-focus-map" class="hx-admin-map"><span>${ic('pin','w-6 h-6')}<small>${Number(state.adminFocus.lat).toFixed(5)}, ${Number(state.adminFocus.lng).toFixed(5)}</small></span></div>
                  </div>` : ''}
                <div class="hx-detail-grid">
                  <div class="hx-card">
                    <div class="hx-card-head"><strong>Datos</strong><span>${entry.kind === 'line' ? 'línea de servicio' : 'servicio'}</span></div>
                    <dl class="hx-data-list">${dataRows.length ? dataRows.map(([k,v]) => `<div><dt>${escHtml(k)}</dt><dd>${escHtml(v)}</dd></div>`).join('') : '<p class="lg-muted">Sin datos capturados todavía.</p>'}
                      <div><dt>Carta</dt><dd>${(acc.menuItems || []).length ? (acc.menuItems.length + ' platillo(s) cargado(s)') : 'Sin carta cargada'}</dd></div>
                      <div><dt>Inclusiones</dt><dd>${escHtml(((entry.service && entry.service.inclusions) || []).join(', ') || answers.inclusions || 'por confirmar')}</dd></div>
                      <div><dt>Cancelación</dt><dd>${escHtml((entry.service && entry.service.cancellationPolicy) || answers.cancellationPolicy || 'por confirmar')}</dd></div>
                      <div><dt>Zona derivada</dt><dd>${escHtml(entry.zone)}</dd></div>
                      <div><dt>${boardingSlots.length ? 'Pines de abordaje' : 'Pin'}</dt><dd>${boardingSlots.length
                        ? boardingSlots.map((point, i) => (i + 1) + ': ' + (point.lat != null ? Number(point.lat).toFixed(5) + ', ' + Number(point.lng).toFixed(5) : 'sin pin')).join(' · ')
                        : (entry.lat != null ? Number(entry.lat).toFixed(5) + ', ' + Number(entry.lng).toFixed(5) : 'Sin pin registrado')}</dd></div>
                    </dl>
                  </div>
                  <div class="hx-card">
                    <div class="hx-card-head"><strong>Evidencia</strong><span>${gallery.length}/12 fotos</span></div>
                    <div class="hx-evidence-list">${evidenceRows.length ? evidenceRows.map((ev, i) => `
                      <div class="hx-evidence-row ${ev.fileName ? '' : 'is-missing'}">
                        ${ic(ev.fileName ? 'image' : 'alert','w-4 h-4')}
                        <span><strong>${escHtml(ev.label)}</strong><small>${escHtml(ev.fileName || 'Sin archivo cargado')}</small></span>
                        <button type="button" data-admin-evidence="${i}" ${ev.fileName ? '' : 'disabled'} class="hx-view-btn">${ic('eye','w-4 h-4')}Ver</button>
                      </div>`).join('') : '<p class="lg-muted">Sin evidencia registrada.</p>'}
                    </div>
                    ${gallery.length ? `<div class="hx-gallery">${gallery.slice(0, 12).map((m, i) => `<button type="button" data-admin-gallery="${i}" aria-label="Ver foto ${i + 1}"><img src="${escHtml(mediaSrc(m))}" alt="" /></button>`).join('')}</div>` : ''}
                  </div>
                  <div class="hx-card">
                    <div class="hx-card-head"><strong>Historial</strong><span>${timeline.length} movimientos</span></div>
                    ${timeline.length ? timeline.map(ev => `<div class="hx-audit-row"><strong>${escHtml(ev.title)}</strong><span>${escHtml(ev.detail)}</span><small>${escHtml(String(ev.at || '').slice(0, 16).replace('T',' '))}</small></div>`).join('') : '<p class="lg-muted">Sin movimientos registrados todavía.</p>'}
                    ${entry.kind === 'line' && entry.line.declineReason ? `<p class="hx-red-text">Motivo registrado: ${escHtml(entry.line.declineReason)}</p>` : ''}
                  </div>
                  <div class="hx-card">
                    <div class="hx-card-head"><strong>Checklist del expediente</strong><span>${checklist.done} de ${checklist.total} · ${checklist.percent}%</span></div>
                    <div class="hx-progress" aria-label="Ficha ${checklist.percent}%"><i style="width:${checklist.percent}%"></i></div>
                    <ul class="hx-checklist">${checklist.items.map(i => `<li class="${i.ok ? 'is-ok' : 'is-missing'}"><i aria-hidden="true"></i><span>${escHtml(i.label)}</span><small>${i.ok ? 'Cumple' : 'Falta'}</small></li>`).join('')}</ul>
                    ${checklist.recommended.some(i => !i.ok) ? `<p class="lg-muted">Recomendado, no bloquea: ${escHtml(checklist.recommended.filter(i => !i.ok).map(i => i.label).join(', '))}.</p>` : ''}
                    ${checklist.complete ? '' : '<p class="lg-muted">Aceptar con faltante exige motivo registrado en auditoría.</p>'}
                  </div>
                  <div class="hx-card hx-decision-card">
                    <div class="hx-card-head"><strong>Comisión y decisión</strong><span>${item.commissionPct != null ? 'manual' : 'automática Maestro'}</span></div>
                    <dl class="hx-data-list">
                      <div><dt>Precio a reportar</dt><dd>${breakdown.reportPrice != null ? money(breakdown.reportPrice) : 'Sin precio cargado'}</dd></div>
                      <div><dt id="admin-commission-label">Comisión Hype ${breakdown.commissionPct}%</dt><dd id="admin-commission-amount">${breakdown.commissionAmount != null ? money(breakdown.commissionAmount) : '—'}</dd></div>
                      <div><dt>Precio final al explorador</dt><dd><strong id="admin-final-price">${breakdown.finalPrice != null ? money(breakdown.finalPrice) : 'Por definir'}</strong></dd></div>
                      <div><dt>Colaborador recibe</dt><dd>${breakdown.reportPrice != null ? money(breakdown.reportPrice) + ' íntegro' : 'Sin precio'}</dd></div>
                    </dl>
                    ${breakdown.reportPrice == null ? '<p class="lg-muted">Sin precio no se puede publicar ni calcular la comisión. <button type="button" data-admin-request-price class="hx-export-btn">Pedir precio al colaborador</button></p>' : ''}
                    <div class="hx-commission-row">
                      <button type="button" data-admin-commission-step="-1" class="hx-step-btn" aria-label="Bajar comisión">${ic('minus','w-4 h-4')}</button>
                      <label><span>Comisión Hype</span><span class="hx-commission-input"><input id="admin-commission" type="number" min="0" max="100" step="0.5" value="${commission}" aria-label="Comisión en porcentaje" /><b>%</b></span></label>
                      <button type="button" data-admin-commission-step="1" class="hx-step-btn" aria-label="Subir comisión">${ic('plus','w-4 h-4')}</button>
                      <button type="button" id="admin-commission-save" class="hx-save-btn">Guardar</button>
                    </div>
                    ${reasonOpen ? `
                      <label class="hx-reason"><span>${state.adminReasonAction === 'pause' ? 'Motivo de la pausa' : state.adminReasonAction === 'correction' ? 'Corrección que debe hacer el colaborador' : state.adminReasonAction === 'accept-incomplete' ? 'Motivo para aceptar con faltante' : 'Motivo de la declinación'}</span>
                      <textarea id="admin-reason" rows="3" placeholder="Escribe el motivo que verá el colaborador"></textarea></label>
                      <div class="hx-decision-row">
                        <button type="button" id="admin-reason-cancel" class="hx-decision-btn is-neutral">Cancelar</button>
                        <button type="button" id="admin-reason-confirm" class="hx-decision-btn is-decline">${state.adminReasonAction === 'pause' ? 'Confirmar pausa' : state.adminReasonAction === 'correction' ? 'Enviar corrección' : state.adminReasonAction === 'accept-incomplete' ? 'Aceptar con motivo' : 'Confirmar declinación'}</button>
                      </div>` : `
                      <div class="hx-decision-row">
                        <button type="button" data-admin-decision="accept" class="hx-decision-btn is-accept" ${entry.status === 'ACTIVE' ? 'disabled' : ''}>Aceptar y publicar</button>
                        <button type="button" data-admin-decision="decline" class="hx-decision-btn is-decline" ${entry.status !== 'PENDING_REVIEW' ? 'disabled' : ''}>Declinar</button>
                      </div>
                      <div class="hx-decision-row is-secondary">
                        <button type="button" data-admin-decision="correction" class="hx-decision-btn is-neutral" ${entry.status !== 'PENDING_REVIEW' ? 'disabled' : ''}>Pedir corrección</button>
                        <button type="button" data-admin-decision="pause" class="hx-decision-btn is-neutral" ${entry.status !== 'ACTIVE' ? 'disabled' : ''}>Pausar</button>
                      </div>`}
                    <p class="lg-muted">Pedir corrección genera la lista exacta de faltantes: aviso en su panel y WhatsApp preparado para que lo envíes. Solo lo activo se ofrece públicamente.</p>
                    ${state.adminWhatsAppUrl ? `<a class="hx-export-btn" href="${escHtml(state.adminWhatsAppUrl)}" target="_blank" rel="noopener">Enviar requerimiento por WhatsApp</a>
                    <p class="lg-muted">Mensaje preparado, no enviado automáticamente. Tú lo envías con un toque.</p>` : ''}
                  </div>
                </div>
              </div>`;
            };
            const resumenHtml = () => `
              ${filtersHtml}${kpisHtml}
              <div class="hx-card"><div class="hx-card-head"><strong>Qué requiere tu atención</strong><span>datos reales</span></div>
                <p class="lg-muted">${queue.length ? queue.length + ' por decidir · ' + queue.filter(e => !e.checklist.complete).length + ' ficha(s) incompleta(s) · ' + analytics.totals.pendingCount + ' reserva(s) esperando aceptación.' : 'Sin pendientes por decidir. ' + analytics.totals.pendingCount + ' reserva(s) esperando aceptación.'}</p>
                <button type="button" data-admin-go="pendientes" class="hx-export-btn">Ir a Pendientes</button></div>
              ${chartHtml}
              <div class="hx-card"><div class="hx-card-head"><strong>Colaboradores</strong><span>${analytics.collaborators.length} con este filtro</span></div>${tableHtml(analytics.collaborators, true)}</div>
              ${funnelAdminHtml()}
              ${rankingHtml}`;
            const expedienteHtml = () => `
              ${filtersHtml}
              <div class="hx-entry-picker" role="tablist" aria-label="Expedientes">${entries.length ? entries.map(e => `
                <button type="button" data-admin-open="${escHtml(e.key)}" class="${e.key === state.adminSelectedKey ? 'is-active' : ''}">
                  <span><strong>${escHtml(e.account.name)}</strong><small>${escHtml(e.name)} · ${escHtml(e.categoryTitle)}</small></span>${statusChip(e.status)}
                </button>`).join('') : '<span class="lg-muted">Sin expedientes para este filtro.</span>'}</div>
              ${entryDetailHtml(selected)}`;
            const operacionHtml = () => {
              const pins = H.operationPins(state.partnerRegistry);
              return `${filtersHtml}${kpisHtml}
              <div class="hx-card"><div class="hx-card-head"><strong>Operación en vivo</strong><span>${pins.length} pin(es)</span></div>
                ${pins.length ? `<div class="hx-operation-map">${pins.map(pin => `<button type="button" data-admin-pin="${escHtml(pin.label + ' · ' + pin.name)}" class="hx-operation-pin is-${escHtml(pin.kind)}"><strong>${escHtml(pin.label)}</strong><small>${escHtml(pin.name)} · ${escHtml(pin.detail)}</small></button>`).join('')}</div>
                <p class="lg-muted">Conductor solo con línea ACTIVA y En línea. Toca un pin para ver su detalle.</p>`
                : '<p class="lg-muted">Sin operación en vivo: sin reservas de hoy ni conductores en línea. El mapa aparece cuando haya actividad real.</p>'}
              </div>
              <div class="hx-two-col">${chartHtml}${rankingHtml}</div>
              <div class="hx-card"><div class="hx-card-head"><strong>Operación por colaborador</strong><span>${periodLabel}</span></div>${tableHtml(analytics.collaborators, false)}</div>`;
            };
            const corteHtml = () => `
              ${filtersHtml}${kpisHtml}
              <div class="hx-two-col">
                <div class="hx-card"><div class="hx-card-head"><strong>Corte</strong><span>${periodLabel} · ${escHtml(state.adminCategory === 'todas' ? 'Todas las categorías' : (H.SERVICE_CATEGORIES.find(c => c.id === state.adminCategory) || {}).title || '')} · ${escHtml(state.adminZone === 'todas' ? 'Todas las zonas' : state.adminZone)}</span></div>
                  <dl class="hx-data-list">
                    <div><dt>Ventas precio final</dt><dd>${money(analytics.totals.sales)}</dd></div>
                    <div><dt>Ingreso colaborador</dt><dd class="hx-green-text">${money(analytics.totals.collaboratorIncome)}</dd></div>
                    <div><dt>Comisión Hype</dt><dd>${money(analytics.totals.commission)}</dd></div>
                    <div><dt>Efectivo</dt><dd>${money(analytics.totals.cash)}</dd></div>
                    <div><dt>Tarjeta</dt><dd>${money(analytics.totals.card)}</dd></div>
                    <div><dt>Reservas / usados</dt><dd>${analytics.totals.reservations} / ${analytics.totals.used}</dd></div>
                    <div><dt>Cancelaciones</dt><dd>${analytics.totals.cancellations}</dd></div>
                    <div><dt>Ticket promedio</dt><dd>${money(analytics.totals.ticketAverage)}</dd></div>
                  </dl>
                  <div class="hx-table-wrap"><table class="hx-table"><thead><tr><th>Colaborador</th><th>Ventas</th><th>Comisión</th><th>A liquidar</th></tr></thead>
                  <tbody>${analytics.collaborators.length ? analytics.collaborators.map(r => `<tr><td><strong>${escHtml(r.name)}</strong></td><td>${money(r.sales)}</td><td>${money(r.commission)}</td><td><strong>${money(r.collaboratorIncome)}</strong></td></tr>`).join('')
                    + `<tr><td><strong>Total</strong></td><td><strong>${money(analytics.totals.sales)}</strong></td><td><strong>${money(analytics.totals.commission)}</strong></td><td><strong>${money(analytics.totals.collaboratorIncome)}</strong></td></tr>`
                    : '<tr><td colspan="4" class="hx-empty-cell">Sin colaboradores para este filtro.</td></tr>'}</tbody></table></div>
                  <p class="lg-muted">Cancelaciones aparte: ${analytics.totals.cancellations}. ${analytics.totals.sales ? '' : 'Sin ventas en el periodo: CSV y PDF se habilitan con la primera venta.'}</p>
                  <div class="hx-export-row">
                    <button type="button" id="admin-export-csv" class="hx-export-btn is-csv" ${analytics.totals.sales ? '' : 'disabled'}>${ic('download','w-4 h-4')}CSV</button>
                    <button type="button" id="admin-export-pdf" class="hx-export-btn is-pdf" ${analytics.totals.sales ? '' : 'disabled'}>${ic('doc','w-4 h-4')}PDF / Compartir</button>
                    <button type="button" id="admin-share" class="hx-export-btn" ${analytics.totals.sales ? '' : 'disabled'}>${ic('share','w-4 h-4')}Compartir</button>
                  </div>
                </div>
                ${chartHtml}
              </div>
              <div class="hx-card"><div class="hx-card-head"><strong>Detalle del corte</strong><span>${analytics.collaborators.length} colaboradores</span></div>${tableHtml(analytics.collaborators, false)}</div>`;
            const pendientesHtml = () => {
              const anomalyAlerts = F.adminAnomalies(state.partnerRegistry);
              const allAlerts = H.dedupeAdminAlerts(F.adminUrgency([...alerts, ...anomalyAlerts], entries));
              const visibleAlerts = allAlerts.filter(a => state.adminAlertFilter === 'todas'
                || (state.adminAlertFilter === 'decisiones' && a.kind === 'decision')
                || (state.adminAlertFilter === 'datos' && a.kind !== 'decision'));
              const alertGroups = H.adminAlertGroups(visibleAlerts);
              return `
              ${filtersHtml}${kpisHtml}
              <div class="hx-card"><div class="hx-card-head"><strong>Cola de decisiones</strong><span>${state.adminReviewedToday} de ${state.adminReviewedToday + queue.length} hoy</span></div>
                <div class="hx-progress" aria-label="Decisiones de hoy"><i style="width:${(state.adminReviewedToday + queue.length) ? Math.round(state.adminReviewedToday / (state.adminReviewedToday + queue.length) * 100) : 100}%"></i></div>
                ${queue.length ? queue.map(e => `<button type="button" data-admin-open="${escHtml(e.key)}" class="hx-queue-row">
                    <span><strong>${escHtml(e.name)}</strong><small>${escHtml(e.categoryTitle)} · ${escHtml(e.zone)}${e.ageDays != null ? ' · hace ' + e.ageDays + (e.ageDays === 1 ? ' día' : ' días') : ''} · ficha ${e.checklist.done}/${e.checklist.total}</small></span>
                    <span class="hx-chips">${e.chips.map(c => `<i class="hx-chip ${/FALTA|INCOMPLETA/.test(c) ? 'is-urgent' : ''}">${escHtml(c)}</i>`).join('')}</span>
                  </button>`).join('')
                  + `<button type="button" data-admin-open="${escHtml(queue[0].key)}" class="hx-export-btn">Revisar el más antiguo</button>`
                : '<p class="lg-muted"><strong>Sin pendientes por decidir.</strong> Cuando un colaborador envíe una línea a revisión, aparecerá aquí ordenada por antigüedad.</p>'}
              </div>
              <div class="hx-segment hx-alert-filters" role="group" aria-label="Tipo de pendiente">
                ${[['todas','Todas'],['decisiones','Decisiones'],['datos','Datos']].map(([v,l]) => `<button type="button" data-admin-alert-filter="${v}" class="${state.adminAlertFilter === v ? 'is-active' : ''}">${l}</button>`).join('')}
              </div>
              ${funnelAdminHtml()}
              <div class="hx-alert-list">${alertGroups.length ? alertGroups.map(g => {
                const allRead = g.alerts.every(a => state.adminReadAlerts.includes(a.id));
                return `<article class="hx-alert hx-alert-group ${allRead ? 'is-read' : ''}">
                  <div class="hx-alert-group-head"><strong>${escHtml(g.accountName)}</strong><small>${escHtml(g.summary)}</small>
                    <button type="button" data-admin-alert-read-group="${escHtml(g.alerts.map(a => a.id).join('|'))}" class="hx-read-btn">${allRead ? 'Marcar no leídas' : 'Marcar todas leídas'}</button></div>
                  ${g.alerts.map(a => {
                    const read = state.adminReadAlerts.includes(a.id);
                    return `<div class="hx-alert-row ${read ? 'is-read' : ''}">
                      <button type="button" data-admin-open="${escHtml(a.entryKey)}" class="hx-alert-main">
                        <span class="hx-alert-icon">${ic(a.kind === 'decision' ? 'bell' : 'alert','w-4 h-4')}</span>
                        <span><strong>${escHtml(a.plain || a.title)}</strong><small>${escHtml(a.detail)}</small></span>
                        ${read ? '' : '<i aria-label="No leída"></i>'}
                      </button>
                      <button type="button" data-admin-alert-read="${escHtml(a.id)}" class="hx-read-btn">${read ? 'Marcar no leída' : 'Marcar leída'}</button>
                    </div>`;
                  }).join('')}
                </article>`;
              }).join('') : '<div class="hx-card"><strong>Sin pendientes</strong><p class="lg-muted">No hay decisiones, evidencia faltante ni horarios ambiguos para este filtro.</p></div>'}</div>`;
            };
            const sectionBuilders = { resumen: resumenHtml, expediente: expedienteHtml, operacion: operacionHtml, corte: corteHtml, pendientes: pendientesHtml };
            const sectionHtml = (sectionBuilders[state.adminSection] || expedienteHtml)();
            box.innerHTML = `${adminHeader()}
              <div class="flex-1 overflow-y-auto px-3.5 pt-2 pb-52 text-xs hx-content hx-admin-content">
                ${adminToastHtml()}
                ${state.cloudReadStatus === 'error-lectura' ? `<div class="hx-card hx-error-card" role="alert"><strong>No se pudo leer la nube</strong>
                  <p class="lg-muted">Estás viendo la última copia guardada en este dispositivo. Nada se marcó como guardado sin confirmación.</p>
                  <button type="button" data-cloud-retry class="hx-export-btn">Reintentar</button></div>` : ''}
                ${state.cloudStatus === 'conectando' ? '<div class="hx-skeleton" aria-label="Cargando"><i></i><i></i><i></i><span>Cargando…</span></div>' : ''}
                ${sectionHtml}
              </div>
              ${state.adminEvidence ? `<div class="hx-evidence-overlay" role="dialog" aria-label="Evidencia">
                <div class="hx-evidence-dialog">
                  <div class="hx-card-head"><strong>${escHtml(state.adminEvidence.title)}</strong><button type="button" id="admin-evidence-close" class="hx-icon-btn" aria-label="Cerrar evidencia">${ic('close','w-4 h-4')}</button></div>
                  ${state.adminEvidence.src ? `<img src="${state.adminEvidence.src}" alt="${escHtml(state.adminEvidence.title)}" />` : `<p class="lg-muted">El archivo <strong>${escHtml(state.adminEvidence.fileName)}</strong> está registrado, pero su vista previa no está en la nube todavía.</p>
                  <button type="button" data-admin-evidence-request class="hx-export-btn">Pedirla de nuevo al colaborador</button>
                  <p class="lg-muted">Crea el requerimiento en su panel; WhatsApp queda preparado, no se envía solo.</p>`}
                </div></div>` : ''}`;
            const rerender = () => renderAfterPhone();
            const search = document.getElementById('admin-search');
            search?.addEventListener('input', () => {
              state.adminQuery = search.value;
              const pos = search.selectionStart;
              rerender();
              const next = document.getElementById('admin-search');
              if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
            });
            document.getElementById('admin-search-clear')?.addEventListener('click', () => { state.adminQuery = ''; rerender(); });
            box.querySelectorAll('[data-admin-period]').forEach(b => b.addEventListener('click', () => { state.adminPeriod = b.dataset.adminPeriod; rerender(); }));
            box.querySelectorAll('[data-admin-filter-open]').forEach(b => b.addEventListener('click', () => {
              state.adminFilterOpen = state.adminFilterOpen === b.dataset.adminFilterOpen ? '' : b.dataset.adminFilterOpen; rerender();
            }));
            box.querySelectorAll('[data-admin-category]').forEach(b => b.addEventListener('click', () => { state.adminCategory = b.dataset.adminCategory; state.adminFilterOpen = ''; rerender(); }));
            box.querySelectorAll('[data-admin-zone]').forEach(b => b.addEventListener('click', () => { state.adminZone = b.dataset.adminZone; state.adminFilterOpen = ''; rerender(); }));
            box.querySelectorAll('[data-admin-go]').forEach(b => b.addEventListener('click', () => { clearAdminNotice(); state.adminSection = b.dataset.adminGo; rerender(); }));
            box.querySelector('[data-admin-notice-close]')?.addEventListener('click', () => { clearAdminNotice(); rerender(); });
            box.querySelectorAll('[data-admin-open]').forEach(el => {
              const open = () => { clearAdminNotice(); state.adminSelectedKey = el.dataset.adminOpen; state.adminSection = 'expediente'; state.adminReasonKey = ''; rerender(); };
              el.addEventListener('click', open);
              el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
            });
            box.querySelectorAll('[data-admin-alert-filter]').forEach(b => b.addEventListener('click', () => { state.adminAlertFilter = b.dataset.adminAlertFilter; rerender(); }));
            box.querySelectorAll('[data-admin-alert-read]').forEach(b => b.addEventListener('click', () => {
              const id = b.dataset.adminAlertRead;
              state.adminReadAlerts = state.adminReadAlerts.includes(id)
                ? state.adminReadAlerts.filter(x => x !== id) : [...state.adminReadAlerts, id];
              rerender();
            }));
            document.getElementById('admin-evidence-close')?.addEventListener('click', () => { state.adminEvidence = null; rerender(); });
            box.querySelectorAll('[data-admin-alert-read-group]').forEach(b => b.addEventListener('click', () => {
              const ids = String(b.dataset.adminAlertReadGroup || '').split('|').filter(Boolean);
              const allRead = ids.every(id => state.adminReadAlerts.includes(id));
              state.adminReadAlerts = allRead
                ? state.adminReadAlerts.filter(id => !ids.includes(id))
                : [...new Set([...state.adminReadAlerts, ...ids])];
              rerender();
            }));
            document.getElementById('admin-focus-close')?.addEventListener('click', () => { state.adminFocus = null; rerender(); });
            if (selected) {
              const acc = selected.account;
              const item = selected.kind === 'line' ? selected.line : selected.service;
              const gallery = (H.mediaList ? H.mediaList(acc, selected.categoryId) : ((acc.media || {})[selected.categoryId] || [])).filter(m => m && typeof m === 'object');
              box.querySelector('[data-admin-map]')?.addEventListener('click', () => {
                if (selected.lat == null || selected.lng == null) {
                  state.adminFocus = null;
                  state.adminNotice = 'Sin pin registrado para ' + selected.name + '. Pide al colaborador que marque su ubicación en la entrevista.';
                } else {
                  state.adminNotice = '';
                  state.adminFocus = { key: selected.key, name: selected.name, lat: selected.lat, lng: selected.lng };
                }
                rerender();
              });
              if (state.adminFocus && state.adminFocus.key === selected.key) {
                const mapEl = document.getElementById('admin-focus-map');
                if (mapEl) {
                  ensureMapProvider().then((provider) => {
                    if (!provider || !mapEl.isConnected) return;
                    try {
                      if (provider.name === 'mapbox') provider.gl.accessToken = provider.token;
                      const focusMap = new provider.gl.Map({
                        container: mapEl, style: mapStyleUrl(provider, state.glassTheme !== 'day'),
                        center: [state.adminFocus.lng, state.adminFocus.lat], zoom: 14, interactive: false, attributionControl: false
                      });
                      miniMaps.push(focusMap);
                      new provider.gl.Marker({ color: '#000000' }).setLngLat([state.adminFocus.lng, state.adminFocus.lat]).addTo(focusMap);
                    } catch (_) { /* queda el respaldo con coordenadas */ }
                  });
                }
              }
              box.querySelectorAll('[data-admin-evidence]').forEach(b => b.addEventListener('click', () => {
                const req = H.CATEGORY_REQUIREMENTS[selected.categoryId] || { evidence: [] };
                if (selected.kind === 'line') {
                  const [field, label] = req.evidence[Number(b.dataset.adminEvidence)] || ['', 'Evidencia'];
                  const fileName = String((selected.line.evidence || {})[field] || '');
                  const media = gallery.find(m => m.name === fileName || m.fileName === fileName);
                  state.adminEvidence = { title: label, fileName, src: ((selected.line.evidenceFiles || {})[field] || {}).url || ((selected.line.evidenceFiles || {})[field] || {}).dataUrl || mediaSrc(media) };
                } else {
                  const media = (selected.service.media || [])[Number(b.dataset.adminEvidence)] || {};
                  state.adminEvidence = { title: 'Foto del servicio', fileName: media.name || 'Archivo del servicio', src: mediaSrc(media) };
                }
                rerender();
              }));
              box.querySelectorAll('[data-admin-gallery]').forEach(b => b.addEventListener('click', () => {
                const media = gallery[Number(b.dataset.adminGallery)] || {};
                state.adminEvidence = { title: media.name || 'Foto del colaborador', fileName: media.name || '', src: mediaSrc(media) };
                rerender();
              }));
              const saveCommission = (value) => {
                const pct = Math.max(0, Math.min(100, Number(value)));
                if (!Number.isFinite(pct)) { state.adminNotice = 'Escribe una comisión válida entre 0 y 100.'; rerender(); return; }
                const res = selected.kind === 'line'
                  ? H.setLineCommission(acc, selected.categoryId, pct)
                  : H.setServiceCommission(acc, selected.service.id, pct);
                state.adminNotice = res.ok ? 'Comisión guardada: ' + pct + '% para ' + selected.name + '.' : (res.error || 'No se pudo guardar la comisión.');
                if (res.ok) savePartnerRegistry();
                rerender();
              };
              document.getElementById('admin-commission')?.addEventListener('input', (ev) => {
                const pct = Math.max(0, Math.min(100, Number(ev.target.value) || 0));
                const reportSvc2 = selected.kind === 'service' ? selected.service
                  : (acc.services || []).find(x => x.categoryId === selected.categoryId);
                const bd = H.priceBreakdown(reportSvc2 ? reportSvc2.price : null, { ...item, commissionPct: pct });
                const label = document.getElementById('admin-commission-label');
                const amount = document.getElementById('admin-commission-amount');
                const finalEl = document.getElementById('admin-final-price');
                if (label) label.textContent = 'Comisión Hype ' + pct + '%';
                if (amount) amount.textContent = bd.commissionAmount != null ? money(bd.commissionAmount) : '—';
                if (finalEl) finalEl.textContent = bd.finalPrice != null ? money(bd.finalPrice) : 'Por definir';
              });
              document.getElementById('admin-commission-save')?.addEventListener('click', () => saveCommission(document.getElementById('admin-commission')?.value));
              box.querySelectorAll('[data-admin-commission-step]').forEach(b => b.addEventListener('click', () => {
                saveCommission(H.commissionPctFor(item) + Number(b.dataset.adminCommissionStep));
              }));
              box.querySelector('[data-admin-request-price]')?.addEventListener('click', () => {
                state.adminReasonKey = selected.key; state.adminReasonAction = 'correction'; rerender();
                const ta = document.getElementById('admin-reason');
                if (ta) { ta.value = 'Falta tu precio a reportar en MXN para poder publicar y calcular la comisión.'; ta.focus(); }
              });
              box.querySelector('[data-admin-evidence-request]')?.addEventListener('click', () => {
                const res = H.requestServiceData(acc, selected, { admin: 'One By Pro',
                  reason: 'La evidencia «' + (state.adminEvidence ? state.adminEvidence.title : 'registrada')
                    + '» no se ve en la nube; vuelve a subirla desde tu panel.', channel: 'app' });
                state.adminEvidence = null;
                if (res.ok) {
                  savePartnerRegistry();
                  const phone = String(acc.whatsapp || (acc.profile && acc.profile.phone) || '').replace(/\D/g, '');
                  const link = location.origin + location.pathname + '?native=1';
                  state.adminWhatsAppText = H.whatsappDataRequestText(res.request, link);
                  state.adminWhatsAppUrl = phone
                    ? 'https://wa.me/' + (phone.length === 10 ? '52' + phone : phone) + '?text=' + encodeURIComponent(state.adminWhatsAppText) : '';
                  state.adminNotice = 'Requerimiento creado para ' + selected.name + ': evidencia por volver a subir. WhatsApp quedó preparado para que lo envíes.';
                } else state.adminNotice = res.error || 'No se pudo crear el requerimiento.';
                rerender();
              });
              const applyDecision = (decision, reason) => {
                if (decision === 'correction') {
                  const res = H.requestServiceData(acc, selected, { admin: 'One By Pro', reason, channel: 'app' });
                  if (res.ok) {
                    savePartnerRegistry();
                    state.adminReasonKey = ''; state.adminReasonAction = '';
                    const phone = String(acc.whatsapp || (acc.profile && acc.profile.phone) || '').replace(/\D/g, '');
                    const link = location.origin + location.pathname + '?native=1';
                    state.adminWhatsAppText = H.whatsappDataRequestText(res.request, link);
                    state.adminWhatsAppUrl = phone
                      ? 'https://wa.me/' + (phone.length === 10 ? '52' + phone : phone) + '?text=' + encodeURIComponent(state.adminWhatsAppText) : '';
                    state.adminNotice = 'Requerimiento creado para ' + selected.name + ': faltan '
                      + res.request.missing.join(', ') + '. Ya se ve en su panel; WhatsApp quedó preparado para que lo envíes.';
                  } else state.adminNotice = res.error || 'No se pudo crear el requerimiento.';
                  rerender(); return;
                }
                const res = selected.kind === 'line'
                  ? H.adminReviewLine(acc, selected.categoryId, decision, { admin: 'One By Pro', reason })
                  : H.adminReviewService(acc, selected.service.id, decision, { admin: 'One By Pro', reason });
                if (res.ok) {
                  savePartnerRegistry();
                  state.adminReasonKey = ''; state.adminReasonAction = '';
                  state.adminWhatsAppUrl = '';
                  state.adminReviewedToday += 1;
                  state.adminNotice = decision === 'accept' ? selected.name + ' quedó activo y publicado.'
                    : decision === 'pause' ? selected.name + ' quedó pausado.'
                    : selected.name + ' volvió a borrador con el motivo registrado.';
                  const nextQueue = H.adminDecisionQueue(state.partnerRegistry, filters)
                    .filter(e => e.key !== selected.key);
                  if (nextQueue.length) { state.adminSelectedKey = nextQueue[0].key; state.adminSection = 'expediente'; }
                  else state.adminSection = 'pendientes';
                } else state.adminNotice = res.error || 'No se pudo aplicar la decisión.';
                rerender();
              };
              box.querySelectorAll('[data-admin-decision]').forEach(b => b.addEventListener('click', () => {
                const decision = b.dataset.adminDecision;
                if (decision === 'accept' && H.serviceDataChecklist(acc, selected).complete) applyDecision('accept', '');
                else if (decision === 'accept') { state.adminReasonKey = selected.key; state.adminReasonAction = 'accept-incomplete'; rerender(); }
                else { state.adminReasonKey = selected.key; state.adminReasonAction = decision; rerender(); }
              }));
              document.getElementById('admin-reason-cancel')?.addEventListener('click', () => { state.adminReasonKey = ''; state.adminReasonAction = ''; rerender(); });
              document.getElementById('admin-reason-confirm')?.addEventListener('click', () => {
                const reason = String(document.getElementById('admin-reason')?.value || '').trim();
                if (!reason) { state.adminNotice = 'Escribe el motivo antes de confirmar.'; rerender(); return; }
                applyDecision(state.adminReasonAction === 'pause' ? 'pause' : state.adminReasonAction === 'accept-incomplete' ? 'accept' : state.adminReasonAction === 'correction' ? 'correction' : 'decline', reason);
              });
            }
            box.querySelectorAll('[data-admin-pin]').forEach(b => b.addEventListener('click', () => {
              state.adminNotice = b.dataset.adminPin; rerender();
            }));
            const corteText = () => [
              'Corte Hype · ' + periodLabel,
              'Ventas: ' + money(analytics.totals.sales),
              'Reservas: ' + analytics.totals.reservations,
              'Ingreso colaborador: ' + money(analytics.totals.collaboratorIncome),
              'Comisión Hype: ' + money(analytics.totals.commission),
              'Efectivo: ' + money(analytics.totals.cash) + ' · Tarjeta: ' + money(analytics.totals.card)
            ].join('\n');
            document.getElementById('admin-export-csv')?.addEventListener('click', () => {
              const blob = new Blob([H.adminCsv(analytics, filters)], { type: 'text/csv;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url; a.download = 'corte-hype-' + state.adminPeriod + '.csv';
              document.body.appendChild(a); a.click(); a.remove();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              state.adminNotice = 'CSV del corte descargado.';
            });
            document.getElementById('admin-export-pdf')?.addEventListener('click', () => {
              const rows = analytics.collaborators.map(r => '<tr><td>' + escHtml(r.name) + '</td><td>' + escHtml(r.categories.join(', ')) + '</td><td>' + escHtml(r.zones.join(', ')) + '</td><td>' + money(r.sales) + '</td><td>' + r.reservations + '</td><td>' + money(r.collaboratorIncome) + '</td><td>' + money(r.commission) + '</td></tr>').join('');
              const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Corte Hype</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#111;margin:32px}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border-bottom:1px solid #ddd;padding:7px;text-align:left}h1{font-size:20px}pre{font:inherit;white-space:pre-wrap}</style></head><body><h1>Corte Hype · ' + periodLabel + '</h1><pre>' + escHtml(corteText()) + '</pre><table><thead><tr><th>Colaborador</th><th>Categoría</th><th>Zona</th><th>Ventas</th><th>Reservas</th><th>Ingreso</th><th>Comisión</th></tr></thead><tbody>' + rows + '</tbody></table><script>window.addEventListener("load",function(){setTimeout(function(){window.print()},150)})<\/script></body></html>';
              const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const win = window.open(url, '_blank');
              if (!win) {
                const a = document.createElement('a');
                a.href = url; a.download = 'corte-hype-' + state.adminPeriod + '.html';
                document.body.appendChild(a); a.click(); a.remove();
                state.adminNotice = 'El navegador bloqueó la ventana de impresión; descargué el corte para guardarlo como PDF.';
                rerender();
              }
              setTimeout(() => URL.revokeObjectURL(url), 60000);
            });
            document.getElementById('admin-share')?.addEventListener('click', async () => {
              const text = corteText();
              try {
                if (navigator.share) await navigator.share({ title: 'Corte Hype', text });
                else if (navigator.clipboard) { await navigator.clipboard.writeText(text); state.adminNotice = 'Resumen del corte copiado.'; rerender(); }
                else { state.adminNotice = 'Compartir no está disponible en este navegador; usa CSV o PDF.'; rerender(); }
              } catch (_) { /* cancelado por el usuario */ }
            });
          }
        } else if (state.screen === 'ally-profile') {
          const acc = state.partnerRegistry.find(a => a.id === state.selectedOffer?.accountId);
          const line = acc?.lines[state.selectedOffer?.categoryId];
          const media = acc && line ? H.mediaList(acc, line.categoryId) : [];
          const cover = acc && line ? H.coverMedia(acc, line.categoryId) : null;
          const a = line?.answers || {};
          box.innerHTML = `
            ${header(acc ? escHtml(acc.name) : 'Colaborador', line ? catTitle(line.categoryId) + ' · ficha pública' : '', true)}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              ${cover ? `<img src="${cover.dataUrl}" alt="" class="w-full h-52 object-cover rounded-3xl" />`
                : `<div class="lg-float-card rounded-3xl h-40 flex items-center justify-center font-semibold">Sin foto de portada todavía</div>`}
              ${media.length > 1 ? `<div class="flex gap-2 overflow-x-auto pb-1">
                ${media.map(m => `<img src="${m.dataUrl}" alt="${escHtml(m.name)}" class="w-24 h-16 object-cover rounded-2xl shrink-0" />`).join('')}
              </div>` : ''}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
                <div class="font-bold text-sm">${escHtml(a.serviceName || a.businessName || a.brand || (acc && acc.name) || '')}</div>
                ${Object.entries(a).filter(([k]) => !['pinLat','pinLng','boardingPoints','scheduleDays','scheduleFrom','scheduleTo','schedule24Confirmed'].includes(k)).map(([k, v]) => `<div><span class="lg-muted">${escHtml(k)}:</span> <strong>${escHtml(k === 'schedule' ? H.lineScheduleText(a) : v)}</strong></div>`).join('')}
                ${line && line.categoryId === 'mar-tours' ? boardingPointsListHtml(H.completeBoardingPoints(a)) : ''}
                <div class="lg-muted">Operado por ${acc ? escHtml(acc.name) : ''} · verificado por One By Pro</div>
              </div>
              <button id="ally-reserve" class="w-full py-3 rounded-full lg-pill-active font-bold">Reservar este servicio</button>
              ${myAccount && acc && myAccount.id === acc.id ? '<button id="ally-my-dashboard" class="w-full py-3 rounded-full lg-fab font-bold">Este es mi servicio · Ir a mi dashboard</button>' : ''}
            </div>`;
          document.getElementById('ally-reserve')?.addEventListener('click', () => {
            const card = H.publicServiceCards(state.partnerRegistry)
              .find(c => c.ownerId === acc?.id && c.categoryId === line?.categoryId);
            if (card) reserveCardById(card.id);
          });
          document.getElementById('ally-my-dashboard')?.addEventListener('click', () => setScreen('partner-dashboard'));

        } else {
          H.ensureAccountShape(myAccount);
          const lines = Object.values(myAccount.lines);
          const analytics = H.collaboratorAnalytics(state.partnerRegistry, myAccount.id);
          const hasAnything = lines.length > 0 || myAccount.services.length > 0;
          const activeServices = myAccount.services.filter(svc => svc.status === 'ACTIVE').length
            + lines.filter(l => l.status === 'ACTIVE' && !myAccount.services.some(svc => svc.categoryId === l.categoryId)).length;
          // Tarjetas del dueño: servicios registrados + línea legacy sin servicio cargado.
          const ownerCards = myAccount.services.map(svc => {
            const bd = H.priceBreakdown(svc.price, svc);
            const cat = H.SERVICE_CATEGORIES.find(c => c.id === svc.categoryId);
            return { ...svc, ownerName: '', categoryTitle: cat ? cat.title : svc.categoryId,
              schedule: H.scheduleText(svc), cover: (svc.media && svc.media[0]) || null, legacy: false,
              price: bd.finalPrice, reportPrice: bd.reportPrice, commissionPct: bd.commissionPct,
              commissionAmount: bd.commissionAmount, finalPrice: bd.finalPrice };
          }).concat(lines
            .filter(line => line.status !== 'DRAFT' && !myAccount.services.some(svc => svc.categoryId === line.categoryId))
            .map(line => {
              const cat = H.SERVICE_CATEGORIES.find(c => c.id === line.categoryId);
              const a = line.answers || {};
              const cover = H.coverMedia(myAccount, line.categoryId);
              return { id: 'line:' + myAccount.id + ':' + line.categoryId, ownerId: myAccount.id,
                ownerName: '', categoryId: line.categoryId, categoryTitle: cat ? cat.title : line.categoryId,
                type: cat ? cat.items[0] : '', name: a.serviceName || a.businessName || a.brand || myAccount.name,
                desc: '', price: null, reportPrice: null, commissionPct: H.commissionPctFor(line),
                commissionAmount: null, finalPrice: null, unit: '', schedule: a.schedule || '',
                detail: a.dock || a.zone || a.venue || '', cap: a.capacity || '', zone: a.zone || '',
                boardingPoints: line.categoryId === 'mar-tours' ? H.migrateBoardingPoints(a) : [],
                lat: a.pinLat ? Number(a.pinLat) : null, lng: a.pinLng ? Number(a.pinLng) : null,
                media: cover ? [{ kind: 'image', src: cover.dataUrl, name: cover.name }] : [],
                cover: cover ? { kind: 'image', src: cover.dataUrl, name: cover.name } : null,
                status: line.status, legacy: true };
            }));
          const moduleBtn = (id, icon, label, desc) => `
            <button data-dash-module="${id}" class="dash-module-btn lg-float-card rounded-2xl p-3.5 text-left space-y-1 min-h-[76px] active:scale-[0.98] transition">
              <span class="flex items-center gap-2 font-bold">${ic(icon, 'w-5 h-5')}${label}</span>
              <span class="lg-muted block">${desc}</span>
            </button>`;
          const moduleHead = (title, desc) => `
            <div class="hx-module-context"><span class="lg-muted">${desc}</span></div>`;
          const photosHtml = lines.map(line => {
            const media = H.mediaList(myAccount, line.categoryId);
            const label = line.categoryId === 'mar-tours' ? 'Fotos de tus embarcaciones'
              : line.categoryId === 'movilidad' ? 'Fotos de tu unidad'
              : line.categoryId === 'mesas-clubes' ? 'Fotos de tu local y platillos'
              : line.categoryId === 'estancias-villa' ? 'Fotos de tu propiedad'
              : line.categoryId === 'eventos' ? 'Fotos y flyers del evento' : 'Fotos de tu servicio';
            return `<div class="lg-float-card rounded-2xl p-3.5 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div class="font-bold">${label}</div>
                <span class="lg-pill px-2.5 py-1 rounded-full font-bold">${media.length}/12</span>
              </div>
              <div class="lg-muted">Estas fotos se muestran en tu ficha pública cuando ${catTitle(line.categoryId)} está activa. La portada es la primera que ve el viajero.</div>
              ${media.length ? `<div class="grid grid-cols-3 gap-2">
                ${media.map(m => `<div class="relative">
                  <img src="${escHtml(mediaSrc(m))}" alt="${escHtml(m.name)}" class="w-full h-20 object-cover rounded-2xl" />
                  ${m.cover ? '<span class="absolute top-1 left-1 lg-pill-active px-2 py-0.5 rounded-full font-bold text-[10px]">PORTADA</span>' : ''}
                  <div class="flex gap-1 mt-1">
                    ${m.cover ? '' : `<button data-media-cover="${line.categoryId}:${m.id}" class="media-cover-btn flex-1 py-1 rounded-full lg-fab font-bold text-[11px]">Portada</button>`}
                    <button data-media-remove="${line.categoryId}:${m.id}" class="media-remove-btn flex-1 py-1 rounded-full lg-fab font-bold text-[11px]">Quitar</button>
                  </div>
                </div>`).join('')}
              </div>` : '<div class="lg-fab rounded-2xl p-3 text-center font-semibold">Aún no cargas fotos de este servicio.</div>'}
              <label class="block w-full py-3 rounded-full lg-pill-active font-bold text-center cursor-pointer">
                Cargar fotos
                <input data-media-upload="${line.categoryId}" type="file" accept="image/*" multiple class="media-upload hidden" />
              </label>
            </div>`;
          }).join('');
          const draftCat = H.SERVICE_CATEGORIES.find(c => c.id === state.draftCategory) || H.SERVICE_CATEGORIES[1];
          const draftCfg = H.COLLAB_SERVICE_CATEGORIES[state.draftCategory] || {};
          const draftBoardingSlots = H.migrateBoardingPoints(state.draftBoardingPoints);
          const draftBoardingHtml = `
              <div class="space-y-3">
                <div>
                  <div class="font-bold inline-flex items-center gap-1.5">${ic('anchor', 'w-4 h-4')}Ubicaciones de abordaje</div>
                  <div class="lg-muted">Mar y Tours necesita dos puntos distintos. Nombra cada uno y marca su pin; el explorador elegirá dónde abordar.</div>
                </div>
                ${draftBoardingSlots.map((point, i) => `
                  <div class="hx-boarding-editor ${state.draftBoardingActive === point.id ? 'is-active' : ''}">
                    <div class="flex items-center gap-2">
                      <span class="hx-boarding-number">${i + 1}</span>
                      <strong class="flex-1">Punto de abordaje ${i + 1}</strong>
                      <span data-boarding-status="${point.id}" class="lg-muted font-semibold">${H.isCompleteBoardingPoint(point) ? 'Completo' : point.lat != null ? 'Pin marcado' : 'Sin pin'}</span>
                    </div>
                    <label class="block space-y-1"><span class="font-semibold">Nombre o lugar</span>
                      <input data-draft-boarding-label="${point.id}" value="${escHtml(point.label)}"
                        placeholder="${i === 0 ? 'Ej. Puerto Marqués' : 'Ej. Malecón del Zócalo'}"
                        class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                    <label class="block space-y-1"><span class="font-semibold">Zona (opcional)</span>
                      <input data-draft-boarding-zone="${point.id}" value="${escHtml(point.zone)}"
                        placeholder="Ej. Diamante o Tradicional"
                        class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                    <div class="grid grid-cols-2 gap-2">
                      <button type="button" data-draft-boarding-select="${point.id}" aria-pressed="${state.draftBoardingActive === point.id}"
                        class="py-2.5 rounded-full font-bold ${state.draftBoardingActive === point.id ? 'lg-pill-active' : 'lg-pill'}">Marcar punto ${i + 1}</button>
                      <button type="button" data-draft-boarding-remove="${point.id}"
                        class="py-2.5 rounded-full lg-pill font-bold" ${point.lat == null ? 'disabled' : ''}>Quitar pin ${i + 1}</button>
                    </div>
                  </div>`).join('')}
                <div class="space-y-1">
                  <span class="font-semibold">Mapa de abordaje</span>
                  <div data-draft-boarding-map class="w-full h-52 rounded-2xl overflow-hidden lg-fab" role="application"
                    aria-label="Mapa real de Acapulco con dos puntos de abordaje numerados. Toca para marcar el punto seleccionado"></div>
                  <div class="lg-muted">Estás marcando el punto ${state.draftBoardingActive === 'boarding-2' ? '2' : '1'}. Toca el mapa para poner o mover solo ese pin.</div>
                </div>
              </div>`;
          const serviceFormHtml = state.showServiceForm ? `
            <div class="lg-float-card rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">${state.editingServiceId ? 'Editar servicio' : 'Agregar servicio'}</div>
              ${state.draftError ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.draftError)}</div>` : ''}
              <div class="flex flex-wrap gap-1.5">
                ${H.SERVICE_CATEGORIES.map(c => `<button data-draft-cat="${c.id}" aria-pressed="${state.draftCategory === c.id}" class="draft-cat-btn px-3 py-2.5 rounded-full font-bold inline-flex items-center gap-1.5 ${state.draftCategory === c.id ? 'lg-pill-active' : 'lg-fab'}">${ic(c.icon, 'w-4 h-4')}${c.title}</button>`).join('')}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${draftCat.items.map(item => `<button data-draft-type="${escHtml(item)}" aria-pressed="${state.draftType === item}" class="draft-type-btn px-3 py-2 rounded-full font-bold ${state.draftType === item ? 'lg-pill-active' : 'lg-pill'}">${escHtml(item)}</button>`).join('')}
              </div>
              <label class="block space-y-1"><span class="font-semibold">Nombre del servicio</span>
                <input id="draft-name" value="${escHtml(state.draftFields.name)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Descripción</span>
                <input id="draft-desc" value="${escHtml(state.draftFields.desc)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">Precio a reportar (MXN)</span>
                  <input id="draft-price" type="number" min="1" inputmode="decimal" value="${escHtml(state.draftFields.price)}" placeholder="Ej. 3000" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" /></label>
                <label class="block space-y-1"><span class="font-semibold">Unidad</span>
                  ${pickerButton('unit', 'draft-unit', state.draftFields.unit, 'Selecciona la unidad')}</label>
              </div>
              <div class="lg-muted">Este es tu precio. One By Pro agrega su comisión y el explorador ve el precio final.</div>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">Desde</span>
                  ${pickerButton('time', 'draft-from', state.draftFields.from, 'Hora de inicio')}</label>
                <label class="block space-y-1"><span class="font-semibold">Hasta</span>
                  ${pickerButton('time', 'draft-to', state.draftFields.to, 'Hora de término')}</label>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${H.WEEK_DAYS.map(d => `<button data-draft-day="${d}" aria-pressed="${state.draftDays.includes(d)}" class="draft-day-btn w-10 h-10 rounded-full font-bold ${state.draftDays.includes(d) ? 'lg-pill-active' : 'lg-fab'}">${d}</button>`).join('')}
              </div>
              ${state.draftFields.from && state.draftFields.from === state.draftFields.to && !state.draftFields.open24 ? `
              <div class="lg-fab rounded-2xl p-3 space-y-2" role="group" aria-label="Confirmar horario">
                <div class="font-bold">¿Abres 24 horas?</div>
                <div class="lg-muted">Pusiste la misma hora de inicio y término. Sin tu confirmación se mostrará «horario por confirmar».</div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" id="draft-open24" class="py-2.5 rounded-full lg-pill-active font-bold">Sí, 24 horas</button>
                  <button type="button" id="draft-fix-schedule" class="py-2.5 rounded-full lg-pill font-bold">Corregir horario</button>
                </div>
              </div>` : ''}
              ${state.draftCategory === 'mar-tours' ? `
              <label class="block space-y-1"><span class="font-semibold">${escHtml(draftCfg.capLabel || 'Capacidad')}</span>
                <input id="draft-cap" value="${escHtml(state.draftFields.cap)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              ${draftBoardingHtml}` : `
              <label class="block space-y-1"><span class="font-semibold">${escHtml(draftCfg.detailLabel || 'Detalle clave')}</span>
                <input id="draft-detail" value="${escHtml(state.draftFields.detail)}" placeholder="${escHtml(draftCfg.detailPlaceholder || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">${escHtml(draftCfg.capLabel || 'Capacidad')}</span>
                  <input id="draft-cap" value="${escHtml(state.draftFields.cap)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">Zona</span>
                  <input id="draft-zone" value="${escHtml(state.draftFields.zone)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              </div>
              <div class="space-y-1">
                <span class="font-semibold">Ubicación en el mapa</span>
                <div data-draft-pinmap class="w-full h-44 rounded-2xl overflow-hidden lg-fab" role="application"
                  aria-label="Mapa real de Acapulco. Toca para marcar la ubicación del servicio"></div>
                <div class="lg-muted">${state.draftFields.lat && state.draftFields.lng ? 'Ubicación marcada en el mapa.' : 'Toca el mapa para marcar dónde está tu servicio.'}</div>
              </div>`}

              <label class="block space-y-1"><span class="font-semibold">Qué incluye (separado por comas)</span>
                <input id="draft-inclusions" value="${escHtml(Array.isArray(state.draftFields.inclusions) ? state.draftFields.inclusions.join(', ') : (state.draftFields.inclusions || ''))}" placeholder="Ej. cover, mesa, bebidas" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Política de cancelación</span>
                <input id="draft-cancellation" value="${escHtml(state.draftFields.cancellationPolicy || '')}" placeholder="Ej. Cancelación gratis hasta 3 días antes" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              ${H.TABLE_ZONES[state.draftType] ? `
              <div class="lg-float-card rounded-2xl p-3 space-y-2.5">
                <div class="font-bold">Reserva por mesa</div>
                <div class="lg-muted">Si la habilitas, el explorador elige su mesa en tu plano por zonas. Si no, la reserva es general y asignas mesa al llegar.</div>
                <button type="button" id="draft-table-toggle" aria-pressed="${!!state.draftSpot.tableBookingEnabled}"
                  class="w-full py-2.5 rounded-full font-bold ${state.draftSpot.tableBookingEnabled ? 'lg-pill-active' : 'lg-fab'}">
                  ${state.draftSpot.tableBookingEnabled ? 'Reserva por mesa habilitada' : 'Habilitar reserva por mesa'}</button>
                ${state.draftSpot.tableBookingEnabled ? `
                <div class="grid grid-cols-3 gap-2">
                  ${H.TABLE_ZONES[state.draftType].map(z => `<label class="block space-y-1"><span class="font-semibold">Mesas ${z}</span>
                    <input data-draft-table-zone="${z}" type="number" min="0" max="60" inputmode="numeric"
                      value="${state.draftSpot.tableCounts[z] || ''}" placeholder="0"
                      class="w-full lg-fab rounded-2xl px-3 py-2.5 outline-none font-semibold" /></label>`).join('')}
                </div>
                <label class="block space-y-1"><span class="font-semibold">Personas por mesa</span>
                  <input id="draft-table-cap" type="number" min="1" max="20" inputmode="numeric"
                    value="${state.draftSpot.tableCapacity || 4}"
                    class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" /></label>` : ''}
              </div>` : ''}
              ${state.draftType === 'Camastros' ? `
              <div class="lg-float-card rounded-2xl p-3 space-y-2.5">
                <div class="font-bold">Unidades en el mapa de playa</div>
                <div class="lg-muted">Declara cuántas unidades tienes de cada tipo; el explorador las elige por su ubicación en el mapa.</div>
                <div class="grid grid-cols-3 gap-2">
                  ${H.CAMASTRO_TYPES.map(t => `<label class="block space-y-1"><span class="font-semibold">${t}</span>
                    <input data-draft-unit-type="${t}" type="number" min="0" max="60" inputmode="numeric"
                      value="${state.draftSpot.unitCounts[t] || ''}" placeholder="0"
                      class="w-full lg-fab rounded-2xl px-3 py-2.5 outline-none font-semibold" /></label>`).join('')}
                </div>
              </div>` : ''}
              ${state.draftMedia.length ? `<div class="grid grid-cols-3 gap-2">
                ${state.draftMedia.map((m, i) => `<div class="relative">
                  ${m.kind === 'video' ? `<video src="${escHtml(mediaSrc(m))}" muted playsinline class="w-full h-20 object-cover rounded-2xl"></video>` : `<img src="${escHtml(mediaSrc(m))}" alt="" class="w-full h-20 object-cover rounded-2xl" />`}
                  ${i === 0 ? '<span class="absolute top-1 left-1 lg-pill-active px-2 py-0.5 rounded-full font-bold text-[10px]">PORTADA</span>' : ''}
                  <button data-remove-draft-media="${i}" class="remove-draft-media-btn w-full mt-1 py-1 rounded-full lg-fab font-bold text-[11px]">Quitar</button>
                </div>`).join('')}
              </div>` : ''}
              <label class="block w-full py-3 rounded-full lg-fab font-bold text-center cursor-pointer">
                Imágenes o videos (máx. 6)
                <input id="draft-media-input" type="file" accept="image/*,video/*" multiple class="hidden" />
              </label>
              <div class="grid grid-cols-2 gap-2">
                <button id="cancel-edit-service" class="py-3 rounded-full lg-fab font-bold">Cancelar</button>
                <button id="save-service" class="py-3 rounded-full lg-pill-active font-bold">${state.editingServiceId ? 'Guardar cambios' : 'Guardar servicio'}</button>
              </div>
              <div class="lg-muted">Puedes guardar el avance aunque falte precio o un punto de abordaje; se publica completo cuando no falte nada.</div>
            </div>` : '';
          const accountStatus = H.collaboratorAccountStatus(myAccount);
          const vesselFormsHtml = myAccount.services.filter(svc => svc.categoryId === 'mar-tours').map(svc => `
            <div class="lg-float-card rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">${escHtml(svc.vesselName || svc.name)} · actividades y asientos</div>
              <div class="lg-muted">La misma embarcación puede ofrecer fondo de cristal, pesca deportiva y más actividades, y vender asientos para eventos como Año Nuevo.</div>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">Actividad</span>
                  <input data-act-name="${svc.id}" placeholder="Ej. Pesca deportiva" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">Precio MXN</span>
                  <input data-act-price="${svc.id}" inputmode="decimal" placeholder="Ej. 4500" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              </div>
              <button type="button" data-add-activity="${svc.id}" class="w-full py-2.5 rounded-full lg-fab font-bold">Agregar actividad a esta embarcación</button>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">Evento de asientos</span>
                  <input data-seat-title="${svc.id}" placeholder="Ej. Año Nuevo · pirotecnia" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">Fecha</span>
                  <input data-seat-date="${svc.id}" placeholder="2026-12-31" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">Cupo de asientos</span>
                  <input data-seat-total="${svc.id}" inputmode="numeric" placeholder="Ej. 40" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">Precio por asiento</span>
                  <input data-seat-price="${svc.id}" inputmode="decimal" placeholder="Ej. 800" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              </div>
              <button type="button" data-add-seat-offer="${svc.id}" class="w-full py-2.5 rounded-full lg-fab font-bold">Publicar asientos de este evento</button>
            </div>`).join('');
          const serviciosView = `
            ${moduleHead('Servicios publicados', 'Todo lo que ofreces con tu única cuenta')}
            <div class="lg-float-card rounded-2xl p-3.5 space-y-1">
              <div class="font-bold">Cuenta de colaborador</div>
              <div class="lg-muted">${escHtml(myAccount.name || 'Sin nombre')} · ${escHtml(myAccount.whatsapp || myAccount.email || 'sin método de contacto')}${accountStatus.complete ? ' · cuenta completa' : ' · falta ' + accountStatus.missing.join(' y ')}</div>
              <div class="lg-muted">Tu cuenta es solo tu nombre y contacto. Cada servicio se agrega aparte con el módulo de su categoría.</div>
            </div>
            ${state.dashNotice ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.dashNotice)}</div>` : ''}
            <div class="grid grid-cols-2 gap-2">
              <button id="add-vessel-btn" class="py-3 rounded-full lg-pill-active font-bold inline-flex items-center justify-center gap-2">${ic('anchor', 'w-4 h-4')}Agregar embarcación</button>
              <button id="add-service-btn" class="py-3 rounded-full lg-fab font-bold inline-flex items-center justify-center gap-2">${ic('plus', 'w-4 h-4')}Agregar servicio</button>
            </div>
            ${serviceFormHtml}
            ${ownerCards.length
              ? `<div class="space-y-3">${ownerCards.map(c => svcCardHtml(c, 'owner')).join('')}</div>`
              : '<div class="lg-float-card rounded-2xl p-4 text-center font-semibold">Aún no publicas servicios. Agrega el primero con su precio a reportar, fotos y horarios.</div>'}
            ${vesselFormsHtml}
            ${photosHtml}`;
          const reservasView = `
            ${moduleHead('Reservas y calendario', 'Pases emitidos para tus servicios, en tiempo real')}
            ${analytics.pendingCount ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="alert">Tienes ${analytics.pendingCount} reserva(s) pendiente(s) de aceptación. Acéptalas o recházalas aquí; el explorador verá el cambio en su HYPE WALLET.</div>` : ''}
            ${state.dashNotice ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.dashNotice)}</div>` : ''}
            <div class="grid grid-cols-2 gap-2 text-center">
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-lg">${analytics.todayCount}</div><div class="lg-muted">Reservas hoy</div></div>
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-lg">${analytics.passes.length}</div><div class="lg-muted">Pases emitidos</div></div>
            </div>
            ${analytics.byDay.length ? analytics.byDay.map(group => `
              <div class="space-y-2">
                <div class="font-bold px-1">${escHtml(group.label)}</div>
                ${group.passes.map(pass => `
                  <div class="lg-float-card rounded-2xl p-3.5 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-bold">${escHtml(pass.name)}</span>
                      <span class="lg-pill px-2.5 py-1 rounded-full font-bold shrink-0">${escHtml(F.passStatusLabel(pass))}</span>
                    </div>
                    <div class="lg-muted">${escHtml(pass.type)} · ${escHtml(pass.schedule || '')}</div>
                    ${pass.bookingSummary ? `<div class="lg-muted font-semibold">${escHtml(pass.bookingSummary)}</div>` : ''}
        ${pass.boardingPointLabel ? `<div class="hx-pass-boarding">${ic('anchor', 'w-4 h-4')}<span><strong>Punto de abordaje:</strong> ${escHtml(pass.boardingPointLabel)}${pass.boardingPointZone ? ' · ' + escHtml(pass.boardingPointZone) : ''}</span></div>` : ''}
                    <div class="lg-muted">Folio <strong>${escHtml(pass.folio)}</strong> · ${escHtml(pass.explorerName || 'Explorador')} · Pago: ${pass.paymentMethod === 'efectivo' ? 'Efectivo' : 'Tarjeta'} · ${moneyMXN(pass.reportPrice != null ? pass.reportPrice : pass.price)}</div>
                    ${pass.decisionStatus === 'pendiente' ? `<div class="grid grid-cols-2 gap-2 pt-1">
                      <button type="button" data-reservation-decision="${escHtml(pass.folio)}:rechazada" class="py-2.5 rounded-full lg-pill font-bold">Rechazar</button>
                      <button type="button" data-reservation-decision="${escHtml(pass.folio)}:aceptada" class="py-2.5 rounded-full font-bold" style="background:#12805c;color:#FFFFFF">Aceptar reserva</button>
                    </div>` : ''}
                  </div>`).join('')}
              </div>`).join('')
              : `<div class="hx-empty-action"><strong>Sin reservas todavía</strong><span>Cuando un explorador reserve uno de tus servicios activos, su pase aparecerá aquí al momento.</span><button type="button" data-progress-module="servicios" class="py-2.5 px-4 rounded-full lg-pill-active font-bold">Revisar mis servicios</button></div>`}`;
          const ingresosView = `
            ${moduleHead('Ingresos y analítica', 'Desde tus pases reales, sin cifras inventadas')}
            ${incomeCutHtml(analytics, myAccount)}
            <div class="grid grid-cols-2 gap-2 text-center">
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-base">${moneyMXN(analytics.totalReport)}</div><div class="lg-muted">Reservado (tu precio)</div></div>
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-base">${moneyMXN(analytics.net)}</div><div class="lg-muted">Neto para ti</div></div>
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-base">${moneyMXN(analytics.totalCommission)}</div><div class="lg-muted">Comisión Hype</div></div>
              <div class="lg-float-card rounded-2xl p-3"><div class="font-bold text-base">${moneyMXN(analytics.totalFinal)}</div><div class="lg-muted">Total al explorador</div></div>
            </div>
            <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
              <div class="font-bold">Desglose por método de pago</div>
              <div class="flex justify-between gap-2"><span class="inline-flex items-center gap-1.5">${ic('wallet', 'w-4 h-4')}Efectivo</span><strong>${analytics.byMethod.efectivo.count} · ${moneyMXN(analytics.byMethod.efectivo.report)}</strong></div>
              <div class="flex justify-between gap-2"><span class="inline-flex items-center gap-1.5">${ic('card', 'w-4 h-4')}Tarjeta</span><strong>${analytics.byMethod.tarjeta.count} · ${moneyMXN(analytics.byMethod.tarjeta.report)}</strong></div>
            </div>
            <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
              <div class="font-bold">Lo que más se reserva</div>
              ${analytics.byService.length
                ? analytics.byService.map(svc => `<div class="flex justify-between gap-2"><span>${escHtml(svc.name)} <span class="lg-muted">· ${escHtml(svc.type)}</span></span><strong>${svc.count} · ${moneyMXN(svc.report)}</strong></div>`).join('')
                : '<div class="lg-muted">Aún no hay reservas que analizar.</div>'}
            </div>`;
          const staffMembershipsOwner = state.staffOwnerMemberships || [];
          const staffInvitesOwner = (state.staffInvites || []).filter(inv =>
            inv.status !== 'accepted' || !staffMembershipsOwner.some(m => m.id === inv.id));
          const legacyStaffRecords = (myAccount.staff || [])
            .map(st => S.legacyStaffRecord(st, { id: myAccount.id, name: myAccount.name, businessName: staffBusinessName(myAccount) }))
            .filter(record => !staffMembershipsOwner.some(m =>
              (record.legacyStaffId && m.legacyStaffId === record.legacyStaffId)
              || (record.email && m.staffEmail === record.email && m.role === record.role)));
          const staffRecordMeta = (record) => {
            const contact = record.privateData
              ? (record.privateData.email || record.privateData.whatsapp || '')
              : (record.staffEmail || record.email || record.whatsapp || record.invitedEmailMasked || '');
            const name = record.staffName || (record.privateData && record.privateData.name) || record.name || 'Staff por identificar';
            return { contact, name };
          };
          const staffActionButtons = (kind, record, status) => {
            const confirmKey = kind + ':' + record.id + ':revoke';
            if (state.staffConfirmAction === confirmKey) {
              return `<div class="grid grid-cols-2 gap-2">
                <button type="button" data-staff-confirm-revoke="${kind}:${escHtml(record.id)}" class="hx-staff-action py-2.5 rounded-full font-bold" style="background:#d70015;color:#FFFFFF">Sí, revocar</button>
                <button type="button" data-staff-cancel-action class="hx-staff-action py-2.5 rounded-full lg-fab font-bold">Cancelar</button>
              </div>`;
            }
            const buttons = [];
            if (status === 'active' || status === 'pending') {
              buttons.push(`<button type="button" data-staff-pause="${kind}:${escHtml(record.id)}" class="hx-staff-action py-2.5 rounded-full lg-fab font-bold">Pausar</button>`);
            }
            if (status === 'paused') {
              buttons.push(`<button type="button" data-staff-reactivate="${kind}:${escHtml(record.id)}" class="hx-staff-action py-2.5 rounded-full lg-pill-active font-bold">Reactivar</button>`);
            }
            if (status !== 'revoked') {
              buttons.push(`<button type="button" data-staff-revoke="${kind}:${escHtml(record.id)}" class="hx-staff-action py-2.5 rounded-full lg-fab font-bold">Revocar</button>`);
            }
            if (kind === 'legacy' && status === 'revoked') {
              buttons.push(`<button type="button" data-remove-staff="${escHtml(record.legacyStaffId || record.id)}" class="remove-staff-btn hx-staff-action py-2.5 rounded-full lg-fab font-bold">Quitar</button>`);
            }
            return buttons.length ? `<div class="grid grid-cols-2 gap-2">${buttons.join('')}</div>` : '';
          };
          const inviteCardHtml = (invite) => {
            const status = S.inviteStatusAt(invite);
            const meta = staffRecordMeta(invite);
            const share = staffInviteShareData(invite);
            const canShare = status === 'pending' && share.link;
            return `<article class="lg-fab rounded-3xl p-3.5 space-y-3 hx-staff-record">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <div class="font-bold truncate">${escHtml(meta.name)}</div>
                  <div class="lg-muted break-words">${escHtml(meta.contact || 'Sin correo/WhatsApp')} · ${escHtml(S.roleLabel(invite.role))}</div>
                  <div class="lg-muted">Alcance: ${escHtml(S.scopeLabel(invite))}</div>
                  ${invite.role === 'conductor-flotilla' ? `<div class="lg-muted">${escHtml(invite.serviceType || 'HYPE GO')} · ${escHtml(invite.vehicle || invite.unitId || 'Unidad por asignar')}${invite.plates ? ' · ' + escHtml(invite.plates) : ''}</div>` : ''}
                  <div class="lg-muted">${status === 'accepted'
                    ? 'Aceptado ' + escHtml(staffDateLabel(invite.acceptedAt))
                    : 'Vence ' + escHtml(staffDateLabel(invite.expiresAt))}${invite.lastAccessAt ? ' · Último acceso ' + escHtml(staffDateLabel(invite.lastAccessAt)) : ''}</div>
                </div>
                ${staffStatusChip(status)}
              </div>
              ${canShare ? `
                <div class="grid grid-cols-[auto_1fr] gap-3 items-center">
                  <div class="pass-qr-box hx-staff-qr-box"><div class="pass-qr-code" data-qr-payload="${escHtml(share.link)}" data-qr-label="${escHtml(share.code)}"></div></div>
                  <div class="min-w-0 space-y-1.5">
                    <div class="lg-muted">Código corto</div>
                    <div class="font-bold tracking-[0.14em] text-sm">${escHtml(share.code)}</div>
                    <div class="lg-muted break-all">${escHtml(share.link)}</div>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" data-staff-share="${escHtml(invite.id)}" class="hx-staff-action py-2.5 rounded-full lg-pill-active font-bold inline-flex items-center justify-center gap-1.5">${ic('share', 'w-4 h-4')}Compartir</button>
                  <button type="button" data-staff-copy="${escHtml(invite.id)}" class="hx-staff-action py-2.5 rounded-full lg-fab font-bold">Copiar enlace</button>
                  <a href="${escHtml(S.whatsappLink(share.contact.whatsapp, share.text))}" target="_blank" rel="noopener" class="hx-staff-action py-2.5 rounded-full lg-fab font-bold inline-flex items-center justify-center">WhatsApp</a>
                  <button type="button" data-staff-regenerate="${escHtml(invite.id)}" class="hx-staff-action py-2.5 rounded-full lg-fab font-bold">Regenerar</button>
                </div>`
              : status === 'pending' ? `
                <div class="lg-muted">El enlace se creó en otro dispositivo y no se guarda en la nube. Regenera para compartir uno nuevo desde aquí.</div>
                <button type="button" data-staff-regenerate="${escHtml(invite.id)}" class="hx-staff-action w-full py-2.5 rounded-full lg-pill-active font-bold">Regenerar enlace y código</button>`
              : status === 'paused' || status === 'expired' ? `
                <button type="button" data-staff-regenerate="${escHtml(invite.id)}" class="hx-staff-action w-full py-2.5 rounded-full lg-fab font-bold">Regenerar enlace y código</button>` : ''}
              ${status !== 'accepted' ? staffActionButtons('invite', invite, status) : ''}
            </article>`;
          };
          const membershipCardHtml = (membership) => {
            const meta = staffRecordMeta(membership);
            return `<article class="lg-fab rounded-3xl p-3.5 space-y-3 hx-staff-record">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <div class="font-bold truncate">${escHtml(meta.name)}</div>
                  <div class="lg-muted break-words">${escHtml(meta.contact)} · ${escHtml(S.roleLabel(membership.role))}</div>
                  <div class="lg-muted">Alcance: ${escHtml(S.scopeLabel(membership))}</div>
                  ${membership.role === 'conductor-flotilla' ? `<div class="lg-muted">${escHtml(membership.serviceType || 'HYPE GO')} · ${escHtml(membership.vehicle || membership.unitId || 'Unidad por asignar')}${membership.plates ? ' · ' + escHtml(membership.plates) : ''}</div>` : ''}
                  <div class="lg-muted">Aceptado ${escHtml(staffDateLabel(membership.acceptedAt))}${membership.lastAccessAt ? ' · Último acceso ' + escHtml(staffDateLabel(membership.lastAccessAt)) : ''}</div>
                </div>
                ${staffStatusChip(membership.status)}
              </div>
              ${staffActionButtons('membership', membership, membership.status)}
            </article>`;
          };
          const legacyCardHtml = (record) => {
            const meta = staffRecordMeta(record);
            return `<article class="lg-fab rounded-3xl p-3.5 space-y-3 hx-staff-record">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <div class="font-bold truncate">${escHtml(meta.name)}</div>
                  <div class="lg-muted break-words">${escHtml(meta.contact)} · ${escHtml(S.roleLabel(record.role))} · registro anterior</div>
                  <div class="lg-muted">Alcance: ${escHtml(S.scopeLabel(record))}${record.lastAccessAt ? ' · Último acceso ' + escHtml(staffDateLabel(record.lastAccessAt)) : ''}</div>
                </div>
                ${staffStatusChip(record.status)}
              </div>
              <div class="lg-muted">Puede entrar con el correo registrado o aceptar una invitación compartible para vincular su cuenta.</div>
              ${record.status !== 'revoked' ? `<button type="button" data-staff-invite-legacy="${escHtml(record.legacyStaffId || record.id)}" class="hx-staff-action w-full py-2.5 rounded-full lg-pill-active font-bold">Crear enlace de invitación</button>` : ''}
              ${staffActionButtons('legacy', record, record.status)}
            </article>`;
          };
          const scopeOptions = staffScopeOptions(myAccount);
          const staffView = `
            ${moduleHead('Staff y escaneo', 'Invita por enlace, código o QR; cada persona entra con su propia cuenta')}
            ${state.staffNotice ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.staffNotice)}</div>` : ''}
            ${staffScanCardHtml('owner')}
            <div class="lg-float-card rounded-3xl p-4 space-y-3 hx-staff-panel">
              <div class="flex items-center justify-between gap-2">
                <div class="font-bold text-sm inline-flex items-center gap-2">${ic('users', 'w-5 h-5')}Tu staff y flotilla</div>
                <button type="button" id="staff-refresh" class="hx-staff-action px-3.5 py-2 rounded-full lg-fab font-bold">${state.staffAccessLoading ? 'Cargando…' : 'Actualizar'}</button>
              </div>
              <div class="lg-muted">Escaneo solo verifica pases de su alcance. Conductor de flotilla solo opera su unidad y ve sus viajes/ganancias. Ninguno ve ingresos, precios ni otro staff.</div>
              ${!state.cloudEnabled || !state.cloudUser ? '<div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">Para compartir invitaciones seguras entre dispositivos necesitas sesión en la nube. El staff anterior por correo se conserva.</div>' : ''}
              ${staffMembershipsOwner.length || staffInvitesOwner.length || legacyStaffRecords.length ? `
                <div class="space-y-2.5">
                  ${staffMembershipsOwner.map(membershipCardHtml).join('')}
                  ${staffInvitesOwner.map(inviteCardHtml).join('')}
                  ${legacyStaffRecords.map(legacyCardHtml).join('')}
                </div>`
                : '<div class="lg-fab rounded-2xl p-3 text-center font-semibold">Sin staff todavía. Crea la primera invitación compartible.</div>'}
              <div class="font-bold text-sm pt-1">Invitar staff</div>
              <div class="grid grid-cols-2 gap-2" role="group" aria-label="Tipo de trabajador">
                <button type="button" data-staff-role="staff-escaneo" aria-pressed="${state.staffRole === 'staff-escaneo'}" class="hx-staff-action py-2.5 rounded-full font-bold ${state.staffRole === 'staff-escaneo' ? 'lg-pill-active' : 'lg-fab'}">Escaneo</button>
                <button type="button" data-staff-role="conductor-flotilla" aria-pressed="${state.staffRole === 'conductor-flotilla'}" class="hx-staff-action py-2.5 rounded-full font-bold ${state.staffRole === 'conductor-flotilla' ? 'lg-pill-active' : 'lg-fab'}">Conductor de flotilla</button>
              </div>
              <label class="block space-y-1"><span class="font-semibold">Nombre (opcional)</span>
                <input id="staff-name" value="${escHtml(state.staffDraft.name)}" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Correo o WhatsApp (opcional)</span>
                <input id="staff-contact" value="${escHtml(state.staffDraft.contact)}" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" autocomplete="off" placeholder="correo@ejemplo.com o 7441234567" /></label>
              <div class="space-y-1.5">
                <div class="font-semibold">Alcance</div>
                <div class="flex flex-wrap gap-1.5" role="group" aria-label="Alcance del staff">
                  ${scopeOptions.map(option => `<button type="button" data-staff-scope="${escHtml(option.key)}" aria-pressed="${state.staffScopeKey === option.key}" class="hx-staff-action px-3.5 py-2.5 rounded-full font-bold ${state.staffScopeKey === option.key ? 'lg-pill-active' : 'lg-fab'}">${escHtml(option.label)}</button>`).join('')}
                </div>
                <div class="lg-muted">Si eliges un servicio o línea, solo podrá escanear pases de ese alcance.</div>
              </div>
              ${state.staffRole === 'conductor-flotilla' ? `
              <div class="flex flex-wrap gap-1.5" role="group" aria-label="Tipo HYPE TAXI">
                ${H.TAXI_TYPES.map(t => `<button type="button" data-staff-service-type="${t.id}" aria-pressed="${state.staffServiceType === t.id}" class="hx-staff-action px-3.5 py-2.5 rounded-full font-bold ${state.staffServiceType === t.id ? 'lg-pill-active' : 'lg-fab'}">${t.id}</button>`).join('')}
              </div>
              <label class="block space-y-1"><span class="font-semibold">Unidad asignada</span>
                <input id="staff-unit" value="${escHtml(state.staffDraft.unitId)}" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" autocomplete="off" placeholder="Ej. Unidad 1" /></label>
              <label class="block space-y-1"><span class="font-semibold">Vehículo</span>
                <input id="staff-vehicle" value="${escHtml(state.staffDraft.vehicle)}" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" autocomplete="off" placeholder="Marca y modelo" /></label>
              <label class="block space-y-1"><span class="font-semibold">Placas</span>
                <input id="staff-plates" value="${escHtml(state.staffDraft.plates)}" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" autocomplete="off" placeholder="Placas de la unidad" /></label>` : ''}
              <button type="button" id="add-staff-btn" ${state.staffBusy ? 'disabled' : ''} class="hx-staff-action w-full py-3 rounded-full lg-pill-active font-bold">${state.staffBusy ? 'Creando invitación…' : 'Crear invitación compartible'}</button>
              <div class="lg-muted">Vence en 7 días, es de un solo uso y puedes pausarla o revocarla. Si pones correo, solo esa cuenta podrá aceptarla.</div>
            </div>`;

          const driverLine = driverLineOf(myAccount);
          const driverCardHtml = hasDriverAccess(myAccount) ? `
            <div class="lg-float-card hx-driver-glass rounded-3xl p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div class="font-bold text-sm inline-flex items-center gap-2">
                  <span style="color:#000000;background:#FFFFFF;" class="w-8 h-8 rounded-full inline-flex items-center justify-center border border-black/20">${ic('taxi', 'w-5 h-5')}</span>
                  Modo conductor · ${escHtml(driverServiceTypeOf(myAccount))}
                </div>
                <span class="lg-pill px-2.5 py-1 rounded-full font-bold shrink-0" style="color:${state.driverOnline ? '#12805c' : 'inherit'}">${state.driverOnline ? 'En línea' : 'Fuera de línea'}</span>
              </div>
              <div class="lg-muted">${state.driverOnline
                ? ((driverLine && driverLine.status === 'ACTIVE') || state.fleetAssignment
                    ? 'Compartiendo tu ubicación en tiempo real: los exploradores te ven en el mapa.'
                    : 'Ubicación activa en tu dispositivo. Se mostrará en el mapa público cuando tu línea HYPE TAXI esté activa.')
                : 'Ponte en línea para compartir tu ubicación en tiempo real con los usuarios.'}</div>
              ${(() => {
                const uid = state.cloudUser && state.cloudUser.uid;
                const incomingNow = state.driverOnline ? (state.driverTrips || []).find(t => t.status === 'SOLICITADO' && !(t.rejectedBy || []).includes(uid) && F.requestSecondsLeft(t) > 0) : null;
                const activeNow = driverActiveTrip();
                const completedNow = (state.driverTrips || []).find(t => t.id === state.completedTripId && t.status === 'COMPLETADO')
                  || (state.driverTrips || []).filter(t => t.status === 'COMPLETADO').sort((a,b)=>(b.completedAt||0)-(a.completedAt||0))[0];
                const step = F.driverStep({ online: state.driverOnline, incomingTrip: incomingNow, activeTrip: activeNow, completedTrip: !activeNow && !incomingNow ? completedNow : null, cameraOpen: state.driverQrCameraOpen });
                const labels = ['Fuera de línea','Buscando','Solicitud','En camino','Esperando','Verificación QR','En viaje','Completado'];
                return `<div class="hx-driver-steps" aria-label="Paso ${step.step} de 8: ${escHtml(step.label)}">${labels.map((label,i)=>`<span class="${i+1===step.step?'is-active':i+1<step.step?'is-done':''}"><b>${i+1}</b>${label}</span>`).join('')}</div>`;
              })()}
              ${state.driverCoords && state.driverOnline ? `<div class="lg-muted">Ubicación compartida en vivo.</div>` : ''}
              ${state.driverError ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.driverError)}</div>` : ''}
              ${state.tripNotice ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="status">${escHtml(state.tripNotice)}</div>` : ''}
              ${(() => {
                const uid = state.cloudUser && state.cloudUser.uid;
                const incoming = state.driverOnline ? (state.driverTrips || []).filter(t =>
                  t.status === 'SOLICITADO' && !(t.rejectedBy || []).includes(uid) && F.requestSecondsLeft(t) > 0) : [];
                const completed = (state.driverTrips || []).find(t => t.id === state.completedTripId && t.status === 'COMPLETADO')
                  || (state.driverTrips || []).filter(t => t.status === 'COMPLETADO').sort((a,b)=>(b.completedAt||0)-(a.completedAt||0))[0];
                const active = driverActiveTrip();
                const dist = (t) => {
                  const eta = window.HypeServices.tripEta(state.driverCoords,
                    t.originLat != null ? { lat: t.originLat, lng: t.originLng } : null);
                  return eta.km == null ? '' : `<div class="lg-muted">A ${eta.text} del origen</div>`;
                };
                return `
                ${incoming.map(t => `
                  <div class="lg-fab rounded-2xl p-3.5 space-y-2" role="alert">
                    <div class="font-bold">Nueva solicitud · ${escHtml(t.serviceType)}</div>
                    <div><span class="font-bold">A</span> ${escHtml(t.originText)}<br><span class="font-bold">B</span> ${escHtml(t.destText)}</div>
                    <div class="lg-muted">${t.people} ${t.people === 1 ? 'persona' : 'personas'} · ${escHtml(t.explorerName || 'Explorador')}</div>
                    <div class="font-bold" role="timer">Tienes ${F.requestSecondsLeft(t)} s para aceptar</div>
                    ${fareBreakdownHtml(t.fare != null ? t.fare : driverFareFor(myAccount, t.serviceType), true)}
                    ${dist(t)}
                    <div class="grid grid-cols-2 gap-2">
                      <button data-trip-reject="${t.id}" class="trip-reject-btn py-2.5 rounded-full lg-pill font-bold">Rechazar</button>
                      <button data-trip-accept="${t.id}" class="trip-accept-btn py-2.5 rounded-full font-bold" style="background:#12805c;color:#FFFFFF">Aceptar viaje</button>
                    </div>
                  </div>`).join('')}
                ${active ? `
                  <div class="lg-fab rounded-2xl p-3.5 space-y-2">
                    <div class="font-bold">${escHtml(tripStatusLabel(active))} · ${escHtml(active.serviceType)}</div>
                    <div><span class="font-bold">A</span> ${escHtml(active.originText)}<br><span class="font-bold">B</span> ${escHtml(active.destText)}</div>
                    <div class="lg-muted">${active.people} ${active.people === 1 ? 'persona' : 'personas'} · ${escHtml(active.explorerName || 'Explorador')} · Compartiendo tu ubicación con el explorador.</div>
                    ${fareBreakdownHtml(active.fare, true)}
                    ${active.status === 'LLEGO' ? `<div class="font-bold" role="timer">Esperando al explorador · ${Math.floor(F.waitingSeconds(active)/60)}:${String(F.waitingSeconds(active)%60).padStart(2,'0')}</div>
                      ${state.driverQrMessage ? `<div id="driver-qr-message" class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.driverQrMessage)}</div>` : '<div id="driver-qr-message"></div>'}
                      ${active.qrVerifiedAt ? '<div class="font-bold">QR verificado. Ya puedes iniciar el viaje.</div>' : `<div class="grid grid-cols-2 gap-2">
                        <button type="button" data-driver-qr-open="${active.id}" class="py-2.5 rounded-full lg-pill-active font-bold">Escanear QR</button>
                        <button type="button" data-trip-no-show="${active.id}" class="py-2.5 rounded-full lg-pill font-bold">No se presentó</button>
                      </div>
                      <div class="flex gap-2">
                        <input id="driver-qr-manual" class="flex-1 min-w-0 lg-float-card rounded-full px-4 py-3 outline-none font-semibold" placeholder="O escribe el folio HX-XXXXXX" autocomplete="off" value="${escHtml(state.driverQrManual)}" />
                        <button type="button" data-driver-qr-manual="${active.id}" class="px-5 py-3 rounded-full lg-fab font-bold shrink-0">Verificar</button>
                      </div>`}` : ''}
                    <div class="grid grid-cols-2 gap-2">
                      <button data-trip-cancel="${active.id}" class="trip-cancel-btn py-2.5 rounded-full lg-pill font-bold">Cancelar</button>
                      ${active.status === 'EN_CAMINO' ? `<button data-trip-next="${active.id}" data-next="LLEGO" class="trip-next-btn py-2.5 rounded-full lg-pill-active font-bold">Ya llegué</button>`
                        : active.status === 'LLEGO' ? `<button data-trip-next="${active.id}" data-next="EN_VIAJE" ${active.qrVerifiedAt ? '' : 'disabled'} class="trip-next-btn py-2.5 rounded-full lg-pill-active font-bold disabled:opacity-40">Iniciar viaje</button>`
                        : `<button data-trip-next="${active.id}" data-next="COMPLETADO" class="trip-next-btn py-2.5 rounded-full lg-pill-active font-bold">Completar viaje</button>`}
                    </div>
                  </div>` : ''}
                ${!active && completed ? `<div class="lg-fab rounded-2xl p-3.5 space-y-2">
                    <div class="font-bold">Viaje completado · ${escHtml(completed.serviceType)}</div>
                    <div class="lg-muted">${escHtml(completed.originText)} → ${escHtml(completed.destText)}</div>
                    ${fareBreakdownHtml(completed.fare, false)}
                    ${completed.explorerRatingByDriver ? `<div class="font-bold">Calificaste al explorador: ${completed.explorerRatingByDriver} de 5</div>` : `<div class="lg-muted">Califica al explorador</div>
                    <div class="hx-rating-row">${[1,2,3,4,5].map(n=>`<button type="button" data-rate-driver-trip="${completed.id}:${n}" class="hx-rating-btn" aria-label="${n} de 5">${n}</button>`).join('')}</div>`}
                  </div>` : ''}`;
              })()}
              ${notificationHtml(true)}
              <button id="driver-toggle" aria-pressed="${state.driverOnline}" class="w-full py-3 rounded-full font-bold active:scale-[0.98] transition ${state.driverOnline ? 'lg-fab' : 'lg-pill-active'}">${state.driverOnline ? 'Salir de línea' : 'Ponerme en línea'}</button>
            </div>` : '';
          const mesasLine = myAccount.lines['mesas-clubes'];
          const menuView = mesasLine ? `
            ${moduleHead('Menú y platillos', 'Flujo separado del registro de tu restaurante')}
            <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
              <div class="font-bold">1 · Tu restaurante</div>
              <div class="lg-muted">${escHtml(mesasLine.answers.businessName || myAccount.name)} · ${mesasLine.status === 'ACTIVE' ? 'Validado, visible en el mapa' : mesasLine.status === 'PENDING_REVIEW' ? 'En revisión de One By Pro' : mesasLine.status === 'SUSPENDED' ? 'Pausado' : 'Registro en borrador'}</div>
              <div class="lg-muted">2 · Tus platillos se registran aquí, uno por uno. Se muestran en tu ficha cuando el restaurante esté validado.</div>
            </div>
            ${state.menuError ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.menuError)}</div>` : ''}
            ${state.menuNotice ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.menuNotice)}</div>` : ''}
            <div class="lg-float-card rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">${state.editingMenuId ? 'Editar platillo' : 'Agregar platillo'}</div>
              <label class="block space-y-1"><span class="font-semibold">Nombre</span>
                <input id="menu-name" value="${escHtml(state.menuDraft.name)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" placeholder="Ej. Ceviche de pescado" /></label>
              <label class="block space-y-1"><span class="font-semibold">Descripción</span>
                <input id="menu-desc" value="${escHtml(state.menuDraft.desc)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" placeholder="Ingredientes o presentación" /></label>
              <div class="grid grid-cols-2 gap-2">
                <label class="block space-y-1"><span class="font-semibold">Precio (MXN, con IVA)</span>
                  <input id="menu-price" type="number" min="1" inputmode="decimal" value="${escHtml(state.menuDraft.price)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" placeholder="180" /></label>
                <div class="space-y-1"><span class="font-semibold">Categoría del menú</span>
                  <div class="flex flex-wrap gap-1.5">
                    ${H.MENU_CATEGORIES.map(c => `<button data-menu-cat="${c}" aria-pressed="${state.menuDraft.category === c}" class="menu-cat-btn px-2.5 py-1.5 rounded-full font-bold ${state.menuDraft.category === c ? 'lg-pill-active' : 'lg-pill'}">${c}</button>`).join('')}
                  </div></div>
              </div>
              ${state.menuDraft.photo ? `<img src="${state.menuDraft.photo}" alt="" class="w-full h-28 object-cover rounded-2xl" />` : ''}
              <label class="block w-full py-3 rounded-full lg-fab font-bold text-center cursor-pointer">
                ${state.menuDraft.photo ? 'Cambiar foto del platillo' : 'Foto del platillo'}
                <input id="menu-photo-input" type="file" accept="image/*" class="hidden" />
              </label>
              <div class="grid grid-cols-2 gap-2">
                <button id="menu-cancel" class="py-3 rounded-full lg-fab font-bold">Cancelar</button>
                <button id="menu-save" class="py-3 rounded-full lg-pill-active font-bold">${state.editingMenuId ? 'Guardar cambios' : 'Agregar platillo'}</button>
              </div>
            </div>
            <div class="lg-float-card rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">Foto de tu menú impreso</div>
              <div class="lg-muted">Léelo automáticamente y revisa los platillos antes de guardarlos, o déjala solo como referencia. No se duplica tu menú.</div>
              ${mesasLine.evidence.menuPhoto ? `<div class="font-semibold">Foto guardada: ${escHtml(mesasLine.evidence.menuPhoto)}</div>` : ''}
              ${state.menuOcr.status === 'loading' ? `
                <div class="space-y-2" role="status" aria-live="polite">
                  <div id="menu-ocr-label" class="font-semibold">${escHtml(state.menuOcr.message)} ${state.menuOcr.progress}%</div>
                  <div class="h-2.5 rounded-full lg-fab overflow-hidden"><div id="menu-ocr-bar" class="h-full rounded-full" style="width:${state.menuOcr.progress}%; background:var(--foreground); transition:width .3s"></div></div>
                  <div class="lg-muted">La primera lectura descarga el lector y puede tardar un poco. No cierres esta pantalla.</div>
                </div>` : `
                <label class="block w-full py-3 rounded-full lg-pill-active font-bold text-center cursor-pointer">
                  Leer menú desde foto
                  <input id="menu-ocr-input" type="file" accept="image/*" class="hidden" />
                </label>
                <label class="block w-full py-3 rounded-full lg-fab font-bold text-center cursor-pointer">
                  Solo guardar foto como referencia
                  <input id="menu-photo-menu-input" type="file" accept="image/*" class="hidden" />
                </label>`}
              ${state.menuOcr.status === 'error' ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.menuOcr.message)}</div>` : ''}
              ${state.menuOcr.status === 'review' ? `
                <div class="space-y-2">
                  <div class="font-bold">Revisa lo leído (${state.menuOcr.items.length})</div>
                  <div class="lg-muted">Corrige nombre, precio o categoría. Los marcados por confirmar necesitan precio para guardarse. Nada se guarda hasta que confirmes.</div>
                  ${state.menuOcr.items.map((it, i) => `
                    <div class="lg-fab rounded-2xl p-3 space-y-2">
                      <div class="flex items-center gap-2">
                        <input data-ocr-name="${i}" value="${escHtml(it.name)}" class="ocr-name flex-1 min-w-0 lg-float-card rounded-xl px-3 py-2 outline-none font-semibold" autocomplete="off" aria-label="Nombre del platillo" />
                        <button data-ocr-remove="${i}" class="ocr-remove w-9 h-9 rounded-full lg-float-card font-bold shrink-0" aria-label="Quitar renglón">×</button>
                      </div>
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="font-semibold">$</span>
                        <input data-ocr-price="${i}" type="number" min="1" inputmode="decimal" value="${it.price || ''}" placeholder="Precio" class="ocr-price w-24 lg-float-card rounded-xl px-3 py-2 outline-none font-semibold" aria-label="Precio MXN" />
                        <button data-ocr-cat="${i}" class="ocr-cat px-3 py-2 rounded-full lg-float-card font-bold">${escHtml(it.category)}</button>
                        ${it.needsConfirm || !(it.price > 0) ? '<span class="font-bold" style="color:#d70015">Por confirmar</span>' : ''}
                      </div>
                    </div>`).join('')}
                  <button id="menu-ocr-add" class="w-full py-2.5 rounded-full lg-fab font-bold">Agregar renglón manual</button>
                  <div class="grid grid-cols-2 gap-2">
                    <button id="menu-ocr-cancel" class="py-3 rounded-full lg-fab font-bold">Cancelar</button>
                    <button id="menu-ocr-confirm" class="py-3 rounded-full lg-pill-active font-bold">Guardar platillos</button>
                  </div>
                </div>` : ''}
            </div>
            ${myAccount.menuItems.length ? H.MENU_CATEGORIES.filter(c => myAccount.menuItems.some(m => m.category === c)).map(c => `
              <div class="space-y-2">
                <div class="font-bold px-1">${c}</div>
                ${myAccount.menuItems.filter(m => m.category === c).map(m => `
                  <div class="lg-float-card rounded-2xl p-3.5 flex gap-3">
                    ${m.photo ? `<img src="${m.photo}" alt="" class="w-16 h-16 object-cover rounded-2xl shrink-0" />` : `<span class="w-16 h-16 rounded-2xl lg-icon-orb flex items-center justify-center shrink-0">${ic('utensils', 'w-6 h-6')}</span>`}
                    <div class="flex-1 min-w-0 space-y-1">
                      <div class="flex items-start justify-between gap-2"><span class="font-bold">${escHtml(m.name)}</span><strong class="shrink-0">${moneyMXN(m.price)}</strong></div>
                      ${m.desc ? `<div class="lg-muted">${escHtml(m.desc)}</div>` : ''}
                      <div class="flex gap-1.5 flex-wrap pt-0.5">
                        <button data-edit-menu="${m.id}" class="edit-menu-btn px-3 py-1.5 rounded-full lg-fab font-bold">Editar</button>
                        <button data-toggle-menu="${m.id}" class="toggle-menu-btn px-3 py-1.5 rounded-full lg-fab font-bold">${m.available === false ? 'Mostrar' : 'Ocultar'}</button>
                        <button data-delete-menu="${m.id}" class="delete-menu-btn px-3 py-1.5 rounded-full lg-fab font-bold">Eliminar</button>
                      </div>
                    </div>
                  </div>`).join('')}
              </div>`).join('')
              : '<div class="lg-float-card rounded-2xl p-4 text-center font-semibold">Aún no registras platillos. Agrega el primero con su precio con IVA.</div>'}` : '';
          const driverTripsMine = (state.driverTrips || []).filter(t => !state.cloudUser || t.driverUid === state.cloudUser.uid || t.status === 'SOLICITADO');
          const driverEarnings = F.driverEarnings(driverTripsMine);
          const driverRating = F.ratingSummary(driverTripsMine, 'driverRatingByExplorer');
          const driverProfile = myAccount.driverProfile || {};
          const fleet = state.fleetAssignment || {};
          const driverSectionHtml = state.driverSection === 'viajes' ? `
            <div class="lg-float-card hx-driver-glass rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">Mis viajes</div>
              ${driverTripsMine.length ? driverTripsMine.map(t => `<div class="lg-fab rounded-2xl p-3 space-y-1">
                  <div class="flex justify-between gap-2"><strong>${escHtml(t.serviceType)}</strong><span>${escHtml(F.tripStatusLabel(t.status))}</span></div>
                  <div class="lg-muted">${escHtml(t.originText)} → ${escHtml(t.destText)}</div>
                  <div class="lg-muted">${t.fare != null ? 'Recibes ' + moneyMXN(t.fare) + ' · Final ' + moneyMXN(t.finalPrice) : 'Precio por confirmar'}</div>
                </div>`).join('')
                : `<div class="hx-empty-action"><strong>Sin viajes todavía</strong><span>Ponte en línea para recibir solicitudes.</span><button type="button" data-driver-go="conductor" class="py-2.5 px-4 rounded-full lg-pill-active font-bold">Ir a Conductor</button></div>`}
            </div>`
            : state.driverSection === 'ganancias' ? `
            <div class="lg-float-card hx-driver-glass rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">Mis ganancias</div>
              <div class="grid grid-cols-2 gap-2 text-center">
                <div class="lg-fab rounded-2xl p-3"><div class="font-bold">${moneyMXN(driverEarnings.driverAmount)}</div><div class="lg-muted">Recibes tú</div></div>
                <div class="lg-fab rounded-2xl p-3"><div class="font-bold">${driverEarnings.completed}</div><div class="lg-muted">Viajes completados</div></div>
                <div class="lg-fab rounded-2xl p-3"><div class="font-bold">${moneyMXN(driverEarnings.commissionAmount)}</div><div class="lg-muted">Comisión Hype 5%</div></div>
                <div class="lg-fab rounded-2xl p-3"><div class="font-bold">${moneyMXN(driverEarnings.finalPrice)}</div><div class="lg-muted">Total exploradores</div></div>
              </div>
              ${driverEarnings.unconfirmed ? `<div class="lg-muted">${driverEarnings.unconfirmed} viaje(s) completado(s) con precio por confirmar no se suman como ingreso.</div>` : ''}
              <div class="lg-muted">La comisión se suma encima de tu tarifa; tú recibes íntegra tu tarifa.</div>
            </div>`
            : state.driverSection === 'mis-datos' ? `
            <div class="lg-float-card hx-driver-glass rounded-3xl p-4 space-y-3">
              <div class="font-bold text-sm">Mis datos de conductor</div>
              ${state.dashNotice ? `<div class="lg-fab rounded-2xl p-3 font-semibold" role="status">${escHtml(state.dashNotice)}</div>` : ''}
              <div class="lg-fab rounded-2xl p-3"><strong>Calificación</strong><div class="lg-muted">${escHtml(driverRating.label)}</div></div>
              <div class="lg-fab rounded-2xl p-3"><strong>Viajes y ganancias propias</strong><div class="lg-muted">${driverEarnings.completed} completado(s) · Recibes ${moneyMXN(driverEarnings.driverAmount)}</div></div>
              ${fleet.role === 'conductor-flotilla' ? `<div class="lg-fab rounded-2xl p-3"><strong>Unidad asignada por tu flotilla</strong><div class="lg-muted">${escHtml(fleet.serviceType || 'HYPE GO')} · ${escHtml(fleet.vehicle || fleet.unitId || 'Unidad por asignar')}${fleet.plates ? ' · ' + escHtml(fleet.plates) : ''}</div></div>` : ''}
              <label class="block space-y-1"><span class="font-semibold">Unidad</span><input id="driver-unit" value="${escHtml(driverProfile.unitId || fleet.unitId || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Vehículo</span><input id="driver-vehicle" value="${escHtml(driverProfile.vehicle || fleet.vehicle || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" placeholder="Marca y modelo" /></label>
              <label class="block space-y-1"><span class="font-semibold">Placas</span><input id="driver-plates" value="${escHtml(driverProfile.plates || fleet.plates || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Zona de operación</span><input id="driver-zone" value="${escHtml(driverProfile.zone || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              <label class="block space-y-1"><span class="font-semibold">Método de pago / cobro</span><input id="driver-payout" value="${escHtml(driverProfile.payoutMethod || '')}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" placeholder="Ej. Efectivo / transferencia por definir" /></label>
              <div class="space-y-2">
                <div class="font-bold">Documentos</div>
                ${[['license','Licencia'],['permit','Permiso'],['insurance','Seguro']].map(([field,label]) => `
                  <div class="lg-fab rounded-2xl p-3 space-y-2">
                    <div class="flex justify-between gap-2"><strong>${label}</strong><span class="lg-muted">${driverProfile[field + 'Name'] ? escHtml(driverProfile[field + 'Name']) : 'Sin cargar'}</span></div>
                    ${driverProfile[field + 'Url'] ? `<a href="${escHtml(driverProfile[field + 'Url'])}" target="_blank" rel="noopener" class="font-bold underline">Ver documento</a>` : ''}
                    <label class="block w-full py-2.5 rounded-full lg-pill-active font-bold text-center cursor-pointer">Cargar ${label.toLowerCase()}<input data-driver-doc="${field}" type="file" accept="image/*,.pdf" class="hidden" /></label>
                  </div>`).join('')}
              </div>
              <button id="driver-profile-save" class="w-full py-3 rounded-full lg-pill-active font-bold">Guardar Mis datos</button>
              ${notificationHtml(true)}
              ${isFleetWorkerOnly(myAccount) ? '' : '<button type="button" data-go-dashboard class="w-full py-3 rounded-full lg-fab font-bold">Volver a mi panel de colaborador</button>'}
            </div>`
            : (driverCardHtml || `<div class="hx-empty-action"><strong>Modo conductor no activo</strong><span>Agrega la categoría HYPE TAXI en la entrevista o pide a tu flotilla que te asigne una unidad.</span><button type="button" data-go-interview class="py-2.5 px-4 rounded-full lg-pill-active font-bold">Ir a entrevista</button></div>`);
          const conductorView = `
            ${moduleHead('Conductor', 'Tu ubicación solo se publica con línea activa y En línea')}
            ${driverSectionHtml}
            ${state.driverQrCameraOpen ? `<div class="hx-qr-camera" role="dialog" aria-label="Verificación QR">
              <video id="driver-qr-video" playsinline muted></video>
              <div class="hx-qr-frame" aria-hidden="true"><i></i></div>
              <div class="hx-qr-camera-actions">
                <div id="driver-qr-message" class="lg-float-island rounded-2xl p-3 font-semibold">${escHtml(state.driverQrMessage || 'Apunta al QR del explorador para verificar que es tu viaje.')}</div>
                <button type="button" id="driver-qr-minimize" class="py-3 px-5 rounded-full lg-pill-active font-bold">Minimizar cámara</button>
              </div>
            </div>` : ''}`;
          const homeView = `
            <div class="grid grid-cols-4 gap-2 text-center">
              <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">${analytics.todayCount}</div><div class="lg-muted">Reservas hoy</div></div>
              <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">${moneyMXN(analytics.totalReport)}</div><div class="lg-muted">Ingresos MXN</div></div>
              <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">${activeServices}</div><div class="lg-muted">Servicios activos</div></div>
              <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">${analytics.passes.length}</div><div class="lg-muted">Pases emitidos</div></div>
            </div>
            ${state.dashNotice ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="status">${escHtml(state.dashNotice)}</div>` : ''}
            ${progressHtml(myAccount)}
            ${analytics.pendingCount ? `<div class="lg-float-card rounded-2xl p-3 space-y-2" role="alert"><strong>${analytics.pendingCount} reserva(s) pendiente(s)</strong><button type="button" data-progress-module="reservas" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Aceptar o rechazar ahora</button></div>` : ''}
            ${driverCardHtml}
            ${!hasAnything ? '<div class="lg-float-card rounded-2xl p-4 text-center font-semibold">Aún no agregas categorías. Empieza la entrevista con Aura o publica tu primer servicio.</div>' : ''}
            ${lines.length ? `<div class="lg-float-card rounded-2xl p-3.5 space-y-2">
              <div class="font-bold">Tus líneas de servicio</div>
              ${lines.map(line => `<div class="flex items-center justify-between gap-2"><span>${catTitle(line.categoryId)}</span>${statusChip(line.status === 'ACTIVE' ? 'Activo' : line.status === 'PENDING_REVIEW' ? 'En revisión' : line.status === 'SUSPENDED' ? 'Pausado' : 'Borrador')}</div>`).join('')}
            </div>` : ''}
            <div>
              <div class="font-bold px-1 pb-1.5">Módulos de tu cuenta</div>
              <div class="grid grid-cols-2 gap-2">
                ${moduleBtn('servicios', 'grid', 'Servicios publicados', ownerCards.length + (ownerCards.length === 1 ? ' servicio' : ' servicios') + ' · agregar y editar')}
                ${moduleBtn('reservas', 'calendar', 'Reservas y calendario', analytics.todayCount + ' hoy · ' + analytics.passes.length + ' pases')}
                ${moduleBtn('ingresos', 'card', 'Ingresos y analítica', moneyMXN(analytics.totalReport) + ' reservado')}
                ${moduleBtn('staff', 'scan', 'Staff y escaneo', myAccount.staff.length + ' staff · escanear QR')}
                ${mesasLine ? moduleBtn('menu', 'utensils', 'Menú y platillos', myAccount.menuItems.length + (myAccount.menuItems.length === 1 ? ' platillo' : ' platillos') + ' · flujo separado') : ''}
              </div>
            </div>
            <button id="dash-go-interview" class="w-full py-3 rounded-full lg-pill-active font-bold">Entrevista / agregar categorías</button>
`;
          box.innerHTML = `
            ${header('Panel de colaborador', escHtml(myAccount.name || 'Tu cuenta') + ' · una sola cuenta, todos tus servicios')}
            <div data-scroll-keep="dashboard-${state.dashModule || 'home'}" class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-52 space-y-3.5 text-xs hx-staff-scroll">
              ${state.dashModule === 'servicios' ? serviciosView
                : state.dashModule === 'reservas' ? reservasView
                : state.dashModule === 'ingresos' ? ingresosView
                : state.dashModule === 'staff' ? staffView
                : state.dashModule === 'menu' ? menuView
                : state.dashModule === 'conductor' ? conductorView
                : homeView}
            </div>`;
          box.querySelectorAll('.dash-module-btn').forEach(b => b.addEventListener('click', () => {
            clearCheckoutIntent();
            state.dashModule = b.dataset.dashModule; state.dashNotice = ''; renderAfterPhone();
          }));
          box.querySelectorAll('.dash-back-btn').forEach(b => b.addEventListener('click', () => {
            state.dashModule = ''; state.showServiceForm = false; renderAfterPhone();
          }));
          document.getElementById('add-service-btn')?.addEventListener('click', () => {
            state.showServiceForm = true; renderAfterPhone();
          });
          document.getElementById('add-vessel-btn')?.addEventListener('click', () => {
            state.draftCategory = 'mar-tours';
            const cat = H.SERVICE_CATEGORIES.find(c => c.id === 'mar-tours');
            state.draftType = cat ? cat.items[0] : state.draftType;
            state.draftBoardingPoints = H.migrateBoardingPoints([]);
            state.draftBoardingActive = 'boarding-1';
            state.editingServiceId = '';
            state.showServiceForm = true;
            state.dashModule = 'servicios';
            renderAfterPhone();
          });
          box.querySelectorAll('[data-add-activity]').forEach(b => b.addEventListener('click', () => {
            const id = b.dataset.addActivity;
            const res = H.addServiceActivity(myAccount, id, {
              name: box.querySelector('[data-act-name="' + id + '"]')?.value || '',
              price: Number(box.querySelector('[data-act-price="' + id + '"]')?.value) || null });
            state.dashNotice = res.ok ? 'Actividad agregada: ' + res.activity.name + '. Ya se ve en tu tarjeta.' : res.errors.join('. ');
            if (res.ok) savePartnerRegistry();
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-add-seat-offer]').forEach(b => b.addEventListener('click', () => {
            const id = b.dataset.addSeatOffer;
            const res = H.addSeatOffer(myAccount, id, {
              title: box.querySelector('[data-seat-title="' + id + '"]')?.value || '',
              date: box.querySelector('[data-seat-date="' + id + '"]')?.value || '',
              seatsTotal: Number(box.querySelector('[data-seat-total="' + id + '"]')?.value) || 0,
              price: Number(box.querySelector('[data-seat-price="' + id + '"]')?.value) || null });
            state.dashNotice = res.ok ? 'Asientos publicados: ' + res.offer.title + ' · ' + res.offer.seatsTotal + ' lugares.' : res.errors.join('. ');
            if (res.ok) savePartnerRegistry();
            renderAfterPhone();
          }));
          box.querySelectorAll('.complete-line-btn').forEach(b => b.addEventListener('click', () => {
            const line = myAccount.lines[b.dataset.completeLine];
            const cat = H.SERVICE_CATEGORIES.find(c => c.id === b.dataset.completeLine);
            state.draftCategory = b.dataset.completeLine;
            state.draftType = cat ? cat.items[0] : state.draftType;
            state.draftBoardingPoints = line && state.draftCategory === 'mar-tours'
              ? H.migrateBoardingPoints(line.answers)
              : H.migrateBoardingPoints([]);
            state.draftBoardingActive = H.isCompleteBoardingPoint(state.draftBoardingPoints[0])
              && !H.isCompleteBoardingPoint(state.draftBoardingPoints[1]) ? 'boarding-2' : 'boarding-1';
            state.draftFields = { name: (line && (line.answers.serviceName || line.answers.businessName || line.answers.brand)) || myAccount.name,
              desc: '', price: '', unit: state.draftCategory === 'mar-tours' ? 'por hora' : (H.COLLAB_SERVICE_CATEGORIES[state.draftCategory] || {}).unit || 'por persona',
              from: '09:00', to: '18:00', open24: false,
              detail: state.draftBoardingPoints[0].label || (line && (line.answers.dock || line.answers.zone)) || '',
              cap: (line && line.answers.capacity) || '',
              zone: state.draftBoardingPoints[0].zone || (line && line.answers.zone) || '',
              lat: state.draftBoardingPoints[0].lat != null ? String(state.draftBoardingPoints[0].lat) : '',
              lng: state.draftBoardingPoints[0].lng != null ? String(state.draftBoardingPoints[0].lng) : '' };
            state.draftDays = H.WEEK_DAYS.slice();
            const cover = H.coverMedia(myAccount, state.draftCategory);
            state.draftMedia = cover ? [{ kind: 'image', src: cover.dataUrl, name: cover.name }] : [];
            state.editingServiceId = '';
            state.showServiceForm = true;
            renderAfterPhone();
          }));
          box.querySelectorAll('.toggle-line-btn').forEach(b => b.addEventListener('click', () => {
            const line = myAccount.lines[b.dataset.toggleLine];
            if (!line) return;
            H.setLinePaused(myAccount, b.dataset.toggleLine, line.status !== 'SUSPENDED');
            savePartnerRegistry(); renderAfterPhone();
          }));
          const syncStaffDraft = () => {
            const get = (id) => document.getElementById(id)?.value;
            if (get('staff-name') != null) state.staffDraft.name = get('staff-name');
            if (get('staff-contact') != null) state.staffDraft.contact = get('staff-contact');
            if (get('staff-unit') != null) state.staffDraft.unitId = get('staff-unit');
            if (get('staff-vehicle') != null) state.staffDraft.vehicle = get('staff-vehicle');
            if (get('staff-plates') != null) state.staffDraft.plates = get('staff-plates');
          };
          ['staff-name', 'staff-contact', 'staff-unit', 'staff-vehicle', 'staff-plates'].forEach(id => {
            document.getElementById(id)?.addEventListener('input', syncStaffDraft);
          });
          box.querySelectorAll('[data-staff-role]').forEach(b => b.addEventListener('click', () => {
            syncStaffDraft();
            state.staffRole = b.dataset.staffRole;
            if (state.staffRole === 'conductor-flotilla' && state.staffScopeKey === 'all') {
              const movilidad = staffScopeOptions(myAccount).find(o => o.key === 'category:movilidad');
              if (movilidad) state.staffScopeKey = movilidad.key;
            }
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-staff-scope]').forEach(b => b.addEventListener('click', () => {
            syncStaffDraft();
            state.staffScopeKey = b.dataset.staffScope;
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-staff-service-type]').forEach(b => b.addEventListener('click', () => {
            syncStaffDraft();
            state.staffServiceType = b.dataset.staffServiceType;
            renderAfterPhone();
          }));
          document.getElementById('staff-refresh')?.addEventListener('click', () => loadOwnerStaffAccess(true));
          const createStaffInviteFromDraft = async (legacyRecord) => {
            clearCheckoutIntent();
            if (state.staffBusy) return;
            syncStaffDraft();
            if (!state.cloudEnabled || !state.cloudUser || !window.HXCloud) {
              state.staffNotice = 'Inicia sesión en la nube para crear una invitación compartible segura.';
              renderAfterPhone(); return;
            }
            const contact = legacyRecord
              ? (legacyRecord.email || legacyRecord.whatsapp || '')
              : state.staffDraft.contact.trim();
            const scope = legacyRecord ? {
              scopeType: legacyRecord.scopeType || 'all',
              categoryId: legacyRecord.categoryId || '',
              categoryTitle: legacyRecord.categoryTitle || '',
              serviceId: legacyRecord.serviceId || '',
              serviceName: legacyRecord.serviceName || ''
            } : selectedStaffScope(myAccount);
            const input = {
              role: legacyRecord ? legacyRecord.role : state.staffRole,
              name: legacyRecord ? legacyRecord.name : state.staffDraft.name,
              email: contact.includes('@') ? contact : '',
              whatsapp: contact.includes('@') ? '' : contact,
              ...scope,
              serviceType: legacyRecord ? legacyRecord.serviceType : state.staffServiceType,
              unitId: legacyRecord ? legacyRecord.unitId : state.staffDraft.unitId,
              vehicle: legacyRecord ? legacyRecord.vehicle : state.staffDraft.vehicle,
              plates: legacyRecord ? legacyRecord.plates : state.staffDraft.plates
            };
            state.staffBusy = true;
            state.staffNotice = 'Creando invitación segura…';
            renderAfterPhone();
            try {
              const res = await window.HXCloud.cloud.createStaffInvite({
                name: myAccount.name,
                businessName: staffBusinessName(myAccount)
              }, input, { legacyStaffId: legacyRecord ? legacyRecord.legacyStaffId : '' });
              if (!res.ok) {
                state.staffNotice = res.error || 'No se pudo crear la invitación.';
                return;
              }
              saveStaffSecret(res.inviteId, { token: res.token, code: res.code, createdAt: Date.now() });
              state.staffDraft = { name: '', contact: '', unitId: '', vehicle: '', plates: '' };
              state.staffNotice = 'Invitación creada. Compártela por WhatsApp, enlace o QR; vence en 7 días.';
              await loadOwnerStaffAccess(true);
            } catch (_) {
              state.staffNotice = 'No se pudo crear la invitación. Revisa tu conexión e inténtalo de nuevo.';
            } finally {
              state.staffBusy = false;
              renderAfterPhone();
            }
          };
          document.getElementById('add-staff-btn')?.addEventListener('click', () => createStaffInviteFromDraft(null));
          box.querySelectorAll('[data-staff-invite-legacy]').forEach(b => b.addEventListener('click', () => {
            const record = legacyStaffRecords.find(r => (r.legacyStaffId || r.id) === b.dataset.staffInviteLegacy);
            if (record) createStaffInviteFromDraft(record);
          }));
          const findStaffRecord = (kind, id) => kind === 'invite'
            ? (state.staffInvites || []).find(r => r.id === id)
            : kind === 'membership'
              ? (state.staffOwnerMemberships || []).find(r => r.id === id)
              : legacyStaffRecords.find(r => r.id === id);
          const setLegacyStaffStatus = async (record, status) => {
            const member = (myAccount.staff || []).find(st => st.id === record.legacyStaffId);
            if (member) {
              member.status = status;
              member.active = status === 'active';
              member.updatedAt = new Date().toISOString();
              savePartnerRegistry();
            }
            const claimed = (state.staffOwnerMemberships || []).find(m =>
              (record.legacyStaffId && m.legacyStaffId === record.legacyStaffId)
              || (record.email && m.staffEmail === record.email && m.role === record.role));
            if (claimed && window.HXCloud) {
              await window.HXCloud.cloud.updateStaffMembershipStatus(claimed, status);
            }
          };
          const changeStaffStatus = async (kind, id, status) => {
            clearCheckoutIntent();
            const record = findStaffRecord(kind, id);
            if (!record || state.staffBusy) return;
            state.staffBusy = true;
            state.staffConfirmAction = '';
            try {
              if (kind === 'invite') {
                await window.HXCloud.cloud.updateStaffInviteStatus(record, status);
                if (status === 'revoked') saveStaffSecret(record.id, null);
              } else if (kind === 'membership') {
                await window.HXCloud.cloud.updateStaffMembershipStatus(record, status);
              } else {
                await setLegacyStaffStatus(record, status);
              }
              state.staffNotice = status === 'paused'
                ? 'Acceso pausado. Ya no podrá entrar como staff hasta reactivarlo.'
                : status === 'revoked'
                  ? 'Acceso revocado. El enlace y la membresía dejaron de funcionar.'
                  : 'Acceso reactivado.';
              await loadOwnerStaffAccess(true);
            } catch (_) {
              state.staffNotice = 'No se pudo cambiar el acceso. Revisa tu conexión e inténtalo de nuevo.';
            } finally {
              state.staffBusy = false;
              renderAfterPhone();
            }
          };
          box.querySelectorAll('[data-staff-pause]').forEach(b => b.addEventListener('click', () => {
            const [kind, id] = b.dataset.staffPause.split(':');
            changeStaffStatus(kind, id, 'paused');
          }));
          box.querySelectorAll('[data-staff-reactivate]').forEach(b => b.addEventListener('click', () => {
            const [kind, id] = b.dataset.staffReactivate.split(':');
            changeStaffStatus(kind, id, kind === 'invite' ? 'pending' : 'active');
          }));
          box.querySelectorAll('[data-staff-revoke]').forEach(b => b.addEventListener('click', () => {
            state.staffConfirmAction = b.dataset.staffRevoke + ':revoke';
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-staff-confirm-revoke]').forEach(b => b.addEventListener('click', () => {
            const [kind, id] = b.dataset.staffConfirmRevoke.split(':');
            changeStaffStatus(kind, id, 'revoked');
          }));
          box.querySelectorAll('[data-staff-cancel-action]').forEach(b => b.addEventListener('click', () => {
            state.staffConfirmAction = '';
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-staff-share]').forEach(b => b.addEventListener('click', () => {
            const invite = findStaffRecord('invite', b.dataset.staffShare);
            if (invite) shareStaffInvite(invite);
          }));
          box.querySelectorAll('[data-staff-copy]').forEach(b => b.addEventListener('click', () => {
            const invite = findStaffRecord('invite', b.dataset.staffCopy);
            const data = invite ? staffInviteShareData(invite) : null;
            if (data && data.link) copyText(data.link, 'Enlace copiado. Código: ' + data.code);
          }));
          box.querySelectorAll('[data-staff-regenerate]').forEach(b => b.addEventListener('click', async () => {
            const invite = findStaffRecord('invite', b.dataset.staffRegenerate);
            if (!invite || state.staffBusy) return;
            state.staffBusy = true;
            state.staffNotice = 'Regenerando enlace y código…';
            renderAfterPhone();
            try {
              const res = await window.HXCloud.cloud.regenerateStaffInvite(invite, {
                name: myAccount.name, businessName: staffBusinessName(myAccount)
              });
              if (!res.ok) {
                state.staffNotice = res.error || 'No se pudo regenerar la invitación.';
                return;
              }
              saveStaffSecret(invite.id, null);
              saveStaffSecret(res.inviteId, { token: res.token, code: res.code, createdAt: Date.now() });
              state.staffNotice = 'Enlace regenerado. El anterior ya no funciona; comparte el nuevo.';
              await loadOwnerStaffAccess(true);
            } catch (_) {
              state.staffNotice = 'No se pudo regenerar. Revisa tu conexión e inténtalo de nuevo.';
            } finally {
              state.staffBusy = false;
              renderAfterPhone();
            }
          }));
          box.querySelectorAll('.remove-staff-btn').forEach(b => b.addEventListener('click', () => {
            H.removeStaff(myAccount, b.dataset.removeStaff);
            state.staffNotice = 'Staff anterior quitado de tu lista.';
            savePartnerRegistry(); renderAfterPhone();
          }));
          if (state.dashModule === 'staff') {
            bindStaffScan(box);
            loadOwnerStaffAccess(false);
          }

          document.getElementById('dash-go-interview')?.addEventListener('click', () => setScreen('partner-interview'));
          const syncMenuDraft = () => {
            const g = (id) => document.getElementById(id)?.value;
            if (g('menu-name') != null) state.menuDraft.name = g('menu-name');
            if (g('menu-desc') != null) state.menuDraft.desc = g('menu-desc');
            if (g('menu-price') != null) state.menuDraft.price = g('menu-price');
          };
          box.querySelectorAll('.menu-cat-btn').forEach(b => b.addEventListener('click', () => {
            syncMenuDraft(); state.menuDraft.category = b.dataset.menuCat; renderAfterPhone();
          }));
          document.getElementById('menu-photo-input')?.addEventListener('change', async (e) => {
            syncMenuDraft();
            const file = e.target.files?.[0];
            if (file) {
              const uploaded = await uploadImageWithFallback(file, { purpose: 'platillo', categoryId: 'mesas-clubes', visibility: 'public' }, 640);
              if (uploaded) { state.menuDraft.photo = uploaded.src; state.menuNotice = uploaded.notice; }
            }
            renderAfterPhone();
          });
          const saveMenuPhotoEvidence = async (file) => {
            const uploaded = await uploadDurable(file, { purpose: 'menu-impreso', categoryId: 'mesas-clubes', visibility: 'private', kind: 'image' });
            H.addLineEvidence(myAccount, 'mesas-clubes', 'menuPhoto', file.name,
              uploaded ? { name: file.name, url: uploaded.url, path: uploaded.path, kind: 'image', uploadedAt: new Date().toISOString() } : { name: file.name });
            state.menuNotice = uploaded ? 'Foto del menú guardada en la nube.' : 'Foto del menú registrada. Storage no está disponible todavía: puede no tener vista previa en la nube.';
            savePartnerRegistry();
          };
          document.getElementById('menu-photo-menu-input')?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (file) await saveMenuPhotoEvidence(file);
            renderAfterPhone();
          });
          document.getElementById('menu-ocr-input')?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            await saveMenuPhotoEvidence(file);
            runMenuOcr(file, myAccount);
          });
          const syncOcrItems = () => {
            box.querySelectorAll('.ocr-name').forEach(inp => {
              const it = state.menuOcr.items[Number(inp.dataset.ocrName)];
              if (it) it.name = inp.value;
            });
            box.querySelectorAll('.ocr-price').forEach(inp => {
              const it = state.menuOcr.items[Number(inp.dataset.ocrPrice)];
              if (it) { it.price = Number(inp.value) || 0; it.needsConfirm = !(it.price > 0); }
            });
          };
          box.querySelectorAll('.ocr-remove').forEach(b => b.addEventListener('click', () => {
            syncOcrItems();
            state.menuOcr.items.splice(Number(b.dataset.ocrRemove), 1);
            renderAfterPhone();
          }));
          box.querySelectorAll('.ocr-cat').forEach(b => b.addEventListener('click', () => {
            syncOcrItems();
            const it = state.menuOcr.items[Number(b.dataset.ocrCat)];
            if (it) it.category = H.MENU_CATEGORIES[(H.MENU_CATEGORIES.indexOf(it.category) + 1) % H.MENU_CATEGORIES.length];
            renderAfterPhone();
          }));
          document.getElementById('menu-ocr-add')?.addEventListener('click', () => {
            syncOcrItems();
            state.menuOcr.items.push({ name: '', price: 0, category: 'Otros', needsConfirm: true });
            renderAfterPhone();
          });
          document.getElementById('menu-ocr-cancel')?.addEventListener('click', () => {
            state.menuOcr = { status: 'idle', progress: 0, items: [], message: '' };
            renderAfterPhone();
          });
          document.getElementById('menu-ocr-confirm')?.addEventListener('click', () => {
            syncOcrItems();
            const res = H.importMenuItems(myAccount, state.menuOcr.items);
            state.menuOcr = { status: 'idle', progress: 0, items: [], message: '' };
            state.menuNotice = res.added + (res.added === 1 ? ' platillo guardado' : ' platillos guardados')
              + (res.skippedDuplicates ? ' · ' + res.skippedDuplicates + ' ya existían y se omitieron' : '')
              + (res.skippedInvalid ? ' · ' + res.skippedInvalid + ' sin precio o nombre, por confirmar' : '') + '.';
            savePartnerRegistry(); renderAfterPhone();
          });
          document.getElementById('menu-cancel')?.addEventListener('click', () => {
            state.menuDraft = { name: '', desc: '', price: '', category: 'Platos fuertes', photo: '' };
            state.editingMenuId = ''; state.menuError = ''; renderAfterPhone();
          });
          document.getElementById('menu-save')?.addEventListener('click', () => {
            syncMenuDraft();
            const input = { ...state.menuDraft, price: Number(state.menuDraft.price) };
            const res = state.editingMenuId
              ? H.updateMenuItem(myAccount, state.editingMenuId, input)
              : H.addMenuItem(myAccount, input);
            if (!res.ok) { state.menuError = res.errors.join('. '); renderAfterPhone(); return; }
            state.menuError = '';
            state.menuDraft = { name: '', desc: '', price: '', category: state.menuDraft.category, photo: '' };
            state.editingMenuId = '';
            savePartnerRegistry(); renderAfterPhone();
          });
          box.querySelectorAll('.edit-menu-btn').forEach(b => b.addEventListener('click', () => {
            const m = myAccount.menuItems.find(x => x.id === b.dataset.editMenu);
            if (!m) return;
            state.editingMenuId = m.id;
            state.menuDraft = { name: m.name, desc: m.desc, price: String(m.price), category: m.category, photo: m.photo || '' };
            state.menuError = ''; renderAfterPhone();
          }));
          box.querySelectorAll('.toggle-menu-btn').forEach(b => b.addEventListener('click', () => {
            const m = myAccount.menuItems.find(x => x.id === b.dataset.toggleMenu);
            if (m) m.available = m.available === false ? true : false;
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.delete-menu-btn').forEach(b => b.addEventListener('click', () => {
            H.removeMenuItem(myAccount, b.dataset.deleteMenu);
            if (state.editingMenuId === b.dataset.deleteMenu) state.editingMenuId = '';
            savePartnerRegistry(); renderAfterPhone();
          }));

          document.getElementById('driver-toggle')?.addEventListener('click', async () => {
            if (state.driverOnline) { stopDriverQrCamera(); state.driverQrCameraOpen = false; await stopDriverMode(); renderAfterPhone(); }
            else { setupTripSubscriptions(myAccount); startDriverMode(myAccount); }
          });
          box.querySelectorAll('[data-driver-go]').forEach(b => b.addEventListener('click', () => {
            state.driverShell = true; state.dashModule = 'conductor'; state.driverSection = b.dataset.driverGo; renderAfterPhone();
          }));
          box.querySelectorAll('.trip-accept-btn').forEach(b => b.addEventListener('click', async () => {
            const trip = (state.driverTrips || []).find(t => t.id === b.dataset.tripAccept);
            const fare = trip && trip.fare != null ? trip.fare : driverFareFor(myAccount, trip && trip.serviceType);
            const passFolio = trip && trip.passFolio ? trip.passFolio : H.makeFolio();
            const fleet = state.fleetAssignment || {};
            const profile = myAccount.driverProfile || {};
            const res = await window.HXCloud.cloud.acceptTrip(b.dataset.tripAccept, myAccount.name, state.driverCoords, {
              fare, passFolio,
              fleetOwnerUid: fleet.ownerUid || '',
              unitId: fleet.unitId || profile.unitId || '',
              vehicle: fleet.vehicle || profile.vehicle || '',
              plates: fleet.plates || profile.plates || ''
            });
            if (res.ok && trip) {
              Object.assign(trip, { status: 'EN_CAMINO', driverUid: state.cloudUser && state.cloudUser.uid,
                driverName: myAccount.name, fare, passFolio, acceptedAt: Date.now() });
              trackFunnel('paga', { categoryId: 'movilidad', serviceId: trip.serviceType, paymentMethod: 'efectivo' });
            }
            state.tripNotice = res.ok ? 'Viaje aceptado. El explorador ya ve tu taxi en camino.'
              : res.reason === 'expired' ? 'Esa solicitud venció a los 15 segundos.'
              : 'Ese viaje ya lo aceptó otro conductor.';
            renderAfterPhone();
          }));
          box.querySelectorAll('.trip-reject-btn').forEach(b => b.addEventListener('click', async () => {
            await window.HXCloud.cloud.rejectTrip(b.dataset.tripReject);
            state.tripNotice = 'Solicitud rechazada.';
            renderAfterPhone();
          }));
          box.querySelectorAll('.trip-next-btn').forEach(b => b.addEventListener('click', async () => {
            const trip = (state.driverTrips || []).find(t => t.id === b.dataset.tripNext);
            const next = b.dataset.next;
            if (next === 'EN_VIAJE' && !(trip && trip.qrVerifiedAt)) {
              state.driverQrMessage = 'Primero verifica el QR correcto del explorador. Sin QR verificado no inicia el viaje.';
              state.driverQrCameraOpen = true;
              renderAfterPhone(); return;
            }
            const patch = { status: next };
            if (next === 'LLEGO') patch.arrivedAt = Date.now();
            if (next === 'COMPLETADO') patch.completedAt = Date.now();
            try {
              await window.HXCloud.cloud.updateTrip(b.dataset.tripNext, patch);
              if (trip) Object.assign(trip, patch);
              if (next === 'LLEGO') {
                state.driverSection = 'conductor';
                state.driverQrCameraOpen = true;
                state.driverQrMessage = 'Llegaste. Apunta al QR del explorador para verificar que es tu viaje.';
              }
              if (next === 'COMPLETADO') {
                state.completedTripId = b.dataset.tripNext;
                state.driverQrCameraOpen = false; stopDriverQrCamera();
                state.tripNotice = 'Viaje completado. Revisa el desglose y califica al explorador.';
              }
            } catch (_) {
              state.tripNotice = navigator.onLine === false
                ? 'Sin señal: el cambio no se sincronizó todavía.'
                : 'No se pudo actualizar el viaje. Inténtalo de nuevo.';
            }
            renderAfterPhone();
          }));
          box.querySelectorAll('.trip-cancel-btn').forEach(b => b.addEventListener('click', async () => {
            stopDriverQrCamera(); state.driverQrCameraOpen = false;
            await window.HXCloud.cloud.updateTrip(b.dataset.tripCancel,
              { status: 'CANCELADO', cancelledBy: 'conductor', cancelReason: '' });
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-trip-no-show]').forEach(b => b.addEventListener('click', async () => {
            const now = Date.now();
            stopDriverQrCamera(); state.driverQrCameraOpen = false;
            try {
              await window.HXCloud.cloud.updateTrip(b.dataset.tripNoShow,
                { status: 'CANCELADO', cancelledBy: 'conductor', cancelReason: 'no-show', noShowAt: now });
              window.HXCloud.cloud.recordTripEvent(b.dataset.tripNoShow, { type: 'no-show', reason: 'explorador-no-se-presento' });
              const trip = (state.driverTrips || []).find(t => t.id === b.dataset.tripNoShow);
              if (trip) Object.assign(trip, { status: 'CANCELADO', cancelledBy: 'conductor', cancelReason: 'no-show', noShowAt: now });
              state.tripNotice = 'Viaje cancelado por no presentación. Quedó registrado.';
            } catch (_) { state.tripNotice = 'No se pudo registrar la no presentación. Inténtalo con señal.'; }
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-driver-qr-open]').forEach(b => b.addEventListener('click', () => {
            state.driverQrCameraOpen = true;
            state.driverQrMessage = 'Apunta al QR del explorador para verificar que es tu viaje.';
            renderAfterPhone();
          }));
          document.getElementById('driver-qr-minimize')?.addEventListener('click', () => {
            stopDriverQrCamera(); state.driverQrCameraOpen = false;
            state.driverQrMessage = 'Cámara minimizada. Sigues esperando al explorador; puedes escanear o escribir el folio.';
            renderAfterPhone();
          });
          box.querySelectorAll('[data-driver-qr-manual]').forEach(b => b.addEventListener('click', () => {
            state.driverQrManual = document.getElementById('driver-qr-manual')?.value || '';
            verifyDriverQr(state.driverQrManual);
          }));
          document.getElementById('driver-qr-manual')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { state.driverQrManual = e.target.value; verifyDriverQr(e.target.value); }
          });
          box.querySelectorAll('[data-rate-driver-trip]').forEach(b => b.addEventListener('click', async () => {
            const [tripId, rating] = String(b.dataset.rateDriverTrip || '').split(':');
            const trip = (state.driverTrips || []).find(t => t.id === tripId);
            if (trip) trip.explorerRatingByDriver = Number(rating);
            try { await window.HXCloud.cloud.updateTrip(tripId, { explorerRatingByDriver: Number(rating) }); } catch (_) {}
            state.tripNotice = 'Calificación guardada.';
            renderAfterPhone();
          }));
          document.getElementById('driver-profile-save')?.addEventListener('click', () => {
            myAccount.driverProfile = {
              ...(myAccount.driverProfile || {}),
              unitId: document.getElementById('driver-unit')?.value || '',
              vehicle: document.getElementById('driver-vehicle')?.value || '',
              plates: document.getElementById('driver-plates')?.value || '',
              zone: document.getElementById('driver-zone')?.value || '',
              payoutMethod: document.getElementById('driver-payout')?.value || ''
            };
            state.dashNotice = 'Mis datos de conductor guardados.';
            savePartnerRegistry(); renderAfterPhone();
          });
          box.querySelectorAll('[data-driver-doc]').forEach(input => input.addEventListener('change', async () => {
            const file = input.files?.[0];
            if (!file) return;
            const field = input.dataset.driverDoc;
            const uploaded = await uploadDurable(file, { purpose: 'documento-conductor', categoryId: 'movilidad', visibility: 'private', kind: file.type.startsWith('image/') ? 'image' : 'document' });
            myAccount.driverProfile = { ...(myAccount.driverProfile || {}),
              [field + 'Name']: file.name,
              [field + 'Url']: uploaded ? uploaded.url : '',
              [field + 'Path']: uploaded ? uploaded.path : '' };
            state.dashNotice = uploaded ? 'Documento guardado en la nube.' : 'Documento registrado por nombre. Storage no está disponible todavía: no quedó vista previa en la nube.';
            savePartnerRegistry(); renderAfterPhone();
          }));

          const syncDraftFields = () => {
            const get = (id) => document.getElementById(id)?.value ?? state.draftFields[id.replace('draft-', '')];
            const slots = H.migrateBoardingPoints(state.draftBoardingPoints);
            box.querySelectorAll('[data-draft-boarding-label]').forEach(input => {
              const point = slots.find(p => p.id === input.dataset.draftBoardingLabel);
              if (point) point.label = point.name = input.value;
            });
            box.querySelectorAll('[data-draft-boarding-zone]').forEach(input => {
              const point = slots.find(p => p.id === input.dataset.draftBoardingZone);
              if (point) point.zone = input.value;
            });
            state.draftBoardingPoints = H.migrateBoardingPoints(slots);
            // Autoguardado del abordaje: nombre y pin persisten al
            // capturarlos, aunque el servicio aún no se publique ni el
            // segundo punto esté completo.
            if (state.draftCategory === 'mar-tours' && myAccount.lines['mar-tours']) {
              const before = JSON.stringify(H.migrateBoardingPoints(myAccount.lines['mar-tours'].answers));
              if (before !== JSON.stringify(state.draftBoardingPoints)) {
                H.setLineBoardingPoints(myAccount, 'mar-tours', state.draftBoardingPoints);
                savePartnerRegistry();
              }
            }
            const first = state.draftBoardingPoints[0];
            state.draftFields = {
              name: get('draft-name'), desc: get('draft-desc'), price: get('draft-price'),
              unit: get('draft-unit'), from: get('draft-from'), to: get('draft-to'),
              detail: state.draftCategory === 'mar-tours' ? first.label : get('draft-detail'),
              cap: get('draft-cap'),
              zone: state.draftCategory === 'mar-tours' ? (first.zone || state.draftFields.zone || '') : get('draft-zone'),
              lat: state.draftCategory === 'mar-tours'
                ? (first.lat != null ? String(first.lat) : '') : (state.draftFields.lat || ''),
              lng: state.draftCategory === 'mar-tours'
                ? (first.lng != null ? String(first.lng) : '') : (state.draftFields.lng || ''),
              inclusions: get('draft-inclusions') ?? state.draftFields.inclusions ?? '',
              cancellationPolicy: get('draft-cancellation') ?? state.draftFields.cancellationPolicy ?? '',
              open24: state.draftFields.from === get('draft-from') && state.draftFields.to === get('draft-to') ? !!state.draftFields.open24 : false
            };
          };
          box.querySelectorAll('[data-draft-pinmap]').forEach(el => {
            const ok = initMiniMap(el, {
              lat: Number(state.draftFields.lat), lng: Number(state.draftFields.lng),
              icon: 'pin', editable: true,
              onPick: (lat, lng) => {
                syncDraftFields();
                state.draftFields.lat = lat.toFixed(6);
                state.draftFields.lng = lng.toFixed(6);
              }
            });
            if (!ok) el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Mapa no disponible. Revisa tu conexión y vuelve a entrar.</div>';
          });
          box.querySelectorAll('[data-draft-boarding-map]').forEach(el => {
            const ok = initMiniMap(el, {
              points: H.migrateBoardingPoints(state.draftBoardingPoints),
              selectedPointId: state.draftBoardingActive,
              icon: 'anchor', editable: true,
              onPick: (lat, lng, pointId) => {
                syncDraftFields();
                const slots = H.migrateBoardingPoints(state.draftBoardingPoints);
                const point = slots.find(p => p.id === pointId);
                if (!point) return;
                point.lat = lat;
                point.lng = lng;
                state.draftBoardingPoints = slots;
                syncDraftFields();
                const status = box.querySelector('[data-boarding-status="' + pointId + '"]');
                if (status) status.textContent = H.isCompleteBoardingPoint(point) ? 'Completo' : 'Pin marcado';
              }
            });
            if (!ok) el.innerHTML = '<div class="h-full flex items-center justify-center p-4 text-center font-semibold lg-fab">Mapa no disponible. Revisa tu conexión y vuelve a entrar.</div>';
          });
          ['draft-name','draft-desc','draft-price','draft-unit','draft-from','draft-to','draft-detail','draft-cap','draft-zone']
            .forEach(id => document.getElementById(id)?.addEventListener('input', syncDraftFields));
          box.querySelectorAll('[data-draft-boarding-label], [data-draft-boarding-zone]')
            .forEach(input => input.addEventListener('input', syncDraftFields));
          box.querySelectorAll('[data-draft-boarding-select]').forEach(b => b.addEventListener('click', () => {
            syncDraftFields();
            state.draftBoardingActive = b.dataset.draftBoardingSelect;
            renderAfterPhone();
          }));
          box.querySelectorAll('[data-draft-boarding-remove]').forEach(b => b.addEventListener('click', () => {
            syncDraftFields();
            const slots = H.migrateBoardingPoints(state.draftBoardingPoints);
            const point = slots.find(p => p.id === b.dataset.draftBoardingRemove);
            if (point) { point.lat = null; point.lng = null; }
            state.draftBoardingPoints = slots;
            state.draftBoardingActive = b.dataset.draftBoardingRemove;
            syncDraftFields();
            renderAfterPhone();
          }));
          box.querySelectorAll('.draft-cat-btn').forEach(b => b.addEventListener('click', () => {
            syncDraftFields();
            const previousCategory = state.draftCategory;
            state.draftCategory = b.dataset.draftCat;
            const cat = H.SERVICE_CATEGORIES.find(c => c.id === state.draftCategory);
            state.draftType = cat.items[0];
            state.draftFields.unit = H.COLLAB_SERVICE_CATEGORIES[state.draftCategory].unit;
            if (state.draftCategory === 'mar-tours' && previousCategory !== 'mar-tours'
                && !state.draftBoardingPoints.some(p => p.label || p.lat != null)) {
              state.draftBoardingPoints = H.migrateBoardingPoints({
                detail: state.draftFields.detail, zone: state.draftFields.zone,
                lat: state.draftFields.lat, lng: state.draftFields.lng
              });
              state.draftBoardingActive = 'boarding-1';
            }
            if (previousCategory === 'mar-tours' && state.draftCategory !== 'mar-tours') {
              const first = state.draftBoardingPoints[0];
              if (first && first.label) state.draftFields.detail = first.label;
              if (first && first.zone) state.draftFields.zone = first.zone;
              if (first && first.lat != null) {
                state.draftFields.lat = String(first.lat);
                state.draftFields.lng = String(first.lng);
              }
            }
            renderAfterPhone();
          }));
          box.querySelectorAll('.draft-type-btn').forEach(b => b.addEventListener('click', () => {
            syncDraftFields(); state.draftType = b.dataset.draftType; renderAfterPhone();
          }));
          document.getElementById('draft-table-toggle')?.addEventListener('click', () => {
            syncDraftFields();
            state.draftSpot.tableBookingEnabled = !state.draftSpot.tableBookingEnabled;
            renderAfterPhone();
          });
          box.querySelectorAll('[data-draft-table-zone]').forEach(input => input.addEventListener('input', () => {
            state.draftSpot.tableCounts[input.dataset.draftTableZone] = Number(input.value) || 0;
          }));
          document.getElementById('draft-table-cap')?.addEventListener('input', (e) => {
            state.draftSpot.tableCapacity = Number(e.target.value) || 4;
          });
          box.querySelectorAll('[data-draft-unit-type]').forEach(input => input.addEventListener('input', () => {
            state.draftSpot.unitCounts[input.dataset.draftUnitType] = Number(input.value) || 0;
          }));
          document.getElementById('draft-open24')?.addEventListener('click', () => { syncDraftFields(); state.draftFields.open24 = true; renderAfterPhone(); });
          document.getElementById('draft-fix-schedule')?.addEventListener('click', () => { state.draftError = 'Corrige la hora de inicio o de término.'; renderAfterPhone(); });
          box.querySelectorAll('.draft-day-btn').forEach(b => b.addEventListener('click', () => {
            syncDraftFields();
            const d = b.dataset.draftDay;
            state.draftDays = state.draftDays.includes(d)
              ? state.draftDays.filter(x => x !== d)
              : state.draftDays.concat([d]);
            renderAfterPhone();
          }));
          document.getElementById('draft-media-input')?.addEventListener('change', async (e) => {
            syncDraftFields();
            const files = [...(e.target.files || [])].slice(0, Math.max(0, 6 - state.draftMedia.length));
            for (const file of files) {
              if (file.type.startsWith('video/')) {
                const uploaded = await uploadDurable(file, { purpose: 'servicio', categoryId: state.draftCategory, visibility: 'public', kind: 'video' });
                if (uploaded) state.draftMedia.push({ kind: 'video', src: uploaded.url, url: uploaded.url, path: uploaded.path, name: file.name });
                else {
                  state.draftMedia.push({ kind: 'video', src: URL.createObjectURL(file), name: file.name });
                  state.draftError = 'Storage no está disponible todavía: ese video solo vive en esta sesión y no sobrevivirá al recargar.';
                }
              } else if (file.type.startsWith('image/')) {
                const uploaded = await uploadImageWithFallback(file, { purpose: 'servicio', categoryId: state.draftCategory, visibility: 'public' }, 640);
                if (uploaded) state.draftMedia.push(uploaded);
              }
            }
            renderAfterPhone();
          });
          box.querySelectorAll('.remove-draft-media-btn').forEach(b => b.addEventListener('click', () => {
            syncDraftFields();
            state.draftMedia.splice(Number(b.dataset.removeDraftMedia), 1);
            renderAfterPhone();
          }));
          const resetDraft = () => {
            state.draftFields = { name: '', desc: '', price: '', unit: H.COLLAB_SERVICE_CATEGORIES[state.draftCategory].unit, from: '09:00', to: '18:00', open24: false, detail: '', cap: '', zone: '', lat: '', lng: '' };
            state.draftBoardingPoints = H.migrateBoardingPoints([]);
            state.draftBoardingActive = 'boarding-1';
            state.draftDays = H.WEEK_DAYS.slice();
            state.draftMedia = [];
            state.editingServiceId = '';
            state.draftError = '';
          };
          document.getElementById('save-service')?.addEventListener('click', () => {
            syncDraftFields();
            const input = {
              categoryId: state.draftCategory, type: state.draftType,
              name: state.draftFields.name, desc: state.draftFields.desc,
              price: Number(state.draftFields.price), unit: state.draftFields.unit,
              from: state.draftFields.from, to: state.draftFields.to, open24: !!state.draftFields.open24, days: state.draftDays.slice(),
              detail: state.draftFields.detail, cap: state.draftFields.cap, zone: state.draftFields.zone,
              lat: state.draftFields.lat ? Number(state.draftFields.lat) : null,
              lng: state.draftFields.lng ? Number(state.draftFields.lng) : null,
              boardingPoints: state.draftCategory === 'mar-tours'
                ? H.migrateBoardingPoints(state.draftBoardingPoints) : [],
              inclusions: H.normalizeInclusions(state.draftFields.inclusions || ''),
              cancellationPolicy: state.draftFields.cancellationPolicy || '',
              media: state.draftMedia.slice(),
              tableBookingEnabled: !!state.draftSpot.tableBookingEnabled,
              tableCounts: { ...state.draftSpot.tableCounts },
              tableCapacity: Number(state.draftSpot.tableCapacity) || 4,
              unitCounts: { ...state.draftSpot.unitCounts }
            };
            const wasEditing = !!state.editingServiceId;
            const res = wasEditing
              ? H.updateService(myAccount, state.editingServiceId, input, { partial: true })
              : H.addService(myAccount, input, { partial: true });
            if (!res.ok) { state.draftError = res.errors.join('. '); renderAfterPhone(); return; }
            if (res.service.categoryId === 'mar-tours' && myAccount.lines['mar-tours']) {
              H.setLineBoardingPoints(myAccount, 'mar-tours', res.service.boardingPoints);
            }
            savePartnerRegistry();
            state.dashNotice = (wasEditing ? 'Avance guardado: ' : 'Servicio guardado: ') + res.service.name +
              ((res.missing || []).length
                ? '. Todavía falta para publicar: ' + res.missing.join('. ') + '. Tu avance quedó guardado y puedes completarlo después.'
                : res.service.status === 'ACTIVE'
                  ? '. Completo: el explorador ya lo ve en su tarjeta de ' + catTitle(res.service.categoryId) + '.'
                  : '. Completo, en revisión de One By Pro; se verá público al ser aceptado.');
            resetDraft();
            state.showServiceForm = false;
            state.dashModule = 'servicios';
            renderAfterPhone();
          });
          document.getElementById('cancel-edit-service')?.addEventListener('click', () => { resetDraft(); state.showServiceForm = false; renderAfterPhone(); });
          box.querySelectorAll('.edit-service-btn').forEach(b => b.addEventListener('click', () => {
            const svc = myAccount.services.find(x => x.id === b.dataset.editService);
            if (!svc) return;
            state.draftCategory = svc.categoryId;
            state.draftType = svc.type;
            state.draftBoardingPoints = svc.categoryId === 'mar-tours'
              ? H.migrateBoardingPoints(svc) : H.migrateBoardingPoints([]);
            state.draftBoardingActive = H.isCompleteBoardingPoint(state.draftBoardingPoints[0])
              && !H.isCompleteBoardingPoint(state.draftBoardingPoints[1]) ? 'boarding-2' : 'boarding-1';
            state.draftFields = {
              name: svc.name, desc: svc.desc || '', price: String(svc.price), unit: svc.unit,
              from: svc.from || '09:00', to: svc.to || '18:00', open24: !!svc.open24,
              detail: svc.detail || '', cap: svc.cap || '', zone: svc.zone || '',
              lat: svc.lat != null ? String(svc.lat) : '', lng: svc.lng != null ? String(svc.lng) : '',
              inclusions: (svc.inclusions || []).join(', '), cancellationPolicy: svc.cancellationPolicy || ''
            };
            state.draftSpot = { tableBookingEnabled: !!svc.tableBookingEnabled,
              tableCounts: { ...(svc.tableCounts || {}) }, tableCapacity: svc.tableCapacity || 4,
              unitCounts: { ...(svc.unitCounts || {}) } };
            state.draftDays = (svc.days || []).slice();
            state.draftMedia = (svc.media || []).slice();
            state.editingServiceId = svc.id;
            state.draftError = '';
            state.showServiceForm = true;
            state.dashModule = 'servicios';
            renderAfterPhone();
          }));
          box.querySelectorAll('.toggle-service-btn').forEach(b => b.addEventListener('click', () => {
            const svc = myAccount.services.find(x => x.id === b.dataset.toggleService);
            if (!svc) return;
            H.setServicePaused(myAccount, svc.id, svc.status !== 'SUSPENDED');
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.delete-service-btn').forEach(b => b.addEventListener('click', () => {
            H.removeService(myAccount, b.dataset.deleteService);
            if (state.editingServiceId === b.dataset.deleteService) resetDraft();
            state.dashNotice = 'Servicio eliminado de tu panel.';
            savePartnerRegistry(); renderAfterPhone();
          }));
          const shrinkImage = (file) => new Promise((resolve) => {
            const img = new Image();
            const url = URL.createObjectURL(file);
            img.onload = () => {
              const scale = Math.min(1, 900 / Math.max(img.width, img.height));
              const canvas = document.createElement('canvas');
              canvas.width = Math.round(img.width * scale);
              canvas.height = Math.round(img.height * scale);
              canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
              URL.revokeObjectURL(url);
              resolve(canvas.toDataURL('image/jpeg', 0.72));
            };
            img.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
            img.src = url;
          });
          box.querySelectorAll('.media-upload').forEach(input => input.addEventListener('change', async () => {
            const cat = input.dataset.mediaUpload;
            for (const file of [...input.files].slice(0, 12)) {
              const uploaded = await uploadImageWithFallback(file, { purpose: 'galeria', categoryId: cat, visibility: 'public' }, 900);
              if (uploaded) H.addMedia(myAccount, cat, uploaded);
              else {
                const dataUrl = await shrinkImage(file);
                if (dataUrl) H.addMedia(myAccount, cat, { name: file.name, dataUrl });
              }
            }
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.media-cover-btn').forEach(b => b.addEventListener('click', () => {
            const [cat, id] = b.dataset.mediaCover.split(':');
            H.setCoverMedia(myAccount, cat, id); savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.media-remove-btn').forEach(b => b.addEventListener('click', () => {
            const [cat, id] = b.dataset.mediaRemove.split(':');
            H.removeMedia(myAccount, cat, id); savePartnerRegistry(); renderAfterPhone();
          }));
        }
        box.querySelectorAll('.back-home-btn').forEach(b => b.addEventListener('click', () => setScreen('home')));
      } else if (state.screen === 'detail') {
        const activeRest = getActiveRest();
        const slots = ['7:00 p. m.', '7:30 p. m.', '8:00 p. m.', '8:30 p. m.', '9:00 p. m.', '9:30 p. m.', '10:00 p. m.', '10:30 p. m.'];
        box.innerHTML = `
          <!-- FLOATING TOP FABS + FLOATING SEGMENTED TAB CAPSULE -->
          <div class="px-3 pt-3 pb-1.5 space-y-2 text-xs shrink-0 z-10">
            <div class="flex items-center justify-between gap-2">
              <button id="back-home" class="lg-fab w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition">${ic('arrowLeft', 'w-4 h-4')}</button>
              <div class="lg-float-island px-3.5 py-1.5 rounded-full font-bold truncate max-w-[200px]">${activeRest.name}</div>
              <div class="flex items-center gap-1.5">
                <button class="lg-fab w-9 h-9 rounded-full flex items-center justify-center">${ic('heart', 'w-4 h-4')}</button>
                <button class="lg-fab w-9 h-9 rounded-full flex items-center justify-center">${ic('share', 'w-4 h-4')}</button>
              </div>
            </div>

            <!-- Floating Segmented Scrollspy Capsule -->
            <div class="lg-float-island p-1 rounded-full grid grid-cols-3 gap-1 text-center">
              <button data-dtab="reservas" class="dtab-btn py-1 rounded-full font-semibold transition ${state.detailTab === 'reservas' ? 'lg-pill-active' : 'lg-muted'}">Reservas</button>
              <button data-dtab="info" class="dtab-btn py-1 rounded-full font-semibold transition ${state.detailTab === 'info' ? 'lg-pill-active' : 'lg-muted'}">Información</button>
              <button data-dtab="soporte" class="dtab-btn py-1 rounded-full font-semibold transition ${state.detailTab === 'soporte' ? 'lg-pill-active' : 'lg-muted'}">Traslado</button>
            </div>
          </div>

          <div id="detail-scroll" class="flex-1 overflow-y-auto px-3.5 pt-2 pb-24 space-y-3.5 text-xs">
            <div id="sec-reservas" class="space-y-3">
              <!-- Floating Restaurant Overview Card -->
              <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm">${activeRest.name}</div>
                    <div class="lg-muted mt-0.5">${activeRest.cuisine}</div>
                  </div>
                  <span class="lg-pill px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1 shrink-0">
                    ${ic('star', 'w-3.5 h-3.5')}<span>${activeRest.rating}</span>
                  </span>
                </div>
                <div class="flex items-center gap-2 pt-1">
                  <span class="lg-pill px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1">
                    ${ic(activeRest.badgeIcon, 'w-3.5 h-3.5')}<span>${activeRest.badgeText}</span>
                  </span>
                  <span class="lg-pill px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1">
                    ${ic('taxi', 'w-3.5 h-3.5')}<span>A ${activeRest.etaMin} min en taxi</span>
                  </span>
                </div>
              </div>

              <!-- Floating Time Slots Grid Card -->
              <div class="lg-float-card rounded-2xl p-3.5 space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm">Horarios disponibles</span>
                  <span class="lg-subtle font-medium">OpenTable</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  ${slots.map(s => `
                    <button data-slot="${s}" class="pick-detail-slot py-2 rounded-xl lg-fab font-semibold hover-lift active:scale-95 transition text-center">${s}</button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div id="sec-info" class="lg-float-card rounded-2xl p-3.5 space-y-2">
              <div class="font-bold text-sm">Detalles del lugar</div>
              <div class="divide-y divide-white/25">
                <div class="py-2 flex justify-between items-center">
                  <span class="lg-subtle inline-flex items-center gap-2">${ic('share', 'w-3.5 h-3.5')}<span>Sitio web oficial</span></span>
                  <span class="font-semibold">caminoreal.com</span>
                </div>
                <div class="py-2 flex justify-between items-center">
                  <span class="lg-subtle inline-flex items-center gap-2">${ic('sparkles', 'w-3.5 h-3.5')}<span>Código de vestimenta</span></span>
                  <span class="font-medium">Casual elegante</span>
                </div>
                <div class="py-2 flex justify-between items-center">
                  <span class="lg-subtle inline-flex items-center gap-2">${ic('taxi', 'w-3.5 h-3.5')}<span>Punto de descenso</span></span>
                  <span class="font-medium">Bahía frente a recepción</span>
                </div>
              </div>
            </div>

            <div id="sec-soporte" class="lg-float-card rounded-2xl p-3.5 space-y-2.5">
              <div class="font-bold text-sm">Mapa y movilidad</div>
              <button id="explore-more-btn" class="w-full py-2.5 rounded-full lg-fab font-semibold inline-flex items-center justify-center gap-1.5">
                ${ic('pin', 'w-3.5 h-3.5')}<span>Volver al mapa de restaurantes</span>
              </button>
            </div>
          </div>

          <!-- DETACHED FLOATING DUAL ACTION BAR AT BOTTOM -->
          <div class="absolute bottom-3 inset-x-3.5 z-10 flex items-center gap-2 text-xs">
            <button id="detail-quote-ride" class="lg-float-island px-3.5 py-2.5 rounded-full font-semibold inline-flex items-center gap-1.5 active:scale-95 transition shrink-0">
              ${ic('taxi', 'w-4 h-4')}<span>MXN ${activeRest.taxiFare}</span>
            </button>
            <button id="open-sheet-btn" class="flex-1 lg-pill-active py-2.5 px-4 rounded-full font-semibold inline-flex items-center justify-between shadow-xl active:scale-95 transition">
              <span class="inline-flex items-center gap-1.5">${ic('calendar', 'w-4 h-4')}<span>${state.guests} pers. · ${state.dateLabel}</span></span>
              ${ic('chevDown', 'w-3.5 h-3.5')}
            </button>
          </div>

          <!-- DETACHED SPATIAL FLOATING BOTTOM SHEET -->
          ${state.showDateModal ? `
            <div class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs z-20 flex flex-col justify-end p-2.5">
              <div class="w-full lg-float-island rounded-3xl p-4 space-y-3.5 text-xs">
                <div class="w-10 h-1 bg-current opacity-25 rounded-full mx-auto"></div>
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm">Encuentra una reserva</span>
                  <button id="close-sheet-btn" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="font-semibold inline-flex items-center gap-2">${ic('users', 'w-4 h-4')}<span>Comensales</span></span>
                  <div class="flex items-center gap-3">
                    <button id="dec-g" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('minus', 'w-3.5 h-3.5')}</button>
                    <span class="font-bold text-sm w-4 text-center">${state.guests}</span>
                    <button id="inc-g" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('plus', 'w-3.5 h-3.5')}</button>
                  </div>
                </div>
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="font-semibold inline-flex items-center gap-1.5">${ic('calendar', 'w-4 h-4')}<span>${state.dateLabel}</span></span>
                    <button id="toggle-cal-btn" class="font-semibold underline">
                      ${state.showFullCalendar ? 'Vista semanal' : 'Calendario mensual'}
                    </button>
                  </div>
                  <div class="grid grid-cols-7 gap-1 text-center lg-subtle font-medium">
                    <span>Dom</span><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span>
                  </div>
                  <div class="grid grid-cols-7 gap-1 text-center">
                    ${(state.showFullCalendar
                      ? [29,30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]
                      : [29,30,1,2,3,4,5]
                    ).map(d => `
                      <button data-day="${d}" class="day-pill py-1.5 rounded-full font-semibold ${state.selectedDay === d ? 'lg-pill-active' : 'lg-fab'}">${d}</button>
                    `).join('')}
                  </div>
                </div>
                <button id="apply-sheet-btn" class="w-full py-2.5 rounded-full lg-pill-active font-semibold">
                  Aplicar · ${state.guests} ${state.guests === 1 ? 'comensal' : 'comensales'}
                </button>
              </div>
            </div>
          ` : ''}
        `;

        document.getElementById('back-home')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('explore-more-btn')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('detail-quote-ride')?.addEventListener('click', () => {
          state.quickTaxiSheet = true;
          setScreen('home');
        });
        document.getElementById('open-sheet-btn')?.addEventListener('click', () => { state.showDateModal = true; renderAfterPhone(); });
        document.getElementById('close-sheet-btn')?.addEventListener('click', () => { state.showDateModal = false; renderAfterPhone(); });
        document.getElementById('apply-sheet-btn')?.addEventListener('click', () => { state.showDateModal = false; renderAfterPhone(); });
        document.getElementById('dec-g')?.addEventListener('click', () => { if (state.guests > 1) state.guests--; renderAfterPhone(); });
        document.getElementById('inc-g')?.addEventListener('click', () => { if (state.guests < 10) state.guests++; renderAfterPhone(); });
        document.getElementById('toggle-cal-btn')?.addEventListener('click', () => { state.showFullCalendar = !state.showFullCalendar; renderAfterPhone(); });
        box.querySelectorAll('.day-pill').forEach(b => {
          b.addEventListener('click', () => {
            const d = Number(b.dataset.day);
            state.selectedDay = d;
            state.dateLabel = d === 29 ? 'Hoy, 29 nov' : (d === 30 ? 'Lun, 30 nov' : `${d} dic`);
            renderAfterPhone();
          });
        });
        box.querySelectorAll('.pick-detail-slot').forEach(b => {
          b.addEventListener('click', () => {
            state.restaurant = activeRest.name;
            state.paymentVariant = activeRest.variant;
            state.timeSlot = b.dataset.slot;
            openCheckout('detalle-restaurante');
          });
        });
        const dScroll = document.getElementById('detail-scroll');
        dScroll?.addEventListener('scroll', () => {
          const st = dScroll.scrollTop;
          const nextTab = st > 235 ? 'soporte' : (st > 140 ? 'info' : 'reservas');
          if (nextTab !== state.detailTab) {
            state.detailTab = nextTab;
            box.querySelectorAll('.dtab-btn').forEach(btn => {
              const active = btn.dataset.dtab === nextTab;
              btn.className = `dtab-btn py-1 rounded-full font-semibold transition ${active ? 'lg-pill-active' : 'lg-muted'}`;
            });
          }
        });
        box.querySelectorAll('.dtab-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.detailTab = btn.dataset.dtab;
            const targetId = state.detailTab === 'reservas' ? 'sec-reservas' : (state.detailTab === 'info' ? 'sec-info' : 'sec-soporte');
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          });
        });

      } else if (state.screen === 'checkout') {
        // SCREEN 4: FLOATING LIQUID GLASS CHECKOUT -> FLOATING TAXI FLOW -> FLOATING UNIFIED PASS
        const activeRest = getActiveRest();
        const isPrepay = state.paymentVariant === 'prepay';
        const prepayTotal = state.guests * state.prepayPerGuest;
        const holdTotal = state.guests * state.holdPerGuest;
        const kitchenLine = buildKitchenPreview();
        const suggestedPickup = getPickupSuggestion(state.timeSlot, activeRest.etaMin);
        const baseFare = activeRest.taxiFare;
        const chosenTierObj = TAXI_TIERS.find(t => t.id === state.selectedTaxiTier) || TAXI_TIERS[0];
        const chosenFare = Math.round(baseFare * chosenTierObj.mult);
        const totalTaxiFare = state.includeReturnTaxi ? Math.round(chosenFare * 1.85) : chosenFare;

        // STEP 4B: FLOATING POST-RESERVATION TAXI FLOW
        if (state.checkoutStep === 'taxi_offer') {
          box.innerHTML = `
            <div class="px-3 pt-3 pb-1 shrink-0 z-10">
              <div class="lg-float-island rounded-2xl px-3 py-2 flex items-center justify-between text-xs">
                <button id="back-to-form" class="w-8 h-8 rounded-full lg-fab flex items-center justify-center">${ic('arrowLeft', 'w-4 h-4')}</button>
                <span class="font-bold">Traslado opcional a tu mesa</span>
                <span class="lg-pill px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1">
                  ${ic('check', 'w-3.5 h-3.5')}<span>Mesa lista</span>
                </span>
              </div>
            </div>

            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-32 space-y-3 text-xs">
              <div class="lg-emerald rounded-2xl p-3 flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('check', 'w-4 h-4')}</span>
                <div>
                  <div class="font-bold">Mesa confirmada en ${isPrepay ? 'Cello at Banyan Tree' : state.restaurant}</div>
                  <div class="opacity-90">${state.dateLabel} · ${state.timeSlot} · ${state.guests} personas</div>
                </div>
              </div>

              <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                <div class="flex items-start gap-2.5">
                  <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('taxi', 'w-4 h-4')}</span>
                  <div>
                    <div class="font-bold text-sm">¿Pedir o programar un taxi?</div>
                    <p class="lg-muted mt-0.5">Llega puntual sin preocuparte por estacionamiento.</p>
                  </div>
                </div>

                <div class="lg-float-card p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                  <button data-tmode="scheduled" class="tmode-btn py-1.5 px-2 rounded-full font-semibold inline-flex items-center justify-center gap-1 transition ${state.taxiTimingMode === 'scheduled' ? 'lg-pill-active' : 'lg-muted'}">
                    ${ic('clock', 'w-3.5 h-3.5')}<span>Recogida ${suggestedPickup}</span>
                  </button>
                  <button data-tmode="now" class="tmode-btn py-1.5 px-2 rounded-full font-semibold inline-flex items-center justify-center gap-1 transition ${state.taxiTimingMode === 'now' ? 'lg-pill-active' : 'lg-muted'}">
                    ${ic('taxi', 'w-3.5 h-3.5')}<span>Salir ahora (3 min)</span>
                  </button>
                </div>

                <div class="space-y-2">
                  ${TAXI_TIERS.map(tier => {
                    const fare = Math.round(baseFare * tier.mult);
                    const sel = state.selectedTaxiTier === tier.id;
                    return `
                      <button data-tier="${tier.id}" class="tier-btn w-full p-2.5 rounded-2xl flex items-center justify-between text-left hover-lift transition ${sel ? 'lg-pill-active' : 'lg-fab'}">
                        <div class="flex items-center gap-2.5">
                          <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic(tier.icon, 'w-4 h-4')}</span>
                          <div>
                            <div class="font-bold">${tier.name}</div>
                            <div class="opacity-80">${tier.desc}</div>
                          </div>
                        </div>
                        <span class="font-mono font-bold">MXN ${fare}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="lg-fab rounded-2xl p-2.5 flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('refresh', 'w-4 h-4')}</span>
                    <div>
                      <div class="font-semibold">Incluir taxi de regreso (-15 %)</div>
                      <div class="lg-muted">Al concluir tu estancia (~2 h 30 min)</div>
                    </div>
                  </div>
                  <button type="button" id="toggle-return-taxi" class="hx-check ${state.includeReturnTaxi ? 'is-on' : ''}" role="checkbox" aria-checked="${state.includeReturnTaxi}" aria-label="Incluir taxi de regreso">${state.includeReturnTaxi ? ic('check','w-3.5 h-3.5') : ''}</button>
                </div>
              </div>
            </div>

            <!-- DETACHED FLOATING ACTION ISLAND -->
            <div class="absolute bottom-3 inset-x-3.5 z-10 lg-float-island rounded-3xl p-2.5 space-y-1.5 text-xs">
              <button id="accept-taxi-btn" class="w-full py-2.5 rounded-full lg-pill-active font-bold inline-flex items-center justify-center gap-2 active:scale-95 transition">
                ${ic('taxi', 'w-4 h-4')}
                <span>${state.taxiTimingMode === 'now' ? 'Pedir Taxi ahora' : `Programar ${chosenTierObj.name}`} · MXN ${totalTaxiFare}</span>
              </button>
              <button id="skip-taxi-btn" class="w-full py-2 rounded-full lg-fab font-semibold inline-flex items-center justify-center gap-1.5">
                <span>Llegaré por mi cuenta · Omitir</span>
                ${ic('arrowRight', 'w-3.5 h-3.5')}
              </button>
            </div>
          `;

          document.getElementById('back-to-form')?.addEventListener('click', () => { state.checkoutStep = 'form'; renderAfterPhone(); });
          box.querySelectorAll('.tmode-btn').forEach(b => {
            b.addEventListener('click', () => { state.taxiTimingMode = b.dataset.tmode; renderAfterPhone(); });
          });
          box.querySelectorAll('.tier-btn').forEach(b => {
            b.addEventListener('click', () => { state.selectedTaxiTier = b.dataset.tier; renderAfterPhone(); });
          });
          document.getElementById('toggle-return-taxi')?.addEventListener('click', () => {
            state.includeReturnTaxi = !state.includeReturnTaxi;
            renderAfterPhone();
          });
          const persistPass = async (decision) => {
            const explorerAcc = currentAccount();
            if (!explorerAcc) {
              state.intent = 'Reservar mesa en ' + (isPrepay ? 'Cello at Banyan Tree' : state.restaurant);
              beginCheckoutIntent('mesa');
              state.authIntent = 'explorer'; state.authTab = 'register';
              setScreen('auth');
              return;
            }
            if (!state.checkoutPassFolios.length) {
              const items = [{
                name: isPrepay ? 'Cello at Banyan Tree' : state.restaurant,
                type: 'Restaurantes', categoryId: 'mesas-clubes', categoryTitle: 'Mesas y Clubes',
                reportPrice: isPrepay ? prepayTotal : 0, commissionPct: 0, unit: 'por mesa',
                schedule: state.dateLabel + ' · ' + state.timeSlot + ' · ' + state.guests + ' pers.'
              }];
              if (decision === 'added') items.push({
                name: chosenTierObj.name, type: 'HYPE GO', categoryId: 'movilidad', categoryTitle: 'HYPE TAXI',
                reportPrice: totalTaxiFare, commissionPct: 0, unit: 'por viaje',
                schedule: (state.taxiTimingMode === 'now' ? 'Salir ahora' : 'Recogida ' + suggestedPickup) + (state.includeReturnTaxi ? ' · regreso incluido' : '')
              });
              const created = H.createCheckoutPasses(state.partnerRegistry, explorerAcc.id, items,
                { paymentMethod: state.checkoutPayMethod });
              if (created.ok) {
                state.checkoutPassFolios = created.passes.map(pass => pass.folio);
                savePartnerRegistry();
              }
            }
            state.taxiDecision = decision;
            state.checkoutStep = 'final_pass';
            state.firebaseFolio = 'Sincronizando con Firebase...';
            renderAfterPhone();
            window.trackUXEvent?.('ux_post_booking_taxi', {
              decision,
              restaurant: isPrepay ? 'Cello at Banyan Tree' : state.restaurant,
              payment_variant: state.paymentVariant,
              guests: state.guests,
              allergy_scope: state.allergyScope,
              taxi_tier: decision === 'added' ? chosenTierObj.id : 'none',
              include_return: decision === 'added' ? state.includeReturnTaxi : false
            });
            if (window.saveReservationToFirebase) {
              const res = await window.saveReservationToFirebase({
                restaurant: isPrepay ? 'Cello at Banyan Tree' : state.restaurant,
                date: state.dateLabel,
                timeSlot: state.timeSlot,
                guests: state.guests,
                paymentVariant: state.paymentVariant,
                paidTodayMXN: isPrepay ? prepayTotal : 0,
                kitchenAllergyNote: kitchenLine,
                taxiDecision: decision,
                taxiTier: decision === 'added' ? chosenTierObj.name : null,
                taxiFareMXN: decision === 'added' ? totalTaxiFare : 0
              });
              state.firebaseFolio = res.ok ? `RTDB ${res.id}` : `Folio ${res.id}`;
              renderAfterPhone();
            }
          };

          document.getElementById('accept-taxi-btn')?.addEventListener('click', () => persistPass('added'));
          document.getElementById('skip-taxi-btn')?.addEventListener('click', () => persistPass('skipped'));
          return;
        }

        // STEP 4C: FLOATING UNIFIED PASS
        if (state.checkoutStep === 'final_pass') {
          box.innerHTML = `
            <div class="flex-1 overflow-y-auto px-4 pt-6 pb-24 space-y-3.5 text-xs flex flex-col justify-center">
              <div class="text-center space-y-1.5">
                <div class="w-12 h-12 rounded-2xl lg-emerald mx-auto flex items-center justify-center">${ic('check', 'w-6 h-6')}</div>
                <div class="text-base font-bold">Pase Unificado de Salida</div>
                <div class="lg-muted">${isPrepay ? 'Cello at Banyan Tree' : state.restaurant} · ${state.dateLabel}</div>
                ${state.firebaseFolio ? `<div class="inline-block lg-pill px-2.5 py-0.5 rounded-full font-mono text-xs">${state.firebaseFolio}</div>` : ''}
              </div>

              <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
                <div class="flex items-center gap-2 font-bold">
                  <span class="w-7 h-7 rounded-lg lg-icon-orb flex items-center justify-center">${ic('utensils', 'w-3.5 h-3.5')}</span>
                  <span>Mesa Confirmada (${state.timeSlot} · ${state.guests} pers.)</span>
                </div>
                <div class="flex justify-between">
                  <span class="lg-muted">Cobrado hoy en mesa:</span>
                  <strong>${isPrepay ? `MXN ${prepayTotal}.00 (100 % abonado)` : 'MXN 0.00'}</strong>
                </div>
                <div class="pt-1.5 border-t border-white/25 flex items-start gap-1.5">
                  ${ic('leaf', 'w-3.5 h-3.5 mt-0.5')}
                  <span><strong>Cocina:</strong> ${kitchenLine}</span>
                </div>
              </div>

              ${state.taxiDecision === 'added' ? `
                <div class="lg-emerald rounded-2xl p-3.5 space-y-1.5">
                  <div class="flex items-center justify-between">
                    <span class="font-bold inline-flex items-center gap-2">${ic(chosenTierObj.icon, 'w-4 h-4')}<span>${chosenTierObj.name} ${state.taxiTimingMode === 'now' ? 'en camino' : 'programado'}</span></span>
                    <span class="font-mono font-bold">MXN ${totalTaxiFare}</span>
                  </div>
                  <div>
                    ${state.taxiTimingMode === 'now'
                      ? 'Conductor asignado a 3 min de Hotel Princess.'
                      : `Recogida automática a las <strong>${suggestedPickup}</strong>${state.includeReturnTaxi ? ' + Regreso incluido' : ''}.`}
                  </div>
                </div>
              ` : `
                <div class="lg-float-card rounded-2xl p-3 flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center">${ic('taxi', 'w-4 h-4')}</span>
                    <div>
                      <div class="font-semibold">Sin taxi asignado</div>
                      <div class="lg-muted">Solicítalo en 1 toque cuando gustes</div>
                    </div>
                  </div>
                  <button id="reopen-taxi-offer" class="lg-pill-active px-3 py-1.5 rounded-full font-semibold">Pedir Taxi</button>
                </div>
              `}
              ${(() => {
                const acc = currentAccount();
                const myPasses = acc ? acc.passes.filter(pass => state.checkoutPassFolios.includes(pass.folio)) : [];
                return myPasses.length ? `
                  <div class="space-y-3">
                    <div class="font-bold text-center">Tus pases QR en HYPE WALLET · uno por servicio</div>
                    ${myPasses.map(pass => passCardHtml(pass)).join('')}
                    <button id="go-wallet-from-pass" class="w-full py-3 rounded-full lg-pill-active font-bold">Ver en HYPE WALLET</button>
                  </div>` : '';
              })()}
            </div>

            <!-- Floating Bottom Action Capsules -->
            <div class="absolute bottom-3 inset-x-4 z-10 grid grid-cols-2 gap-2 text-xs">
              <button id="go-map-from-pass" class="py-2.5 rounded-full lg-float-island font-semibold inline-flex items-center justify-center gap-1.5">
                ${ic('pin', 'w-3.5 h-3.5')}<span>Ver en Mapa</span>
              </button>
              <button id="reset-checkout" class="py-2.5 rounded-full lg-pill-active font-semibold inline-flex items-center justify-center gap-1.5">
                ${ic('refresh', 'w-3.5 h-3.5')}<span>Editar flujo</span>
              </button>
            </div>
          `;
          renderQrCodes(box);
          document.getElementById('go-wallet-from-pass')?.addEventListener('click', () => {
            state.walletOpen = true; state.homeNav = 'HYPE WALLET'; setScreen('home');
          });
          document.getElementById('reopen-taxi-offer')?.addEventListener('click', () => { state.checkoutStep = 'taxi_offer'; renderAfterPhone(); });
          document.getElementById('go-map-from-pass')?.addEventListener('click', () => setScreen('home'));
          document.getElementById('reset-checkout')?.addEventListener('click', () => {
            state.checkoutPassFolios = [];
            state.checkoutStep = 'form';
            state.timerSec = 290;
            state.timerExpired = false;
            renderAfterPhone();
          });
          return;
        }

        // STEP 4A: SPATIAL FLOATING CHECKOUT
        box.innerHTML = `
          <!-- FLOATING TOP ISLAND WITH VARIANT CAPSULES -->
          <div class="px-3 pt-3 pb-1 shrink-0 z-10">
            <div class="lg-float-island rounded-2xl p-2.5 space-y-2 text-xs">
              <div class="flex items-center justify-between">
                <button id="chk-back" class="w-8 h-8 rounded-full lg-fab flex items-center justify-center">${ic('arrowLeft', 'w-4 h-4')}</button>
                <span class="font-bold">Confirmar reservación</span>
                <div class="flex items-center gap-1.5">
                  <button id="jump-taxi-step" class="lg-fab px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1" title="Ver paso opcional de Taxi">
                    ${ic('taxi', 'w-3.5 h-3.5')}<span>Taxi</span>
                  </button>
                  <button id="sim-expire" class="lg-fab px-2 py-1 rounded-full font-mono" title="Simular expiración 0:00">0:00</button>
                </div>
              </div>
              <div class="lg-float-card p-1 rounded-full grid grid-cols-2 gap-1">
                <button data-pvar="hold" class="pvar-btn py-1 px-2 rounded-full font-semibold inline-flex items-center justify-center gap-1.5 transition ${!isPrepay ? 'lg-pill-active' : 'lg-muted'}">
                  ${ic('shield', 'w-3.5 h-3.5')}<span>A: Garantía MXN 0</span>
                </button>
                <button data-pvar="prepay" class="pvar-btn py-1 px-2 rounded-full font-semibold inline-flex items-center justify-center gap-1.5 transition ${isPrepay ? 'lg-pill-active' : 'lg-muted'}">
                  ${ic('card', 'w-3.5 h-3.5')}<span>B: Prepago consumo</span>
                </button>
              </div>
            </div>
          </div>

          <!-- SCROLLABLE FLOATING CARDS (Clears Floating Payment Island at bottom) -->
          <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-36 space-y-3 text-xs">
            <!-- Floating Summary Card -->
            <div class="lg-float-card rounded-2xl p-3 space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div class="space-y-0.5">
                  <div class="font-bold text-sm">${isPrepay ? 'Cello at Banyan Tree' : state.restaurant}</div>
                  <div class="lg-muted flex items-center gap-1.5">${ic('calendar', 'w-3.5 h-3.5')}<span>${state.dateLabel} a las <strong>${state.timeSlot}</strong></span></div>
                  <div class="lg-muted flex items-center gap-1.5">${ic('users', 'w-3.5 h-3.5')}<span>${state.guests} ${state.guests === 1 ? 'comensal' : 'comensales'} · Mesa estándar</span></div>
                </div>
                <button id="toggle-inline-edit" class="lg-fab px-3 py-1 rounded-full font-semibold shrink-0">
                  ${state.editingSlot ? 'Listo' : 'Cambiar'}
                </button>
              </div>

              ${state.editingSlot ? `
                <div class="pt-2 border-t border-white/25 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="font-medium">Comensales:</span>
                    <div class="flex items-center gap-2">
                      <button id="chk-dec-g" class="w-6 h-6 rounded-full lg-fab flex items-center justify-center">${ic('minus', 'w-3 h-3')}</button>
                      <span class="font-bold">${state.guests}</span>
                      <button id="chk-inc-g" class="w-6 h-6 rounded-full lg-fab flex items-center justify-center">${ic('plus', 'w-3 h-3')}</button>
                    </div>
                  </div>
                  <div class="flex gap-1.5">
                    ${['9:30 p. m.', '11:00 p. m.', '11:15 p. m.'].map(t => `
                      <button data-ts="${t}" class="chk-slot flex-1 py-1 rounded-full font-semibold ${state.timeSlot === t ? 'lg-pill-active' : 'lg-fab'}">${t}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Floating Financial Policy Card -->
            ${!isPrepay ? `
              <div class="lg-emerald rounded-2xl p-3.5 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-bold inline-flex items-center gap-1.5">${ic('shield', 'w-4 h-4')}<span>Garantía sin cobro hoy</span></span>
                  <button id="open-help-btn" class="font-semibold underline inline-flex items-center gap-1">${ic('help', 'w-3.5 h-3.5')}<span>Detalle</span></button>
                </div>
                <div class="flex justify-between"><span>Cobro hoy:</span><strong class="font-mono">MXN 0.00</strong></div>
                <div class="flex justify-between"><span>Cancelación gratis:</span><strong>Hasta 24 h antes</strong></div>
                <div class="opacity-90 pt-1 border-t border-current/15">
                  Solo ante inasistencia aplica <strong>MXN ${state.holdPerGuest} / persona</strong> (Total: <strong>MXN ${holdTotal}</strong>).
                </div>
              </div>
            ` : `
              <div class="lg-indigo rounded-2xl p-3.5 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-bold inline-flex items-center gap-1.5">${ic('card', 'w-4 h-4')}<span>Prepago 100 % abonado al consumo</span></span>
                  <button id="open-help-btn" class="font-semibold underline inline-flex items-center gap-1">${ic('help', 'w-3.5 h-3.5')}<span>Detalle</span></button>
                </div>
                <div class="lg-float-card rounded-xl p-2.5 space-y-1">
                  <div class="flex justify-between"><span>Prepago (MXN ${state.prepayPerGuest} × ${state.guests}):</span><strong class="font-mono">MXN ${prepayTotal}.00</strong></div>
                  <div class="flex justify-between font-semibold"><span>Saldo a favor en tu mesa:</span><span class="font-mono">-MXN ${prepayTotal}.00 (100 %)</span></div>
                </div>
                <div class="flex items-start gap-2 pt-1 border-t border-current/15">
                  <button type="button" id="prepay-ack" class="hx-check ${state.prepayAccepted ? 'is-on' : ''}" role="checkbox" aria-checked="${state.prepayAccepted}" aria-label="Aceptar prepago">${state.prepayAccepted ? ic('check','w-3.5 h-3.5') : ''}</button>
                  <span class="font-medium">Acepto el prepago hoy de <strong>MXN ${prepayTotal}.00</strong> acreditable a mi consumo.</span>
                </div>
              </div>
            `}

            <!-- Floating Default Allergies + Scope Verification Card -->
            <div class="lg-float-card rounded-2xl p-3.5 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-bold inline-flex items-center gap-1.5">${ic('leaf', 'w-4 h-4')}<span>Alergias (Por defecto)</span></span>
                <button id="edit-prof-link" class="font-semibold underline">Editar perfil</button>
              </div>
              <div class="lg-float-card p-1 rounded-full grid grid-cols-3 gap-1 text-center">
                <button data-scope="owner_only" class="scope-btn py-1 px-1 rounded-full font-semibold transition ${state.allergyScope === 'owner_only' ? 'lg-pill-active' : 'lg-muted'}">Solo a mí</button>
                <button data-scope="owner_and_guests" class="scope-btn py-1 px-1 rounded-full font-semibold transition ${state.allergyScope === 'owner_and_guests' ? 'lg-pill-active' : 'lg-muted'}">Mías + Inv.</button>
                <button data-scope="guests_only" class="scope-btn py-1 px-1 rounded-full font-semibold transition ${state.allergyScope === 'guests_only' ? 'lg-pill-active' : 'lg-muted'}">Solo Inv.</button>
              </div>

              ${state.allergyScope !== 'guests_only' ? `
                <div class="flex flex-wrap gap-1.5">
                  ${state.profileAllergies.map(alg => {
                    const checked = state.checkedBookingProfileAllergies.includes(alg);
                    return `
                      <button data-bkalg="${alg}" class="bk-alg-btn px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1 transition ${checked ? 'lg-pill-active' : 'lg-fab opacity-65'}">
                        ${ic(checked ? 'check' : 'plus', 'w-3 h-3')}<span>${alg} (Pedro)</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : '<div class="lg-muted">Alergias del titular omitidas solo en esta reserva.</div>'}

              ${state.allergyScope !== 'owner_only' ? (
                state.guests > 1 ? `
                  <div class="space-y-1.5 pt-1.5 border-t border-white/25">
                    <div class="lg-muted">Alergias de tus <strong>${state.guests - 1} ${state.guests - 1 === 1 ? 'invitado' : 'invitados'}</strong>:</div>
                    <div class="flex flex-wrap gap-1.5">
                      ${GUEST_ALLERGY_OPTIONS.map(galg => {
                        const active = state.guestAllergies.includes(galg);
                        return `
                          <button data-galg="${galg}" class="g-alg-btn px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1 transition ${active ? 'lg-pill-active' : 'lg-fab'}">
                            ${ic(active ? 'check' : 'plus', 'w-3 h-3')}<span>${galg}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                ` : `
                  <div class="flex items-center justify-between pt-1">
                    <span class="lg-muted">Mesa de 1 persona.</span>
                    <button id="add-guest-quick" class="font-bold underline">+ Añadir invitado</button>
                  </div>
                `
              ) : ''}

              <div class="lg-pill rounded-xl p-2 flex items-start gap-1.5">
                ${ic('utensils', 'w-3.5 h-3.5 mt-0.5')}
                <span><strong>Cocina:</strong> ${kitchenLine}</span>
              </div>
            </div>

            <div class="lg-float-card rounded-2xl p-3.5 space-y-2.5">
              <div class="font-bold">¿Cómo quieres pagar?</div>
              <div class="grid grid-cols-2 gap-2">
                <button data-chk-pay="efectivo" aria-pressed="${state.checkoutPayMethod === 'efectivo'}" class="chk-pay-btn py-3 rounded-2xl font-bold inline-flex items-center justify-center gap-2 ${state.checkoutPayMethod === 'efectivo' ? 'lg-pill-active' : 'lg-fab'}">${ic('wallet', 'w-4 h-4')}Efectivo</button>
                <button data-chk-pay="tarjeta" aria-pressed="${state.checkoutPayMethod === 'tarjeta'}" class="chk-pay-btn py-3 rounded-2xl font-bold inline-flex items-center justify-center gap-2 ${state.checkoutPayMethod === 'tarjeta' ? 'lg-pill-active' : 'lg-fab'}">${ic('card', 'w-4 h-4')}Tarjeta</button>
              </div>
              <div class="lg-muted">${state.checkoutPayMethod === 'efectivo' ? 'Pagas en efectivo al llegar.' : 'Pago simulado en el prototipo, sin datos reales de tarjeta.'} Tu pase QR quedará en HYPE WALLET.</div>
            </div>

            <!-- Floating Scannable Rules Card -->
            <div class="lg-float-card rounded-2xl p-3 space-y-2">
              <div class="font-semibold">Reglas clave y movilidad</div>
              <div class="grid grid-cols-2 gap-1.5">
                <div class="lg-pill p-2 rounded-xl flex items-center gap-1.5">${ic('clock', 'w-3.5 h-3.5')}<span><strong>15 min</strong> tolerancia</span></div>
                <div class="lg-pill p-2 rounded-xl flex items-center gap-1.5">${ic('calendar', 'w-3.5 h-3.5')}<span><strong>2 h 30 m</strong> estancia</span></div>
                <div class="lg-pill p-2 rounded-xl flex items-center gap-1.5">${ic('sparkles', 'w-3.5 h-3.5')}<span><strong>Casual</strong> formal</span></div>
                <div class="lg-pill p-2 rounded-xl flex items-center gap-1.5">${ic('taxi', 'w-3.5 h-3.5')}<span><strong>Paso 2:</strong> Taxi</span></div>
              </div>
            </div>
          </div>

          <!-- DETACHED FLOATING PAYMENT & TIMER ISLAND AT BOTTOM -->
          <div class="absolute bottom-2.5 inset-x-3 z-10 lg-float-island rounded-3xl p-3 space-y-2 text-xs">
            ${state.timerExpired ? `
              <div class="space-y-2">
                <div class="font-bold flex items-center gap-1.5">${ic('clock', 'w-4 h-4')}<span>Bloqueo expirado — Tus datos siguen intactos</span></div>
                <div class="flex gap-1.5">
                  <button id="recover-same" class="flex-1 py-2 rounded-full lg-pill-active font-semibold">Revalidar ${state.timeSlot}</button>
                  <button id="recover-next" class="py-2 px-3 rounded-full lg-fab font-semibold">11:15 p. m.</button>
                </div>
              </div>
            ` : `
              <div class="flex items-center justify-between px-1">
                <span class="lg-muted inline-flex items-center gap-1.5">${ic('clock', 'w-3.5 h-3.5')}<span>Mesa bloqueada <strong id="live-timer-val" class="font-mono">${fmtTime(state.timerSec)}</strong></span></span>
                <div class="flex items-center gap-2">
                  <span class="font-medium inline-flex items-center gap-1">${ic('wallet', 'w-3.5 h-3.5')}<span>Visa ••4242</span></span>
                  <button id="extend-timer" class="font-semibold underline">+2 min</button>
                </div>
              </div>
              <button id="confirm-booking-btn" ${isPrepay && !state.prepayAccepted ? 'disabled' : ''} class="w-full py-2.5 px-4 rounded-full font-bold flex items-center justify-between transition ${isPrepay && !state.prepayAccepted ? 'opacity-40 cursor-not-allowed lg-pill' : 'lg-pill-active active:scale-95'}">
                <span>${isPrepay ? `Pagar MXN ${prepayTotal} y ver opción Taxi` : 'Confirmar (MXN 0) y ver opción Taxi'}</span>
                ${ic('arrowRight', 'w-4 h-4')}
              </button>
            `}
          </div>

          <!-- DETACHED FLOATING MICRO-HELP SHEET -->
          ${state.showHelpSheet ? `
            <div class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs z-20 flex flex-col justify-end p-2.5">
              <div class="lg-float-island rounded-3xl p-4 space-y-2.5 text-xs">
                <div class="flex justify-between items-center">
                  <span class="font-bold text-sm">${isPrepay ? '¿Cómo se abona mi prepago?' : '¿Cómo funciona la garantía?'}</span>
                  <button id="close-help-btn" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="space-y-1.5">
                  ${isPrepay
                    ? `<div>1. Se cobra hoy MXN ${prepayTotal} y se descuenta al 100 % de tu cuenta final en el restaurante.</div><div>2. Reembolso íntegro cancelando hasta 24 h antes.</div>`
                    : `<div>1. Hoy pagas MXN 0; tu tarjeta solo respalda tu asistencia.</div><div>2. Cancelación gratuita hasta 24 h antes.</div>`}
                  <div>3. En el siguiente paso podrás pedir o programar un taxi opcional hacia el local.</div>
                </div>
                <button id="ok-help-btn" class="w-full py-2 rounded-full lg-pill-active font-semibold">Entendido</button>
              </div>
            </div>
          ` : ''}
        `;

        document.getElementById('chk-back')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('edit-prof-link')?.addEventListener('click', () => setScreen('account'));
        document.getElementById('jump-taxi-step')?.addEventListener('click', () => { state.checkoutStep = 'taxi_offer'; renderAfterPhone(); });
        box.querySelectorAll('.pvar-btn').forEach(b => {
          b.addEventListener('click', () => { state.paymentVariant = b.dataset.pvar; renderAfterPhone(); });
        });
        document.getElementById('prepay-ack')?.addEventListener('click', () => { state.prepayAccepted = !state.prepayAccepted; renderAfterPhone(); });
        box.querySelectorAll('.scope-btn').forEach(b => {
          b.addEventListener('click', () => {
            state.allergyScope = b.dataset.scope;
            if (state.allergyScope !== 'guests_only' && state.checkedBookingProfileAllergies.length === 0) {
              state.checkedBookingProfileAllergies = [...state.profileAllergies];
            }
            renderAfterPhone();
          });
        });
        box.querySelectorAll('.bk-alg-btn').forEach(b => {
          b.addEventListener('click', () => {
            const alg = b.dataset.bkalg;
            if (state.checkedBookingProfileAllergies.includes(alg)) {
              state.checkedBookingProfileAllergies = state.checkedBookingProfileAllergies.filter(x => x !== alg);
            } else {
              state.checkedBookingProfileAllergies.push(alg);
            }
            renderAfterPhone();
          });
        });
        box.querySelectorAll('.g-alg-btn').forEach(b => {
          b.addEventListener('click', () => {
            const galg = b.dataset.galg;
            if (state.guestAllergies.includes(galg)) {
              state.guestAllergies = state.guestAllergies.filter(x => x !== galg);
            } else {
              state.guestAllergies.push(galg);
            }
            renderAfterPhone();
          });
        });
        document.getElementById('add-guest-quick')?.addEventListener('click', () => { state.guests = 2; renderAfterPhone(); });
        document.getElementById('toggle-inline-edit')?.addEventListener('click', () => { state.editingSlot = !state.editingSlot; renderAfterPhone(); });
        document.getElementById('chk-dec-g')?.addEventListener('click', () => { if (state.guests > 1) state.guests--; renderAfterPhone(); });
        document.getElementById('chk-inc-g')?.addEventListener('click', () => { if (state.guests < 10) state.guests++; renderAfterPhone(); });
        box.querySelectorAll('.chk-slot').forEach(b => {
          b.addEventListener('click', () => { state.timeSlot = b.dataset.ts; renderAfterPhone(); });
        });
        document.getElementById('open-help-btn')?.addEventListener('click', () => { state.showHelpSheet = true; renderAfterPhone(); });
        document.getElementById('close-help-btn')?.addEventListener('click', () => { state.showHelpSheet = false; renderAfterPhone(); });
        document.getElementById('ok-help-btn')?.addEventListener('click', () => { state.showHelpSheet = false; renderAfterPhone(); });
        document.getElementById('extend-timer')?.addEventListener('click', () => { state.timerSec += 120; renderAfterPhone(); });
        document.getElementById('sim-expire')?.addEventListener('click', () => { state.timerExpired = true; renderAfterPhone(); });
        document.getElementById('recover-same')?.addEventListener('click', () => { state.timerExpired = false; state.timerSec = 300; renderAfterPhone(); });
        document.getElementById('recover-next')?.addEventListener('click', () => { state.timeSlot = '11:15 p. m.'; state.timerExpired = false; state.timerSec = 300; renderAfterPhone(); });
        box.querySelectorAll('.chk-pay-btn').forEach(b => b.addEventListener('click', () => {
          state.checkoutPayMethod = b.dataset.chkPay; renderAfterPhone();
        }));
        document.getElementById('confirm-booking-btn')?.addEventListener('click', () => {
          if (isPrepay && !state.prepayAccepted) return;
          if (!currentAccount()) {
            state.intent = 'Reservar mesa en ' + (isPrepay ? 'Cello at Banyan Tree' : state.restaurant) + ' · ' + state.dateLabel + ' ' + state.timeSlot;
            beginCheckoutIntent('mesa');
            state.authIntent = 'explorer'; state.authTab = 'register';
            setScreen('auth');
            return;
          }
          state.checkoutPassFolios = [];
          state.checkoutStep = 'taxi_offer';
          renderAfterPhone();
        });
      } else {
        // Ruta desconocida: nunca usar checkout como respaldo.
        clearCheckoutIntent();
        box.innerHTML = `
          <div class="flex-1 overflow-y-auto px-3.5 pt-8 pb-36 space-y-3.5 text-xs">
            <div class="lg-float-card rounded-3xl p-5 space-y-3 text-center">
              <div class="font-bold text-sm">Esta sección no está disponible</div>
              <div class="lg-muted">Vuelve al mapa para seguir explorando Acapulco.</div>
              <button type="button" id="unknown-route-home" class="w-full py-3 rounded-full lg-pill-active font-bold">Volver a Explorar</button>
            </div>
          </div>`;
        document.getElementById('unknown-route-home')?.addEventListener('click', () => setScreen('home'));
      }
    }

    // ================= HOME FLUJO UNIFICADO (Mapa → Registro → Liberado → Cuenta) =================
    function auraCardHtml(hasSession) {
      const caps = hasSession
        ? ['Mostrarte restaurantes, bares, embarcaciones, experiencias y hoteles disponibles.',
           'Armar tu plan según personas y fecha.',
           'Ayudarte a reservar y pedir taxi; tu pase QR vive en HYPE WALLET.']
        : ['Mostrarte restaurantes, bares, embarcaciones, experiencias y hoteles disponibles en el mapa.',
           'Armar tu plan y conservarlo mientras creas tu cuenta.',
           'Con tu cuenta, ayudarte a reservar y pedir taxi.'];
      return `
        <div class="lg-float-island rounded-3xl p-4 space-y-2.5 pointer-events-auto relative">
          <button id="aura-close" class="absolute top-2 right-2 w-9 h-9 rounded-full lg-fab flex items-center justify-center" aria-label="Cerrar chat de Aura">${ic('close', 'w-4 h-4')}</button>
          <div class="font-bold text-base pr-10">Hola, soy Aura.</div>
          <p class="lg-muted">Soy tu concierge de Hype Xperience en Acapulco. Esto puedo hacer por ti:</p>
          <ul class="space-y-1.5">${caps.map(c => `<li class="flex gap-2"><span class="shrink-0">${ic('check', 'w-4 h-4')}</span><span>${c}</span></li>`).join('')}</ul>
          ${state.auraMessages.slice(-4).map(m => `<div class="${m.from === 'aura' ? 'lg-float-card' : 'lg-pill-active'} rounded-2xl px-3 py-2 ${m.from === 'user' ? 'ml-10' : 'mr-6'}">${escHtml(m.text)}</div>`).join('')}
          ${state.auraQuery ? (state.auraResults.length ? `<div class="space-y-2">
              <div class="font-bold">Opciones reales para ti</div>
              ${state.auraResults.map(r => {
                const c = r.card;
                const fav = !!(currentAccount() && (currentAccount().favorites || []).includes(c.id));
                return `<article class="lg-float-card rounded-2xl p-3.5 space-y-2">
                  <div class="font-bold">${escHtml(c.name)}</div>
                  <div class="lg-muted">${escHtml(c.type)} · ${escHtml(c.categoryTitle)}${c.zone ? ' · ' + escHtml(c.zone) : ''}${c.schedule ? '<br>' + escHtml(c.schedule) : ''}</div>
                  ${boardingPointsListHtml(H.completeBoardingPoints(c))}
                  <div class="font-bold">${c.finalPrice != null ? moneyMXN(c.finalPrice) + (c.unit ? ' ' + escHtml(c.unit) : '') : 'Precio por confirmar'}</div>
                  ${r.reasons && r.reasons.length ? `<div class="lg-muted">${escHtml(r.reasons.join(' · '))}</div>` : ''}
                  <div class="grid grid-cols-[1fr_auto] gap-2">
                    <button data-reserve-card="${escHtml(c.id)}" class="reserve-card-btn py-2.5 rounded-full lg-pill-active font-bold">Reservar</button>
                    <button data-favorite-card="${escHtml(c.id)}" aria-pressed="${fav}" class="hx-favorite-btn px-4 py-2.5 rounded-full lg-fab font-bold">${ic('heart', 'w-4 h-4')} Favorito</button>
                  </div>
                  <button data-aura-open="${escHtml(c.id)}" class="w-full py-2.5 rounded-full lg-fab font-bold">Ver en Servicios</button>
                </article>`;
              }).join('')}
            </div>` : `<div class="hx-empty-action">
              <strong>Sin opciones activas para ese plan todavía</strong>
              <span>No invento negocios ni precios. Prueba otra categoría, zona o plan.</span>
              <button type="button" data-open-services class="py-2.5 px-4 rounded-full lg-pill-active font-bold">Ver servicios activos</button>
            </div>`) : ''}
          ${!hasSession ? '' : `<div class="flex flex-wrap gap-1.5">
              ${['Quiero un yate', 'Una mesa para cenar', 'Jet ski y banana', 'Un hotel en Diamante'].map(q =>
                `<button data-aura-quick="${q}" class="aura-quick-btn lg-pill px-3 py-2 rounded-full font-semibold">${q}</button>`).join('')}
            </div>`}
          ${!hasSession ? `
            <div class="flex flex-wrap gap-1.5">
              ${['Quiero un yate', 'Una mesa para cenar', 'Jet ski y banana', 'Un hotel en Diamante'].map(q =>
                `<button data-aura-quick="${q}" class="aura-quick-btn lg-pill px-3 py-2 rounded-full font-semibold">${q}</button>`).join('')}
            </div>
            ${state.intent ? `
              <div class="lg-float-card rounded-2xl p-3 space-y-2">
                <div><span class="font-bold">Tu plan se conserva:</span> “${escHtml(state.intent)}”. Crea tu cuenta y seguimos donde ibas.</div>
                <div class="grid grid-cols-2 gap-2">
                  <button id="aura-go-register" class="py-2.5 rounded-full lg-pill-active font-bold">Crear Cuenta</button>
                  <button id="aura-go-login" class="py-2.5 rounded-full lg-fab font-bold">Iniciar sesión</button>
                </div>
              </div>` : ''}
          ` : ''}
        </div>`;
    }

    // ===== Servicios Cover Flow v15 (Pedro 2026-12-21) =====
    // Hoja entre el nombre de la app y la barra de navegación (visible),
    // sin ×: la raya se arrastra hacia abajo. Deslizar ↔ cambia de
    // categoría (también con la tarjeta girada, que regresa al frente);
    // scroll ↕ cambia de tipo/servicio; tocar gira a la reserva sin
    // chatbot; tocar un espacio vacío del reverso regresa. Solo tarjetas
    // ACTIVE reales; el tipo sin oferta activa se muestra honesto.
    const CF_TIMES = {
      'mesas-clubes': ['13:00', '15:00', '19:00', '21:00'],
      'mar-tours': ['07:00', '09:00', '11:00', '16:00'],
      'playa-day-pass': ['09:00', '11:00', '13:00'],
      'eventos': ['18:00', '20:00', '22:00'],
      'estancias-villa': ['13:00', '15:00', '17:00']
    };
    function cfDeckItems(cat) {
      const cards = H.publicServiceCards(state.partnerRegistry).filter(c => c.categoryId === cat.id);
      const items = [];
      for (const type of cat.items) {
        const ofType = cards.filter(c => c.type === type);
        if (ofType.length) ofType.forEach(card => items.push({ key: card.id, type, card }));
        else items.push({ key: 'empty:' + cat.id + ':' + type, type, card: null });
      }
      return items;
    }
    function cfChips(values, field, current) {
      return `<div class="cf-chips">${values.map(v => `
        <button type="button" data-cf-chip="${field}|${escHtml(v)}" aria-pressed="${current === v}"
          class="cf-chip ${current === v ? 'is-on' : ''}">${escHtml(v)}</button>`).join('')}</div>`;
    }
    function cfStepper(label, field, value) {
      return `<div class="cf-label">${label}</div>
        <div class="cf-step"><button type="button" data-cf-step="${field}|-1" aria-label="Quitar">−</button>
        <b>${value}</b><button type="button" data-cf-step="${field}|1" aria-label="Agregar">+</button></div>`;
    }
    function cfBackHtml(cat, item) {
      const b = state.cfBooking;
      const card = item.card;
      const fields = H.bookingFieldsFor(cat.id, item.type);
      if (!card) {
        return `<div class="cf-back">
          <h3 class="cf-svc-name">${escHtml(item.type)}</h3>
          <p class="lg-muted">${escHtml(H.SERVICE_OPTION_META[item.type] || '')}</p>
          <div class="hx-empty-action">
            <strong>Sin servicios activos de ${escHtml(item.type)} todavía</strong>
            <span>Cuando un colaborador publique un servicio activo de este tipo, aparecerá aquí con su foto y precio final.</span>
          </div>
        </div>`;
      }
      const boarding = H.completeBoardingPoints(card);
      const menu = H.menuSectionsFor(card);
      const plan = H.tablePlanFor(card, H.occupiedSpotIds(state.partnerRegistry, card.id, b.date));
      const units = H.camastroUnitsFor(card, H.occupiedSpotIds(state.partnerRegistry, card.id, b.date));
      const loc = H.serviceLocationFor(card);
      return `<div class="cf-back">
        <h3 class="cf-svc-name">${escHtml(card.name)}</h3>
        <p class="lg-muted">${escHtml(item.type)}${card.zone ? ' · ' + escHtml(card.zone) : ''}${card.schedule ? ' · ' + escHtml(card.schedule) : ''}</p>
        <div class="cf-price">${card.finalPrice != null ? moneyMXN(card.finalPrice) + (card.unit ? ' ' + escHtml(card.unit) : '') : 'Precio por confirmar'}</div>
        <div class="cf-rowbtns">
          ${menu.eligible ? `<button type="button" class="cf-chip is-on" data-cf-overlay="menu">${item.type === 'Restaurantes' ? 'Ver menú del restaurante' : item.type === 'Club de playa' ? 'Ver menú del beach club' : 'Ver carta'}</button>` : ''}
          ${plan.eligible ? `<button type="button" class="cf-chip" data-cf-overlay="tables">Mesas disponibles</button>` : ''}
          ${units.eligible ? `<button type="button" class="cf-chip is-on" data-cf-overlay="units">Ver mapa de camastros</button>` : ''}
          ${loc.eligible ? `<button type="button" class="cf-chip" data-cf-overlay="loc">Ver ubicación en el mapa</button>` : ''}
        </div>
        ${b.tableId ? `<p class="lg-muted">Mesa elegida: <b>${escHtml(b.tableId)}</b></p>` : ''}
        ${b.unitId ? `<p class="lg-muted">Unidad elegida: <b>${escHtml(b.unitId)}</b></p>` : ''}
        ${boatFichaHtml(card)}
        <div class="cf-label">Fecha</div>${cfChips(['Hoy', 'Mañana', 'Otro día'], 'date', b.date)}
        <div class="cf-label">${cat.id === 'estancias-villa' ? 'Llegada' : 'Hora'}</div>${cfChips(CF_TIMES[cat.id] || ['11:00'], 'time', b.time)}
        ${cfStepper(fields.peopleLabel, 'people', b.people)}
        ${fields.fields.includes('alergias') ? `<div class="cf-label">Alergias</div>
          <div class="cf-chips">${['Ninguna', 'Mariscos', 'Nueces', 'Lácteos', 'Gluten', 'Otra'].map(a => `
            <button type="button" data-cf-allergy="${a}" aria-pressed="${a === 'Ninguna' ? !b.allergies.length : b.allergies.includes(a)}"
              class="cf-chip ${(a === 'Ninguna' ? !b.allergies.length : b.allergies.includes(a)) ? 'is-on' : ''}">${a}</button>`).join('')}</div>` : ''}
        ${fields.fields.includes('abordaje') && boarding.length ? `<div class="cf-label">Punto de abordaje</div>
          <div class="cf-chips">${boarding.map(pt => `
            <button type="button" data-cf-boarding="${escHtml(pt.id)}" aria-pressed="${state.pendingBoardingPointId === pt.id}"
              class="cf-chip ${state.pendingBoardingPointId === pt.id ? 'is-on' : ''}">${escHtml(pt.label)}</button>`).join('')}</div>` : ''}
        ${fields.fields.includes('nivel') ? `<div class="cf-label">Nivel</div>${cfChips(['Principiante', 'Con experiencia'], 'level', b.level)}` : ''}
        ${fields.fields.includes('camastros') ? cfStepper('Camastros', 'camastros', b.camastros) : ''}
        ${fields.fields.includes('zona') ? `<div class="cf-label">Zona</div>${cfChips(['General', 'VIP'], 'zone', b.zone)}` : ''}
        ${fields.fields.includes('noches') ? cfStepper('Noches', 'nights', b.nights) : ''}
        <button type="button" class="cf-confirm" data-cf-confirm="${escHtml(card.id)}">Confirmar</button>
        <div class="cf-backnote">Toca un espacio vacío para volver</div>
      </div>`;
    }
    function cfOverlayHtml(cat, item) {
      const card = item && item.card;
      if (!card || !state.cfOverlay) return '';
      const b = state.cfBooking;
      const close = (label) => `<div class="cf-actions"><button type="button" class="cf-confirm" data-cf-close-overlay>${label}</button></div>`;
      if (state.cfOverlay === 'menu') {
        const menu = H.menuSectionsFor(card);
        return `<div class="cf-overlay" role="dialog" aria-label="Carta del negocio">
          <h3 class="cf-overlay-title">${item.type === 'Restaurantes' ? 'Menú del restaurante' : item.type === 'Club de playa' ? 'Menú del beach club' : 'Carta'}</h3>
          <p class="lg-muted">${escHtml(card.name)} · precios del negocio. Si llevan comisión Hype sumada sigue sin decidirse.</p>
          ${menu.hasMenu ? menu.sections.map(sec => `<div class="cf-msec">${escHtml(sec.title)}</div>
            ${sec.items.map(i => `<div class="cf-mitem"><span>${escHtml(i.name)}${i.desc ? `<small>${escHtml(i.desc)}</small>` : ''}</span><b>${i.price != null ? moneyMXN(i.price) : 'Por confirmar'}</b></div>`).join('')}`).join('')
          : `<div class="hx-empty-action"><strong>Este negocio aún no cargó su carta</strong>
              <span>Cuando la suba desde la foto de su menú impreso, aparecerá aquí por secciones con sus precios.</span></div>`}
          ${close('Volver a la reserva')}</div>`;
      }
      if (state.cfOverlay === 'tables') {
        const plan = H.tablePlanFor(card, H.occupiedSpotIds(state.partnerRegistry, card.id, b.date));
        if (!plan.enabled) {
          return `<div class="cf-overlay" role="dialog" aria-label="Mesas disponibles">
            <h3 class="cf-overlay-title">Mesas disponibles</h3>
            <p class="lg-muted">Este negocio no habilitó la reserva por mesa. Tu reserva se hace general y el negocio te asigna mesa al llegar.</p>
            ${close('Volver a la reserva')}</div>`;
        }
        const sel = plan.tables.find(t => t.id === b.tableId);
        return `<div class="cf-overlay" role="dialog" aria-label="Plano de mesas">
          <h3 class="cf-overlay-title">Mesas disponibles</h3>
          <p class="lg-muted">Plano del negocio por zonas. Toca una mesa libre para elegirla.</p>
          <div class="cf-plano">${plan.zones.map((z, i) => `<span class="cf-pzone" style="top:${6 + i * 32}%">${escHtml(z)}</span>`).join('')}
            ${plan.tables.map(t => `<button type="button" class="cf-tbl ${t.occupied ? 'is-occ' : ''} ${b.tableId === t.id ? 'is-sel' : ''}"
              data-cf-table="${t.id}" ${t.occupied ? 'disabled' : ''} style="left:${t.x}%;top:${t.y}%">${t.id}<small>${t.cap} pers.</small></button>`).join('')}
          </div>
          <div class="cf-legend"><span>Libre: blanca</span><span>Ocupada: gris</span><span>Tu mesa: dorada</span></div>
          <p class="lg-muted">${sel ? `Mesa ${sel.id} · ${escHtml(sel.zone)} · hasta ${sel.cap} personas.` : 'Toca una mesa libre para elegirla.'}</p>
          ${close(sel ? 'Reservar la mesa ' + sel.id : 'Volver a la reserva')}</div>`;
      }
      if (state.cfOverlay === 'units') {
        const plan = H.camastroUnitsFor(card, H.occupiedSpotIds(state.partnerRegistry, card.id, b.date));
        const sel = plan.units.find(u => u.id === b.unitId);
        return `<div class="cf-overlay" role="dialog" aria-label="Mapa de camastros">
          <h3 class="cf-overlay-title">Mapa de camastros</h3>
          <p class="lg-muted">El proveedor marcó dónde está cada unidad: silla sola, sombrilla con mesa o toldo sin sombrilla.</p>
          <div class="cf-chips">${['Todos', ...H.CAMASTRO_TYPES].map(f => `
            <button type="button" data-cf-unitfilter="${escHtml(f)}" aria-pressed="${b.unitFilter === f}"
              class="cf-chip ${b.unitFilter === f ? 'is-on' : ''}">${escHtml(f)}</button>`).join('')}</div>
          ${plan.units.length ? `<div class="cf-beach"><span class="cf-sea">Mar</span><span class="cf-sand">Arena</span>
            ${plan.units.map(u => `<button type="button" class="cf-unit ${u.occupied ? 'is-occ' : ''} ${b.unitId === u.id ? 'is-sel' : ''} ${b.unitFilter !== 'Todos' && b.unitFilter !== u.type ? 'is-dim' : ''}"
              data-cf-unit="${escHtml(u.id)}" ${u.occupied ? 'disabled' : ''} style="left:${u.x}%;top:${u.y}%">${escHtml(u.id)}<small>${escHtml(u.type)}</small></button>`).join('')}
          </div>
          <div class="cf-legend"><span>Libre: blanca</span><span>Ocupada: oscura</span><span>Tu unidad: dorada</span></div>
          <p class="lg-muted">${sel ? `${escHtml(sel.id)} · ${escHtml(sel.type)} · hasta ${sel.cap} persona(s).` : 'Toca una unidad libre para elegirla por su ubicación.'}</p>`
          : `<div class="hx-empty-action"><strong>El proveedor aún no marcó sus camastros</strong>
              <span>Cuando ubique cada unidad en el mapa, podrás elegirla por su lugar. Mientras, reserva por cantidad.</span></div>`}
          ${close(sel ? 'Reservar ' + sel.id + ' · ' + sel.type : 'Volver a la reserva')}</div>`;
      }
      if (state.cfOverlay === 'loc') {
        const loc = H.serviceLocationFor(card);
        return `<div class="cf-overlay" role="dialog" aria-label="Ubicación en el mapa">
          <h3 class="cf-overlay-title">Ubicación en el mapa</h3>
          ${loc.hasPin ? `<p class="lg-muted">Pin marcado por el proveedor${loc.label ? ': <b>' + escHtml(loc.label) + '</b>' : ''}${loc.zone ? ' · ' + escHtml(loc.zone) : ''}.</p>
            <div class="cf-locmap"><div class="cf-locpin"><i></i>${escHtml(loc.label || card.name)}</div></div>
            <button type="button" class="cf-chip is-on" data-cf-loc-focus>Ver en el mapa de Explorar</button>`
          : `<div class="hx-empty-action"><strong>El proveedor aún no marcó su ubicación</strong>
              <span>Cuando ponga su pin en el mapa, lo verás aquí y en Explorar.</span></div>`}
          ${close('Volver a la reserva')}</div>`;
      }
      return '';
    }
    function servicesSheetHtml() {
      const cat = H.EXPLORER_CATEGORIES.find(c => c.id === state.selectedCategory) || H.EXPLORER_CATEGORIES[0];
      const items = cfDeckItems(cat);
      const acc = currentAccount();
      const isCollab = acc && (Object.keys(acc.lines).length > 0 || acc.services.length > 0);
      const flippedItem = items.find(i => i.key === state.cfFlippedId) || null;
      return `
        <div class="hx-cover-sheet pointer-events-auto" id="hx-cover-sheet" role="dialog" aria-label="Servicios">
          <div class="cf-dragzone" id="cf-dragzone" aria-label="Arrastra hacia abajo para cerrar Servicios"><div class="cf-grab"></div></div>
          <div class="cf-head">
            <button type="button" class="cf-catpill ${state.cfCatFade ? 'cf-fade' : ''}" id="cf-cat-name"
              aria-label="Categoría actual: ${escHtml(cat.title)}. Tocar para ver la siguiente categoría">${escHtml(cat.title)}</button>
            <button type="button" id="cf-hints-btn" class="cf-qbtn" aria-label="Ver instrucciones" aria-pressed="${state.cfHints}">?</button>
          </div>
          <div class="cf-deck" id="cf-deck">
            ${items.map((item, idx) => {
              const card = item.card;
              const cover = card && (card.cover || (card.media && card.media[0]));
              const coverSrc = cover ? (cover.url || cover.src || cover.dataUrl || '') : '';
              const flipped = state.cfFlippedId === item.key;
              return `<div class="cf-slide" data-cf-slide="${idx}" data-cf-type="${escHtml(item.type)}">
                <div class="cf-flip ${flipped ? 'is-flipped' : ''}"><div class="cf-inner">
                  <button type="button" class="cf-face cf-front" data-cf-flip="${escHtml(item.key)}" data-cf-idx="${idx}"
                    aria-label="${escHtml(card ? card.name : item.type)}">
                    ${coverSrc && cover.kind !== 'video' ? `<img class="cf-ph" src="${escHtml(coverSrc)}" alt="" />`
                      : coverSrc ? `<video class="cf-ph" src="${escHtml(coverSrc)}" muted playsinline preload="metadata"></video>`
                      : `<span class="cf-front-icon">${ic(OPTION_ICONS[item.type] || 'sparkles', 'w-16 h-16')}</span>`}
                    <span class="cf-info">
                      <span class="cf-svc-name">${escHtml(card ? card.name : item.type)}</span>
                      <span class="cf-front-meta">${card ? escHtml(item.type) + (card.zone ? ' · ' + escHtml(card.zone) : '') + (card.finalPrice != null ? ' · ' + moneyMXN(card.finalPrice) + (card.unit ? ' ' + escHtml(card.unit) : '') : ' · Precio por confirmar') : 'Sin oferta activa'}</span>
                    </span>
                  </button>
                  <div class="cf-face cf-backface" data-cf-back="${escHtml(item.key)}">${cfBackHtml(cat, item)}</div>
                </div></div>
              </div>`;
            }).join('')}
          </div>
          ${state.cfHints && !state.cfFlippedId ? `<div class="cf-hints" aria-hidden="true">
            <div class="cf-hint cf-hint-cat"><span>↔</span>categoría</div>
            <div class="cf-hint cf-hint-type"><span>↕</span>servicio</div>
            <div class="cf-hint cf-hint-tap"><div class="cf-minicard"></div>toca y gira</div>
          </div>` : ''}
          ${cfOverlayHtml(cat, flippedItem)}
          <button id="services-collab-cta" class="cf-collab-cta">${isCollab ? 'Abrir mi panel de colaborador' : 'Soy Colaborador · Crear Cuenta'}</button>
        </div>`;
    }

    function taxiSheetHtml() {
      const taxiCards = H.publicServiceCards(state.partnerRegistry)
        .filter(c => c.categoryId === 'movilidad' && c.type === state.taxiType);
      const bypro = state.taxiType === 'HYPE BY PRO';
      const selectedDriver = window.HypeServices.driverPins(state.driverLocations)
        .find(d => d.id === state.selectedDriverId) || null;
      const fare = taxiFareForRequest(selectedDriver);
      const summary = state.taxiDest
        ? `<span class="font-bold">${escHtml(state.taxiOrigin)} → ${escHtml(state.taxiDest)}</span><br>${escHtml(state.taxiType)}${bypro ? (state.byproMode === 'punto' ? ' · Punto a punto en ' + state.byproVehicle : ' · Chófer a disposición') : ''} · ${state.taxiPeople} ${state.taxiPeople === 1 ? 'persona' : 'personas'}.`
        : 'Elige destino y revisa el precio antes de pedir.';
      if (state.taxiConfirmed) {
        return `
        <div class="absolute inset-0 bg-black/35 z-[600] flex flex-col justify-end p-2.5 pb-[86px] pointer-events-auto hx-sheet-wrap">
          <div class="lg-float-island rounded-3xl p-5 space-y-3 text-xs text-center">
            <div class="w-14 h-14 mx-auto rounded-full lg-pill-active flex items-center justify-center">${ic('check', 'w-7 h-7')}</div>
            <div class="font-bold text-base">Viaje listo para iniciar</div>
            <p class="lg-muted">${escHtml(state.taxiType)} de ${escHtml(state.taxiOrigin)} a ${escHtml(state.taxiDest)} para ${state.taxiPeople} ${state.taxiPeople === 1 ? 'persona' : 'personas'}. En la app real aquí se asigna un conductor colaborador activo y se muestra el precio cerrado.</p>
            <button id="taxi-done" class="w-full py-3 rounded-full lg-pill-active font-bold">Listo</button>
          </div>
        </div>`;
      }
      if (state.taxiMarking) {
        // Al marcar, la hoja se colapsa: el mapa queda libre y tocable.
        return `
        <div class="absolute left-2.5 right-2.5 bottom-2.5 z-[600] pointer-events-auto">
          <div class="lg-float-island rounded-full p-2 pl-4 flex items-center gap-2 text-xs shadow-xl">
            <span class="flex-1 font-bold">Toca el mapa para marcar el ${state.taxiMarking === 'origen' ? 'origen A' : 'destino B'}</span>
            <button id="taxi-mark-cancel" class="px-4 py-2.5 rounded-full lg-fab font-bold shrink-0">Cancelar</button>
          </div>
        </div>`;
      }
      return `
        <div class="absolute inset-0 bg-black/35 z-[600] flex flex-col justify-end p-2.5 pb-[86px] pointer-events-auto hx-sheet-wrap">
          <div class="lg-float-island rounded-3xl p-4 space-y-3 text-xs max-h-[92%] overflow-y-auto">
            <div class="w-10 h-1 bg-current opacity-25 rounded-full mx-auto"></div>
            <div class="relative flex items-center justify-center min-h-[36px]">
              <span class="flex-1"></span>
              <button id="close-taxi" class="absolute right-0 w-9 h-9 rounded-full lg-fab flex items-center justify-center" aria-label="Cerrar taxi">${ic('close', 'w-4 h-4')}</button>
            </div>
            <div class="lg-float-card rounded-2xl p-3 space-y-2.5 relative">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-full lg-pill-active flex items-center justify-center font-bold shrink-0">A</span>
                <input id="taxi-origin" class="flex-1 min-w-0 bg-transparent outline-none font-semibold" placeholder="Escribe el origen o márcalo en el mapa" value="${escHtml(state.taxiOrigin)}" autocomplete="off" aria-label="Origen" />
                <button data-taxi-mark="origen" aria-pressed="${state.taxiMarking === 'origen'}" class="taxi-mark-btn px-3 py-2 rounded-full font-bold shrink-0 ${state.taxiMarking === 'origen' ? 'lg-pill-active' : 'lg-fab'}">En el mapa</button>
              </div>
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-full lg-fab flex items-center justify-center font-bold shrink-0">B</span>
                <input id="taxi-dest" class="flex-1 min-w-0 bg-transparent outline-none font-semibold" placeholder="Escribe el destino" value="${escHtml(state.taxiDest)}" autocomplete="off" aria-label="Destino" />
                <button data-taxi-mark="destino" aria-pressed="${state.taxiMarking === 'destino'}" class="taxi-mark-btn px-3 py-2 rounded-full font-bold shrink-0 ${state.taxiMarking === 'destino' ? 'lg-pill-active' : 'lg-fab'}">En el mapa</button>
              </div>
              <button id="taxi-swap" class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full lg-fab items-center justify-center hidden" aria-label="Intercambiar origen y destino">⇅</button>
            </div>
            ${state.taxiMarking ? `<div class="lg-pill px-3 py-2 rounded-full font-bold text-center">Toca el mapa para marcar el ${state.taxiMarking}</div>` : ''}
            <div class="space-y-2">
              ${H.TAXI_TYPES.map(t => `
                <button data-taxi-type="${t.id}" aria-pressed="${state.taxiType === t.id}" class="taxi-type-btn w-full p-3 rounded-2xl flex items-center gap-2.5 text-left ${state.taxiType === t.id ? 'lg-pill-active' : 'lg-float-card'}">
                  <span class="flex-1 min-w-0"><span class="font-bold block">${t.id}</span><span class="opacity-75 block">${t.desc}</span></span>
                  ${state.taxiType === t.id ? ic('check', 'w-5 h-5') : ''}
                </button>`).join('')}
            </div>
            ${bypro ? `
              <div class="lg-float-card rounded-2xl p-3 space-y-2.5">
                <p class="lg-muted"><span class="font-bold" style="color:inherit">HYPE BY PRO</span> es tu servicio privado: viaje punto a punto en Suburban, Van o deportivo, o chófer a disposición para acompañarte en tu plan.</p>
                <div class="grid grid-cols-2 gap-1 p-1 rounded-full lg-fab text-center">
                  <button data-bypro-mode="punto" aria-selected="${state.byproMode === 'punto'}" class="bypro-mode-btn py-2 rounded-full font-bold ${state.byproMode === 'punto' ? 'lg-pill-active' : 'lg-muted'}">Punto a punto</button>
                  <button data-bypro-mode="chofer" aria-selected="${state.byproMode === 'chofer'}" class="bypro-mode-btn py-2 rounded-full font-bold ${state.byproMode === 'chofer' ? 'lg-pill-active' : 'lg-muted'}">Chófer a disposición</button>
                </div>
                ${state.byproMode === 'punto' ? `
                  <div class="flex flex-wrap gap-1.5">
                    ${['Suburban', 'Van', 'Deportivo'].map(v => `<button data-bypro-vehicle="${v}" aria-pressed="${state.byproVehicle === v}" class="bypro-vehicle-btn px-3.5 py-2.5 rounded-full font-bold ${state.byproVehicle === v ? 'lg-pill-active' : 'lg-fab'}">${v}</button>`).join('')}
                  </div>` : `
                  <div class="space-y-2">
                    <input id="bypro-itinerary" class="w-full lg-fab rounded-2xl px-3.5 py-3 outline-none font-semibold" placeholder="¿A dónde irán? Ej. Cena, club y regreso" value="${escHtml(state.byproItinerary)}" autocomplete="off" />
                    <div class="grid grid-cols-2 gap-2">
                      <label class="space-y-1"><span class="lg-muted font-bold">Recolección</span>${pickerButton('time', 'bypro-pickup', state.byproPickup || '', 'Hora de recolección')}</label>
                      <label class="space-y-1"><span class="lg-muted font-bold">Regreso a casa</span>${pickerButton('time', 'bypro-return', state.byproReturn || '', 'Hora de regreso')}</label>
                    </div>
                  </div>`}
              </div>` : ''}
            ${state.taxiPeopleOpen ? `
              <div class="lg-float-card rounded-2xl p-3 flex items-center justify-between">
                <span class="font-bold">Personas</span>
                <span class="flex items-center gap-2">
                  <button id="taxi-minus" class="w-10 h-10 rounded-full lg-fab flex items-center justify-center" aria-label="Quitar una persona">${ic('minus', 'w-4 h-4')}</button>
                  <span class="font-bold w-6 text-center">${state.taxiPeople}</span>
                  <button id="taxi-plus" class="w-10 h-10 rounded-full lg-fab flex items-center justify-center" aria-label="Agregar una persona">${ic('plus', 'w-4 h-4')}</button>
                </span>
              </div>` : ''}
            ${taxiCards.length ? `
              <div class="font-bold">Colaboradores disponibles</div>
              <div class="space-y-3">${taxiCards.map(c => svcCardHtml(c, 'explorer')).join('')}</div>` : ''}
            <p class="lg-muted">${summary}</p>
            ${fareBreakdownHtml(fare, false)}
            <div class="grid grid-cols-[1fr_1.25fr] gap-2">
              <button id="taxi-mesa" class="py-3 rounded-full lg-fab font-bold">Mesa + Taxi</button>
              <button id="taxi-confirm" ${state.taxiDest.trim() && !state.tripBusy ? '' : 'disabled'} class="py-3 rounded-full lg-pill-active font-bold disabled:opacity-40">${state.tripBusy ? 'Enviando…' : 'Pedir taxi'}</button>
            </div>
          </div>
        </div>`;
    }

    function walletPassStripHtml(pass) {
      const expanded = state.walletExpandedFolio === pass.folio;
      const price = pass.finalPrice != null ? pass.finalPrice : pass.price;
      return `<button type="button" data-wallet-expand="${escHtml(pass.folio)}" aria-expanded="${expanded}" class="hx-wallet-strip" style="--pass-color:${F.passCategoryColor(pass.categoryId)}">
          <span class="hx-wallet-strip-main"><small>${escHtml(pass.categoryTitle || pass.type || 'Servicio')}</small><strong>${escHtml(pass.name)}</strong></span>
          <span class="hx-wallet-status">${F.passShortStatus(pass)}</span>
          <span aria-hidden="true">${expanded ? ic('chevUp', 'w-4 h-4') : ic('chevDown', 'w-4 h-4')}</span>
        </button>
        ${expanded ? `<div class="hx-wallet-expanded" style="--pass-color:${F.passCategoryColor(pass.categoryId)}">
          <p>${escHtml(pass.type || '')}${pass.schedule ? ' · ' + escHtml(pass.schedule) : ''}<br>Folio ${escHtml(pass.folio)} · Pago: ${pass.paymentMethod === 'efectivo' ? 'Efectivo' : 'Tarjeta'} · ${price != null ? moneyMXN(price) : 'Precio por confirmar'}</p>
          <button type="button" data-wallet-open-pass="${escHtml(pass.folio)}" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Abrir pase y QR</button>
        </div>` : ''}`;
    }
    function walletSectionHtml() {
      const acc = currentAccount();
      const passes = acc ? acc.passes.slice().reverse() : [];
      const rows = passes.filter(p => F.passBucket(p) === state.walletTab);
      const detail = state.walletDetailFolio
        ? passes.find(p => p.folio === state.walletDetailFolio) : null;
      const body = detail
        ? `<div class="hx-wallet-detail-actions">
             <button type="button" id="wallet-back" class="hx-wallet-back">${ic('chevLeft', 'w-4 h-4')} Wallet</button>
             <button type="button" id="wallet-contract-pass" class="hx-wallet-back">Contraer pase</button>
           </div>
           ${passCardHtml(detail)}`
        : `<div class="hx-wallet-tabs" role="tablist" aria-label="Pases">
             <button type="button" data-wallet-tab="proximos" class="${state.walletTab === 'proximos' ? 'on' : ''}">Próximos</button>
             <button type="button" data-wallet-tab="historial" class="${state.walletTab === 'historial' ? 'on' : ''}">Historial</button>
           </div>
           <div class="hx-wallet-stackbar">
             <span>${rows.length} pase(s) · ${state.walletContracted ? 'contraídos' : 'expandidos'}</span>
             <button type="button" id="wallet-stack-toggle">${state.walletContracted ? 'Expandir pases' : 'Contraer pases'}</button>
           </div>
           ${navigator.onLine === false ? '<div class="lg-fab rounded-2xl p-3 font-semibold" role="status">Sin señal: estás viendo tus pases guardados en este dispositivo. Se sincronizarán al volver la señal.</div>' : ''}
           ${cloudStatusHtml('wallet')}
           ${rows.length
             ? (state.walletContracted
                 ? `<div class="hx-wallet-stack">${rows.map(p => walletPassStripHtml(p)).join('')}</div>`
                 : `<div class="hx-wallet-list">${rows.map(p => passCardHtml(p)).join('')}</div>`)
             : `<div class="hx-empty-action">
                  <strong>${state.walletTab === 'historial' ? 'Sin pases en historial' : 'Sin pases todavía'}</strong>
                  <span>Reserva un servicio activo y tu pase con QR se agregará aquí en automático.</span>
                  <button type="button" data-open-services class="py-2.5 px-4 rounded-full lg-fab font-bold">Explorar servicios</button>
                </div>`}
           ${state.walletTab === 'historial' && acc ? favoritesHtml(acc) + repeatHtml(acc) : ''}`;
      return `
        <section class="hx-wallet-section" aria-label="HYPE Wallet">
          <div class="hx-wallet-scroll" data-scroll-keep="wallet">
            <header class="hx-wallet-head">
              <div>
                <div class="hx-wallet-kicker">HYPE WALLET</div>
                <h2>Tus pases</h2>
                <p>Un pase QR por servicio. Al llegar, muestra el pase y el colaborador lo escanea.</p>
              </div>
              <button id="close-wallet" class="w-9 h-9 rounded-full lg-fab flex items-center justify-center shrink-0" aria-label="Cerrar HYPE WALLET">${ic('close', 'w-4 h-4')}</button>
            </header>
            ${body}
          </div>
          <div class="hx-wallet-nav">${hxBottomNavHtml(hxNavItems().items.map(item => ({ ...item, _active: hxNavItems().active === item.activeId })), '__none__')}</div>
        </section>`;
    }
    function walletSheetHtml() { return walletSectionHtml(); }


    // ===== Hype View: cara alterna de Explorar (deslizar ↔) =====
    function hypeViewHtml() {
      const cfg = window.HX_HYPE_VIEW_CONFIG || {};
      const HV = window.HXHypeView;
      const kind = HV ? HV.streamKind(cfg.streamUrl) : 'none';
      const place = String(cfg.placeName || '').trim();
      let stage = '';
      if (kind === 'youtube') {
        stage = `<iframe class="hx-hv-frame" src="${escHtml(HV.youtubeEmbedUrl(cfg.streamUrl))}" title="Hype View en vivo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      } else if (kind === 'hls') {
        stage = `<video class="hx-hv-frame" id="hx-hv-video" data-hls-src="${escHtml(cfg.streamUrl)}" autoplay muted playsinline controls></video>`;
      } else {
        stage = `<div class="hx-hv-empty">
            <div class="hx-hv-empty-title">Sin señal configurada todavía</div>
            <p>Cuando se conecte la transmisión en vivo 24 h del punto estratégico, se verá aquí. Desliza para volver al mapa.</p>
          </div>`;
      }
      const rows = (HV ? HV.analysisRows(cfg) : []).map(r => `
          <div class="hx-hv-row"><span>${escHtml(r.label)}</span><strong>${escHtml(r.value)}</strong></div>`).join('');
      return `<section id="hx-hype-view" class="hx-hype-view" aria-label="Hype View">
          <div class="hx-hv-stage">${stage}
            <div class="hx-hv-live"><span class="hx-hv-dot"></span>HYPE VIEW${place ? ' · ' + escHtml(place) : ''}</div>
          </div>
          <div class="hx-hv-panel lg-float-card">${rows}</div>
        </section>`;
    }
    function hypeFaceIndicatorHtml() {
      const face = state.exploreFace === 'hypeview' ? 'hypeview' : 'map';
      return `<div class="hx-face-indicator lg-float-island pointer-events-auto" role="tablist" aria-label="Mapa o Hype View">
          <button type="button" data-hx-face="map" role="tab" aria-selected="${face === 'map'}" class="${face === 'map' ? 'is-active' : ''}">Mapa</button>
          <button type="button" data-hx-face="hypeview" role="tab" aria-selected="${face === 'hypeview'}" class="${face === 'hypeview' ? 'is-active' : ''}">Hype View</button>
        </div>`;
    }
    function setExploreFace(face) {
      const next = face === 'hypeview' ? 'hypeview' : 'map';
      if (state.exploreFace === next) return;
      state.exploreFace = next;
      renderAfterPhone();
    }
    function bindHypeViewSwipe(box) {
      if (!box || box.dataset.hvSwipeBound) return;
      box.dataset.hvSwipeBound = '1';
      let start = null;
      box.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, input, a, iframe, video, .hx-bottom-nav, .lg-float-card, .hx-hv-panel')) { start = null; return; }
        start = { x: e.clientX, y: e.clientY, t: Date.now() };
      }, { passive: true });
      box.addEventListener('pointerup', (e) => {
        if (!start) return;
        const rect = box.getBoundingClientRect();
        const dx = e.clientX - start.x, dy = e.clientY - start.y;
        const HV = window.HXHypeView;
        if (HV && Date.now() - start.t < 800 &&
            HV.isFaceSwipe(state.exploreFace, start.x - rect.left, rect.width, dx, dy) &&
            !state.hxDrawerOpen && !state.walletOpen && !state.quickTaxiSheet) {
          setExploreFace(HV.nextFace(state.exploreFace));
        }
        start = null;
      }, { passive: true });
    }
    function mountHypeViewStream(box) {
      const video = box.querySelector('#hx-hv-video');
      if (!video || video.dataset.mounted) return;
      video.dataset.mounted = '1';
      const src = video.dataset.hlsSrc;
      if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = src; return; }
      const load = () => {
        if (window.Hls && window.Hls.isSupported()) {
          const hls = new window.Hls();
          hls.loadSource(src); hls.attachMedia(video);
        }
      };
      if (window.Hls) { load(); return; }
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
      script.onload = load;
      document.head.appendChild(script);
    }

    function renderHome(box) {
      const acc = currentAccount();
      const hasSession = !!acc;

      if (!box.querySelector('#hx-map-canvas')) {
        destroyMap();
        box.innerHTML = `
          <div id="hx-map-canvas" class="absolute inset-0 w-full h-full z-[1]"></div>
          <div id="home-ui-layer" class="relative z-[500] w-full h-full flex flex-col justify-between pointer-events-none"></div>
        `;
      }
      const mapCanvas = box.querySelector('#hx-map-canvas');
      const uiLayer = box.querySelector('#home-ui-layer');

      const selectedPin = window.HypeServices.mapPins(state.partnerRegistry)
        .find(pin => pin.id === state.selectedMapPinId) || null;
      const selectedDriver = window.HypeServices.driverPins(state.driverLocations)
        .find(d => d.id === state.selectedDriverId) || null;
      const driverCard = selectedDriver ? `
            <div class="lg-float-card rounded-3xl p-3.5 space-y-2 pointer-events-auto">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <div class="font-bold text-sm truncate inline-flex items-center gap-1.5"><span style="color:#000000;background:#FFFFFF;" class="w-6 h-6 rounded-full inline-flex items-center justify-center border border-black/20">${ic('taxi', 'w-3.5 h-3.5')}</span>${escHtml(selectedDriver.name)}</div>
                  <div class="lg-muted truncate mt-0.5">${escHtml(selectedDriver.serviceType)} · En línea ahora</div>
                </div>
                <button id="close-driver-card" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center shrink-0" aria-label="Cerrar">${ic('close', 'w-3.5 h-3.5')}</button>
              </div>
              ${hasSession
                ? `<button id="driver-open-taxi" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Pedir ${escHtml(selectedDriver.serviceType)}</button>`
                : `<button id="driver-go-register" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Crear Cuenta para pedir taxi</button>`}
            </div>` : '';
      const destCard = selectedPin ? (state.pinCardMinimized ? `
            <div class="flex justify-start pointer-events-auto">
              <button id="expand-pin-card" class="lg-float-island px-3.5 py-2 rounded-full font-bold inline-flex items-center gap-2 shadow-xl">
                ${ic(selectedPin.categoryId === 'mar-tours' ? 'anchor' : 'pin', 'w-3.5 h-3.5')}<span>${escHtml(selectedPin.name)}</span>${ic('chevUp', 'w-3.5 h-3.5')}
              </button>
            </div>` : `
            <div class="lg-float-card rounded-3xl p-3.5 space-y-2 pointer-events-auto">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0 flex-1">
                  <div class="font-bold text-sm truncate">${escHtml(selectedPin.name)}</div>
                  <div class="lg-muted truncate mt-0.5">${escHtml(selectedPin.categoryTitle)}${selectedPin.boardingPoints && selectedPin.boardingPoints.length ? '' : (selectedPin.detail ? ' · ' + escHtml(selectedPin.detail) : '')}</div>
                  ${selectedPin.schedule ? `<div class="lg-muted truncate">${escHtml(selectedPin.schedule)}</div>` : ''}
                  ${selectedPin.finalPrice != null ? `<div class="font-bold mt-0.5">$${Number(selectedPin.finalPrice).toLocaleString('es-MX')} MXN ${escHtml(selectedPin.unit || '')}</div>` : ''}
                </div>
                <button id="minimize-pin-card" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center shrink-0" title="Despejar vista del mapa">${ic('chevDown', 'w-3.5 h-3.5')}</button>
              </div>
              ${boardingPointsListHtml(selectedPin.boardingPoints || [], { selectedId: selectedPin.boardingPointId })}
              ${hasSession
                ? `<div class="grid grid-cols-2 gap-2">
                     <button id="pin-reserve" class="py-2.5 rounded-full lg-pill-active font-bold">Reservar</button>
                     <button id="pin-open-services" class="py-2.5 rounded-full lg-fab font-bold">Ver en Servicios</button>
                   </div>`
                : `<button id="pin-go-register" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Crear Cuenta para reservar</button>`}
            </div>`) : '';

      const routeOverlay = (state.quickTaxiSheet && state.taxiOriginPin && state.taxiDestPin) ? `
        <svg class="absolute inset-0 w-full h-full pointer-events-none z-[400]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M${state.taxiOriginPin[0]} ${state.taxiOriginPin[1]} C${(state.taxiOriginPin[0] + state.taxiDestPin[0]) / 2} ${state.taxiOriginPin[1] - 14}, ${(state.taxiOriginPin[0] + state.taxiDestPin[0]) / 2} ${state.taxiDestPin[1] + 14}, ${state.taxiDestPin[0]} ${state.taxiDestPin[1]}"
            fill="none" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 1.6" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        </svg>
        <div class="absolute z-[401] pointer-events-none w-7 h-7 rounded-full lg-pill-active flex items-center justify-center font-bold text-xs" style="left:${state.taxiOriginPin[0]}%;top:${state.taxiOriginPin[1]}%;transform:translate(-50%,-100%)">A</div>
        <div class="absolute z-[401] pointer-events-none w-7 h-7 rounded-full lg-fab flex items-center justify-center font-bold text-xs" style="left:${state.taxiDestPin[0]}%;top:${state.taxiDestPin[1]}%;transform:translate(-50%,-100%)">B</div>` : '';

      uiLayer.innerHTML = `
        ${state.exploreFace === 'hypeview' ? hypeViewHtml() : ''}
        <div class="px-3 pt-3 pointer-events-none space-y-2">
          <div class="flex items-center gap-1.5 pointer-events-none">
            <button id="live-gps-fab" class="${state.usingLiveGps ? 'lg-pill-active w-9' : 'lg-float-island w-9'} h-9 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 pointer-events-auto active:scale-95 transition" title="${state.usingLiveGps ? 'Ubicación activa · tocar para apagar' : 'Usar mi ubicación'}" aria-label="${state.usingLiveGps ? 'Apagar ubicación' : 'Usar mi ubicación'}" aria-pressed="${state.usingLiveGps}">
              <span class="relative inline-flex">${ic('pin', 'w-4 h-4')}${state.usingLiveGps ? '' : '<span class="absolute left-1/2 top-1/2 w-5 h-[2px] rounded-full" style="background:currentColor;transform:translate(-50%,-50%) rotate(-45deg)"></span>'}</span>
            </button>
            <div class="flex-1 flex justify-center pointer-events-none"><div class="hx-home-title lg-float-island rounded-full" aria-hidden="true"><strong>HYPE</strong> <span>XPERIENCE</span></div></div>
            <span class="hx-home-actions pointer-events-auto">${hxBellHtml('explorar')}${hxProfileHtml('hx-home-avatar')}</span>
          </div>
          <div class="flex justify-center pointer-events-none">${hypeFaceIndicatorHtml()}</div>
          ${notificationsPanelHtml('explorar')}
        </div>
        <div class="flex-1 pointer-events-none relative">${routeOverlay}</div>
        <div class="px-3 pb-4 space-y-2 text-xs pointer-events-none">
          ${liveStatusHtml()}
          ${(() => {
            const t = myActiveTrip();
            if (!t) return state.tripNotice && hasSession
              ? `<div class="lg-float-island rounded-full px-3.5 py-2 font-semibold pointer-events-auto">${escHtml(state.tripNotice)}</div>` : '';
            const eta = window.HypeServices.tripEta(
              t.driverLat != null ? { lat: t.driverLat, lng: t.driverLng } : null,
              t.originLat != null ? { lat: t.originLat, lng: t.originLng } : null);
            return `<div class="lg-float-card rounded-3xl p-3.5 space-y-2 pointer-events-auto" role="status">
              <div class="font-bold text-sm inline-flex items-center gap-1.5"><span style="color:#000000;background:#FFFFFF;" class="w-6 h-6 rounded-full inline-flex items-center justify-center border border-black/20">${ic('taxi', 'w-3.5 h-3.5')}</span>${escHtml(tripStatusLabel(t))}</div>
              <div class="lg-muted">${escHtml(t.serviceType)}${t.driverName ? ' · ' + escHtml(t.driverName) : ''} · ${escHtml(t.originText)} → ${escHtml(t.destText)}</div>
              ${t.status === 'EN_CAMINO' ? `<div class="font-semibold">${eta.km == null ? 'Calculando distancia…' : 'Tu taxi está a ' + eta.text}</div>` : ''}
              ${fareBreakdownHtml(t.fare, true)}
              ${t.status === 'SOLICITADO' && F.requestSecondsLeft(t) <= 0 ? '<div class="font-semibold">La solicitud venció sin aceptación. Cancélala y pide otro taxi.</div>' : ''}
              <div class="lg-muted">Tu pase QR queda en HYPE WALLET al aceptar el conductor.</div>
              <button id="trip-cancel-mine" class="w-full py-2.5 rounded-full lg-fab font-bold">Cancelar viaje</button>
            </div>`;
          })()}
          ${driverCard}
          ${destCard}
          ${state.searchFeedback ? `<div class="lg-float-island rounded-full px-3.5 py-2 font-semibold pointer-events-auto">${escHtml(state.searchFeedback)}</div>` : ''}
          ${state.auraOpen ? auraCardHtml(hasSession) : ''}
          ${state.hxDrawerOpen ? '' : `<div class="relative pointer-events-none">
            <div class="hx-taxi-row pointer-events-none"><button id="taxi-fab" type="button" class="hx-taxi-fab pointer-events-auto" aria-label="HYPE TAXI" title="HYPE TAXI">${ic('taxi', 'w-5 h-5')}<span class="hx-taxi-fab-label">Taxi</span></button></div>
          <div class="lg-float-island rounded-full p-1.5 flex items-center gap-2 pointer-events-auto">
            <button id="aura-symbol-btn" class="aura-symbol-btn ${state.auraOpen ? 'open' : ''} ${state.intent && !state.auraOpen ? 'has-intent' : ''}"
              aria-expanded="${state.auraOpen}" aria-label="${state.auraOpen ? 'Cerrar chat de Aura' : 'Abrir chat de Aura'}">${ic('sparkles', 'w-5 h-5')}</button>
            <input id="aura-search-input" class="aura-search-input flex-1 min-w-0 bg-transparent outline-none font-semibold" type="search" autocomplete="off"
              placeholder="¿Qué plan buscas?" value="${escHtml(state.auraDraft)}" />
            <button id="aura-search-submit" class="lg-pill-active w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition" title="Enviar" aria-label="Enviar a Aura">${ic('search', 'w-4 h-4')}</button>
          </div></div>`}
          ${hxBottomNavHtml(hxNavItems().items.map(item => ({ ...item, _active: hxNavItems().active === item.activeId })), '__none__')}
        </div>
        ${hasSession && state.hxDrawerOpen ? servicesSheetHtml() : ''}
        ${hasSession && state.quickTaxiSheet ? taxiSheetHtml() : ''}
        ${hasSession && state.walletOpen ? walletSheetHtml() : ''}
        ${hasSession && state.pendingReserveCardId ? paymentSheetHtml() : ''}
      `;

      syncMap(mapCanvas);
      bindHypeViewSwipe(box);
      mountHypeViewStream(box);
      uiLayer.querySelectorAll('[data-hx-face]').forEach(b =>
        b.addEventListener('click', () => setExploreFace(b.dataset.hxFace)));
      renderQrCodes(uiLayer);
      bindReserveButtons(uiLayer);

      const q = (sel) => uiLayer.querySelector(sel);
      const qa = (sel) => uiLayer.querySelectorAll(sel);

      bindHxChrome(uiLayer);
      q('#recenter-map-fab')?.addEventListener('click', () => {
        const pins = window.HypeServices.mapPins(state.partnerRegistry);
        if (pins.length) {
          const idx = pins.findIndex(pin => pin.id === state.selectedMapPinId);
          const next = pins[(idx + 1) % pins.length];
          state.selectedMapPinId = next.id;
          state.pinCardMinimized = false;
          if (!hasSession) state.intent = 'Ver ' + next.name + ' y reservar';
          if (mapState.map) mapState.map.flyTo({ center: [next.lng, next.lat], zoom: 14, duration: 650 });
        } else if (mapState.map) {
          mapState.map.flyTo({ center: [-99.839, 16.804], zoom: 13, duration: 650 });
        }
        renderAfterPhone();
      });
      q('#live-gps-fab')?.addEventListener('click', () => {
        if (state.usingLiveGps) {
          state.usingLiveGps = false;
          state.userCoords = null;
          mapState.lastFocusedKey = null;
          renderAfterPhone();
          return;
        }
        if (!navigator.geolocation) { state.usingLiveGps = false; state.userCoords = null; renderAfterPhone(); return; }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            state.usingLiveGps = true;
            state.userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            mapState.lastFocusedKey = null;
            if (mapState.map) mapState.map.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 14, duration: 650 });
            renderAfterPhone();
          },
          () => { state.usingLiveGps = false; state.userCoords = null; mapState.lastFocusedKey = null; renderAfterPhone(); },
          { enableHighAccuracy: true, timeout: 6000 }
        );
      });
      q('#minimize-pin-card')?.addEventListener('click', () => { state.pinCardMinimized = true; renderAfterPhone(); });
      q('#expand-pin-card')?.addEventListener('click', () => { state.pinCardMinimized = false; renderAfterPhone(); });
      q('#open-detail-from-card')?.addEventListener('click', () => setScreen('detail'));
      q('#pin-reserve')?.addEventListener('click', () => {
        if (selectedPin) reserveCardById(selectedPin.cardId || selectedPin.id, selectedPin.boardingPointId || '');
      });
      q('#pin-open-services')?.addEventListener('click', () => {
        if (selectedPin) {
          state.selectedCategory = selectedPin.categoryId === 'movilidad' ? 'mesas-clubes' : selectedPin.categoryId;
          const cat = H.EXPLORER_CATEGORIES.find(c => c.id === state.selectedCategory);
          if (cat) state.selectedServiceOption = cat.items.includes(selectedPin.type) ? selectedPin.type : cat.items[0];
        }
        state.homeNav = 'Servicios';
        state.hxDrawerOpen = true;
        renderAfterPhone();
      });
      q('#pin-go-register')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); });
      q('#trip-cancel-mine')?.addEventListener('click', async () => {
        const t = myActiveTrip();
        if (t && window.HXCloud) await window.HXCloud.cloud.updateTrip(t.id,
          { status: 'CANCELADO', cancelledBy: 'explorador', cancelReason: '' });
        renderAfterPhone();
      });
      q('#close-driver-card')?.addEventListener('click', () => { state.selectedDriverId = ''; renderAfterPhone(); });
      q('#driver-open-taxi')?.addEventListener('click', () => {
        if (selectedDriver) state.taxiType = selectedDriver.serviceType;
        state.homeNav = 'Taxi'; state.quickTaxiSheet = true;
        state.taxiConfirmed = false; state.taxiPeopleOpen = false;
        renderAfterPhone();
      });
      q('#driver-go-register')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); });

      // Aura: la tarjeta solo se despliega al tocar la caja o el símbolo.
      const auraInput = q('#aura-search-input');
      q('#aura-symbol-btn')?.addEventListener('click', () => { state.auraOpen = !state.auraOpen; renderAfterPhone(); });
      auraInput?.addEventListener('focus', () => { if (!state.auraOpen) { state.auraOpen = true; renderAfterPhone(); } });
      auraInput?.addEventListener('click', () => { if (!state.auraOpen) { state.auraOpen = true; renderAfterPhone(); } });
      auraInput?.addEventListener('input', () => { state.auraDraft = auraInput.value; });
      const runAura = (text) => {
        const query = String(text || '').trim();
        if (!query) { if (!state.auraOpen) { state.auraOpen = true; renderAfterPhone(); } return; }
        state.auraOpen = true;
        state.auraDraft = '';
        state.auraQuery = query;
        state.intent = query;
        const accAura = currentAccount();
        const repeatIds = accAura ? F.repeatCandidates(accAura.passes || [], H.publicServiceCards(state.partnerRegistry)).map(r => r.card.id) : [];
        state.auraResults = F.auraRecommendations(H.publicServiceCards(state.partnerRegistry), query, {
          userCoords: state.usingLiveGps ? state.userCoords : null,
          favoriteIds: accAura ? accAura.favorites || [] : [],
          repeatIds
        });
        const intent = F.auraIntent(query);
        trackFunnel('busca', { categoryId: intent.categories[0] || '', resultCount: state.auraResults.length });
        state.auraMessages.push({ from: 'user', text: query });
        const scriptedReply = state.auraResults.length
          ? 'Encontré ' + state.auraResults.length + ' opción(es) activa(s) en el catálogo real. Elige una para reservar o verla en Servicios.'
          : 'Todavía no hay opciones activas para ese plan. No invento negocios ni precios; prueba otra categoría o zona.';
        // Aura conversacional (Gemini) solo si está habilitada en
        // aura-config.js; las tarjetas siguen siendo las del catálogo ACTIVE
        // determinista y ante cualquier fallo se usa la respuesta guionada.
        const auraAI = window.HXAuraAI;
        if (auraAI && auraAI.conversationalStatus(window.HX_AURA_CONFIG).ready) {
          const placeholder = { from: 'aura', text: 'Aura está pensando…' };
          state.auraMessages.push(placeholder);
          renderAfterPhone();
          auraAI.askAura({
            config: window.HX_AURA_CONFIG, mode: 'explorer', message: query,
            history: state.auraMessages.slice(-8),
            catalog: state.auraResults.map(r => ({
              id: r.card.id, name: r.card.name, categoryId: r.card.categoryId,
              zone: r.card.zone, priceFinal: r.card.finalPrice, schedule: r.card.schedule
            }))
          }).then(res => {
            placeholder.text = res && res.ok ? res.data.reply : scriptedReply;
            renderAfterPhone();
          }).catch(() => { placeholder.text = scriptedReply; renderAfterPhone(); });
          return;
        }
        state.auraMessages.push({ from: 'aura', text: scriptedReply });
        renderAfterPhone();
      };
      const sendAura = () => runAura(auraInput ? auraInput.value : state.auraDraft);
      q('#aura-search-submit')?.addEventListener('click', sendAura);
      auraInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendAura(); });
      q('#taxi-fab')?.addEventListener('click', () => {
        if (!hasSession) { state.intent = 'Pedir HYPE TAXI'; state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); return; }
        state.homeNav = 'Taxi'; state.quickTaxiSheet = true; state.hxDrawerOpen = false; state.walletOpen = false;
        state.taxiConfirmed = false; state.taxiPeopleOpen = false; renderAfterPhone();
      });
      q('#aura-close')?.addEventListener('click', () => { state.auraOpen = false; renderAfterPhone(); });
      qa('.aura-quick-btn').forEach(b => b.addEventListener('click', () => runAura(b.dataset.auraQuick)));
      q('#aura-go-register')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'register'; setScreen('auth'); });
      q('#aura-go-login')?.addEventListener('click', () => { state.authIntent = 'explorer'; state.authTab = 'login'; setScreen('auth'); });

      qa('.home-nav-btn').forEach(b => b.addEventListener('click', () => {
        state.homeNav = b.dataset.homeNav;
        state.auraOpen = false;
        state.hxDrawerOpen = state.homeNav === 'Servicios';
        state.walletOpen = state.homeNav === 'HYPE WALLET';
        state.quickTaxiSheet = state.homeNav === 'Taxi';
        if (state.quickTaxiSheet) { state.taxiConfirmed = false; state.taxiPeopleOpen = false; }
        renderAfterPhone();
      }));

      // Hoja Servicios Cover Flow v15
      (() => {
        const sheet = q('#hx-cover-sheet');
        if (!sheet) return;
        const deck = q('#cf-deck');
        let suppressClickUntil = 0;
        const setCategory = (dir) => {
          const next = H.nextExplorerCategory(state.selectedCategory, dir);
          state.selectedCategory = next.id;
          state.selectedServiceOption = next.items[0];
          state.cfFlippedId = ''; state.cfSlide = 0; state.cfOverlay = '';
          state.cfHints = false; state.cfCatFade = true;
          state.cfBooking.tableId = ''; state.cfBooking.unitId = '';
          renderAfterPhone();
        };
        if (deck) {
          deck.scrollTop = state.cfSlide * deck.clientHeight;
          let x0 = null, y0 = null;
          deck.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; });
          deck.addEventListener('pointerup', (e) => {
            if (x0 === null) return;
            const dx = e.clientX - x0, dy = e.clientY - y0;
            x0 = null;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              suppressClickUntil = Date.now() + 350;
              setCategory(dx < 0 ? 1 : -1);
            }
          });
          const markCurrent = () => {
            const idx = Math.round(deck.scrollTop / Math.max(1, deck.clientHeight));
            deck.querySelectorAll('[data-cf-slide]').forEach((el, i) => el.classList.toggle('is-current', i === idx));
          };
          markCurrent();
          deck.addEventListener('scroll', () => {
            markCurrent();
            const idx = Math.round(deck.scrollTop / Math.max(1, deck.clientHeight));
            if (idx !== state.cfSlide) {
              state.cfSlide = idx;
              const slide = deck.querySelector('[data-cf-slide="' + idx + '"]');
              if (slide) state.selectedServiceOption = slide.dataset.cfType;
            }
          }, { passive: true });
        }
        const drag = q('#cf-dragzone');
        if (drag) {
          let startY = null, dy = 0;
          drag.addEventListener('pointerdown', (e) => { startY = e.clientY; dy = 0; drag.setPointerCapture(e.pointerId); });
          drag.addEventListener('pointermove', (e) => {
            if (startY === null) return;
            dy = Math.max(0, e.clientY - startY);
            sheet.style.transform = 'translateY(' + dy + 'px)';
          });
          const endDrag = () => {
            if (startY === null) return;
            startY = null;
            if (dy > 90) { state.hxDrawerOpen = false; state.cfFlippedId = ''; state.cfOverlay = ''; renderAfterPhone(); }
            else sheet.style.transform = '';
          };
          drag.addEventListener('pointerup', endDrag);
          drag.addEventListener('pointercancel', endDrag);
        }
        // Píldora de categoría tocable: avanza a la siguiente con la misma
        // función del swipe (también con tarjeta girada, que se reinicia).
        q('#cf-cat-name')?.addEventListener('click', () => setCategory(1));
        q('#cf-hints-btn')?.addEventListener('click', () => {
          state.cfHints = !state.cfHints;
          if (state.cfHints) state.cfFlippedId = '';
          renderAfterPhone();
        });
        qa('[data-cf-flip]').forEach(b => b.addEventListener('click', () => {
          if (Date.now() < suppressClickUntil) return;
          state.cfFlippedId = b.dataset.cfFlip;
          state.cfSlide = Number(b.dataset.cfIdx) || 0;
          state.cfHints = false;
          const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === b.dataset.cfFlip);
          const first = card ? H.completeBoardingPoints(card)[0] : null;
          state.pendingBoardingPointId = first ? first.id : '';
          renderAfterPhone();
        }));
        qa('[data-cf-back]').forEach(el => el.addEventListener('click', (e) => {
          if (Date.now() < suppressClickUntil) return;
          if (e.target.closest('button, input, a, label')) return;
          state.cfFlippedId = ''; state.cfOverlay = '';
          renderAfterPhone();
        }));
        qa('[data-cf-chip]').forEach(b => b.addEventListener('click', () => {
          const [field, value] = b.dataset.cfChip.split('|');
          state.cfBooking[field] = value;
          renderAfterPhone();
        }));
        qa('[data-cf-step]').forEach(b => b.addEventListener('click', () => {
          const [field, delta] = b.dataset.cfStep.split('|');
          const max = field === 'people' ? 30 : 20;
          state.cfBooking[field] = Math.max(1, Math.min(max, (state.cfBooking[field] || 1) + Number(delta)));
          renderAfterPhone();
        }));
        qa('[data-cf-allergy]').forEach(b => b.addEventListener('click', () => {
          const a = b.dataset.cfAllergy;
          if (a === 'Ninguna') state.cfBooking.allergies = [];
          else state.cfBooking.allergies = state.cfBooking.allergies.includes(a)
            ? state.cfBooking.allergies.filter(x => x !== a)
            : [...state.cfBooking.allergies, a];
          renderAfterPhone();
        }));
        qa('[data-cf-boarding]').forEach(b => b.addEventListener('click', () => {
          state.pendingBoardingPointId = b.dataset.cfBoarding;
          renderAfterPhone();
        }));
        qa('[data-cf-overlay]').forEach(b => b.addEventListener('click', () => {
          state.cfOverlay = b.dataset.cfOverlay;
          renderAfterPhone();
        }));
        qa('[data-cf-close-overlay]').forEach(b => b.addEventListener('click', () => {
          state.cfOverlay = '';
          renderAfterPhone();
        }));
        qa('[data-cf-table]').forEach(b => b.addEventListener('click', () => {
          state.cfBooking.tableId = b.dataset.cfTable;
          renderAfterPhone();
        }));
        qa('[data-cf-unit]').forEach(b => b.addEventListener('click', () => {
          state.cfBooking.unitId = b.dataset.cfUnit;
          renderAfterPhone();
        }));
        qa('[data-cf-unitfilter]').forEach(b => b.addEventListener('click', () => {
          state.cfBooking.unitFilter = b.dataset.cfUnitfilter;
          renderAfterPhone();
        }));
        q('[data-cf-loc-focus]')?.addEventListener('click', () => {
          const card = H.publicServiceCards(state.partnerRegistry).find(c => c.id === state.cfFlippedId);
          const loc = card ? H.serviceLocationFor(card) : null;
          state.hxDrawerOpen = false; state.cfOverlay = ''; state.cfFlippedId = '';
          if (card) state.selectedMapPinId = card.id;
          renderAfterPhone();
          if (loc && loc.hasPin && mapState.map) {
            mapState.map.flyTo({ center: [loc.lng, loc.lat], zoom: 14, duration: 650 });
          }
        });
        qa('[data-cf-confirm]').forEach(b => b.addEventListener('click', () => {
          if (Date.now() < suppressClickUntil) return;
          reserveCardById(b.dataset.cfConfirm, state.pendingBoardingPointId, { ...state.cfBooking });
        }));
      })();
      q('#services-collab-cta')?.addEventListener('click', () => {
        state.hxDrawerOpen = false;
        if (acc && (Object.keys(acc.lines).length > 0 || acc.services.length > 0)) setScreen('partner-dashboard');
        else { state.authIntent = 'ally'; state.authTab = 'register'; setScreen('auth'); }
      });

      // Sección completa HYPE WALLET
      q('#close-wallet')?.addEventListener('click', () => { state.walletOpen = false; state.walletDetailFolio = ''; renderAfterPhone(); });
      qa('[data-wallet-tab]').forEach(b => b.addEventListener('click', () => {
        state.walletTab = b.dataset.walletTab; state.walletExpandedFolio = ''; renderAfterPhone();
      }));
      q('#wallet-stack-toggle')?.addEventListener('click', () => {
        state.walletContracted = !state.walletContracted;
        if (state.walletContracted) state.walletExpandedFolio = '';
        renderAfterPhone();
      });
      qa('[data-wallet-expand]').forEach(b => b.addEventListener('click', () => {
        state.walletExpandedFolio = state.walletExpandedFolio === b.dataset.walletExpand ? '' : b.dataset.walletExpand;
        renderAfterPhone();
      }));
      qa('[data-wallet-open-pass]').forEach(b => b.addEventListener('click', () => {
        state.walletDetailFolio = b.dataset.walletOpenPass; renderAfterPhone();
      }));
      q('#wallet-back')?.addEventListener('click', () => { state.walletDetailFolio = ''; renderAfterPhone(); });
      q('#wallet-contract-pass')?.addEventListener('click', () => {
        const folio = state.walletDetailFolio;
        const acc2 = currentAccount();
        const pass2 = acc2 && (acc2.passes || []).find(p => p.folio === folio);
        state.walletDetailFolio = '';
        state.walletContracted = true;
        state.walletExpandedFolio = folio;
        if (pass2) state.walletTab = F.passBucket(pass2);
        renderAfterPhone();
      });
      qa('[data-review-star]').forEach(b => b.addEventListener('click', () => {
        const [folio, n] = b.dataset.reviewStar.split('|');
        const textEl = document.querySelector('[data-review-text="' + folio + '"]');
        state.reviewStars[folio] = Number(n);
        state.reviewNotice = '';
        renderAfterPhone();
        const again = document.querySelector('[data-review-text="' + folio + '"]');
        if (again && textEl) again.value = textEl.value;
      }));
      qa('[data-review-submit]').forEach(b => b.addEventListener('click', () => {
        const accR = currentAccount();
        const passR = accR && (accR.passes || []).find(x => x.folio === b.dataset.reviewSubmit);
        const textEl = document.querySelector('[data-review-text="' + b.dataset.reviewSubmit + '"]');
        const res = H.createReview(accR, passR, { stars: state.reviewStars[b.dataset.reviewSubmit] || 0,
          text: textEl ? textEl.value : '' });
        state.reviewNotice = res.ok ? 'Reseña publicada. Gracias por usar Hype.' : res.error;
        if (res.ok) savePartnerRegistry();
        renderAfterPhone();
      }));
      // Pago de la reserva: efectivo o tarjeta antes de crear el pase QR.
      qa('.pay-method-btn').forEach(b => b.addEventListener('click', () => { state.payMethod = b.dataset.payMethod; renderAfterPhone(); }));
      qa('[data-boarding-choice]').forEach(b => b.addEventListener('click', () => {
        state.pendingBoardingPointId = b.dataset.boardingChoice;
        renderAfterPhone();
      }));
      q('#pay-cancel')?.addEventListener('click', () => {
        state.pendingReserveCardId = '';
        state.pendingBoardingPointId = '';
        renderAfterPhone();
      });
      q('#pay-confirm')?.addEventListener('click', confirmReserveWithPayment);

      // Hoja HYPE TAXI
      q('#taxi-mark-cancel')?.addEventListener('click', () => { state.taxiMarking = ''; renderAfterPhone(); });
      q('#close-taxi')?.addEventListener('click', () => { state.quickTaxiSheet = false; state.taxiMarking = ''; renderAfterPhone(); });
      const originInput = q('#taxi-origin');
      const destInput = q('#taxi-dest');
      originInput?.addEventListener('input', () => { state.taxiOrigin = originInput.value; });
      destInput?.addEventListener('input', () => {
        state.taxiDest = destInput.value;
        const btn = q('#taxi-confirm');
        if (btn) btn.disabled = !state.taxiDest.trim();
      });
      qa('.taxi-mark-btn').forEach(b => b.addEventListener('click', () => {
        state.taxiMarking = state.taxiMarking === b.dataset.taxiMark ? '' : b.dataset.taxiMark;
        renderAfterPhone();
      }));
      qa('.taxi-type-btn').forEach(b => b.addEventListener('click', () => {
        state.taxiType = b.dataset.taxiType;
        state.taxiPeopleOpen = true;
        renderAfterPhone();
      }));
      qa('.bypro-mode-btn').forEach(b => b.addEventListener('click', () => { state.byproMode = b.dataset.byproMode; renderAfterPhone(); }));
      qa('.bypro-vehicle-btn').forEach(b => b.addEventListener('click', () => { state.byproVehicle = b.dataset.byproVehicle; renderAfterPhone(); }));
      q('#bypro-itinerary')?.addEventListener('input', (e) => { state.byproItinerary = e.target.value; });
      q('#bypro-pickup')?.addEventListener('input', (e) => { state.byproPickup = e.target.value; });
      q('#bypro-return')?.addEventListener('input', (e) => { state.byproReturn = e.target.value; });
      q('#taxi-minus')?.addEventListener('click', () => { state.taxiPeople = Math.max(1, state.taxiPeople - 1); renderAfterPhone(); });
      q('#taxi-plus')?.addEventListener('click', () => { state.taxiPeople = Math.min(12, state.taxiPeople + 1); renderAfterPhone(); });
      q('#taxi-mesa')?.addEventListener('click', () => {
        state.quickTaxiSheet = false;
        state.taxiMarking = '';
        state.homeNav = 'Servicios';
        state.hxDrawerOpen = true;
        state.selectedCategory = 'mesas-clubes';
        state.selectedServiceOption = 'Restaurantes';
        renderAfterPhone();
      });
      q('#taxi-confirm')?.addEventListener('click', requestTaxiTrip);
      q('#taxi-done')?.addEventListener('click', () => { state.quickTaxiSheet = false; state.taxiConfirmed = false; renderAfterPhone(); });

    }

    // Corte de boleto: solo cuando el pase pasa a Usado con Wallet abierta
    // y su detalle visible. Sin sello; queda el comprobante en Historial.
    function syncWalletPassTransitions() {
      const acc = currentAccount();
      if (!acc) return;
      (Array.isArray(acc.passes) ? acc.passes : []).forEach(pass => {
        if (!pass || typeof pass !== 'object' || !pass.folio) return;
        const prev = state.walletPassSeen[pass.folio];
        if (prev && prev !== 'Usado' && pass.status === 'Usado'
          && state.walletOpen && state.walletDetailFolio === pass.folio
          && state.walletTearingFolio !== pass.folio) {
          state.walletTearingFolio = pass.folio;
          if (navigator.vibrate) navigator.vibrate(35);
          setTimeout(() => {
            if (state.walletTearingFolio === pass.folio) {
              state.walletTearingFolio = '';
              state.walletTab = 'historial';
              renderAfterPhone();
            }
          }, 1600);
        }
        state.walletPassSeen[pass.folio] = pass.status;
      });
    }
    let hxRenderRecovering = false;
    function hxMarkPainted() {
      const box = document.getElementById('phone-native');
      const text = box ? String(box.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (text.length > 12 && !document.getElementById('hx-boot-splash')) {
        window.__hxPainted = true;
        if (window.__hxBootWatchdog) { clearTimeout(window.__hxBootWatchdog); window.__hxBootWatchdog = null; }
      }
    }
    function hxBootNotice(err) {
      window.__hxBootError = bootErrorText(err);
      const host = document.getElementById('phone-native');
      if (host) host.innerHTML = '<div style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#000;color:#fff;font-family:system-ui,sans-serif;padding:24px;text-align:center;z-index:9999">'
        + '<div style="font-size:24px;letter-spacing:.18em"><strong>HYPE</strong> <span style="font-weight:200">XPERIENCE</span></div>'
        + '<div style="opacity:.75;font-size:15px">Algo no cargó en este dispositivo. Recarga para intentarlo de nuevo.</div>'
        + '<div style="opacity:.55;font-size:11px;max-width:320px;word-break:break-word;user-select:all;-webkit-user-select:all">' + escHtml(window.__hxBootError) + '</div>'
        + '<button type="button" onclick="location.reload()" style="padding:12px 28px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-weight:700;font-size:15px">Recargar</button></div>';
    }
    // Todo render pasa por aquí, también los asíncronos de la nube: si uno
    // truena a mitad (mapa pintado, UI vacía = negro mudo, Pedro
    // 2026-12-30), se sanea el estado y se reintenta en Explorar; si el
    // reintento también truena, aviso con el error real. Nunca negro mudo.
    function renderAfterPhone() {
      try {
        renderAfterPhoneInner();
        hxMarkPainted();
      } catch (err) {
        if (window.console) console.error('HX render', err);
        if (hxRenderRecovering) { hxBootNotice(err); return; }
        hxRenderRecovering = true;
        try {
          sanitizeStateForBoot(true);
          renderAfterPhoneInner();
          hxMarkPainted();
        } catch (err2) {
          hxBootNotice(err2);
        } finally { hxRenderRecovering = false; }
      }
    }
    function renderAfterPhoneInner() {
      const labBox = document.getElementById('phone-after');
      const natBox = document.getElementById('phone-native');
      const nativeShell = document.getElementById('native-app-shell');
      const labShell = document.getElementById('lab-shell');

      if (state.nativeMode) {
        nativeShell?.classList.remove('hidden');
        labShell?.classList.add('hidden');
        if (labBox && labBox.innerHTML !== '') {
          if (mapState.canvasEl && labBox.contains(mapState.canvasEl)) destroyMap();
          labBox.innerHTML = '';
        }
      } else {
        nativeShell?.classList.add('hidden');
        labShell?.classList.remove('hidden');
        if (natBox && natBox.innerHTML !== '') {
          if (mapState.canvasEl && natBox.contains(mapState.canvasEl)) destroyMap();
          natBox.innerHTML = '';
        }
      }

      const box = state.nativeMode ? natBox : labBox;
      if (!box) return;
      // Preserva scroll al re-renderizar la misma pantalla (chips, días, campos).
      const prevScrollEl = box.querySelector('[data-scroll-keep]');
      const prevScroll = prevScrollEl ? prevScrollEl.scrollTop : null;
      const prevScrollKey = prevScrollEl ? prevScrollEl.dataset.scrollKeep : '';
      destroyMiniMaps();

      if (state.screen === 'onboarding') {
        state.screen = 'auth';
        if (!state.authIntent) state.authIntent = 'ally';
      }
      if (state.screen !== 'home' && mapState.map) destroyMap();

      const isNight = state.glassTheme === 'night';
      box.className = state.nativeMode
        ? `w-full h-full flex flex-col relative overflow-hidden transition-all duration-300 ${isNight ? 'lg-backdrop-night lg-night' : 'lg-backdrop-day lg-day'}`
        : `w-full h-[700px] rounded-[36px] border-[6px] border-slate-900 shadow-2xl overflow-hidden flex flex-col relative transition-all duration-300 ${isNight ? 'lg-backdrop-night lg-night' : 'lg-backdrop-day lg-day'}`;

      box.classList.add('hx-has-rail');
      syncWalletPassTransitions();
      if (state.screen === 'home') renderHome(box);
      else {
        renderAfterScreens(box);
        if (state.screen !== 'checkout') {
          box.insertAdjacentHTML('beforeend', hxChromeHtml());
          bindHxChrome(box);
        }
      }
      bindFeatureButtons(box);
      renderQrCodes(box);
      if (state.dashFocus) {
        const focusSel = state.dashFocus;
        state.dashFocus = '';
        requestAnimationFrame(() => {
          const el = box.querySelector(focusSel);
          if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (el.focus) el.focus({ preventScroll: true }); }
        });
      }
      if (state.driverQrCameraOpen && state.screen === 'partner-dashboard') {
        requestAnimationFrame(() => startDriverQrCamera());
      }
      renderPickerOverlay(box);
      const nextScrollEl = box.querySelector('[data-scroll-keep]');
      if (nextScrollEl) {
        if (state.chatScrollBottom) {
          state.chatScrollBottom = false;
          requestAnimationFrame(() => { nextScrollEl.scrollTop = nextScrollEl.scrollHeight; });
        } else if (prevScroll != null && prevScrollKey === nextScrollEl.dataset.scrollKeep) {
          nextScrollEl.scrollTop = prevScroll;
        }
      }
    }

    function renderSidebar() {
      const info = heuristicsByScreen[state.screen] || heuristicsByScreen.home;
      document.getElementById('panel-title').textContent = info.title;
      document.getElementById('heuristics-list').innerHTML = info.items.map(it => `
        <div class="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 space-y-1.5 text-xs">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-[var(--foreground)]">${it.name}</span>
            <span class="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] font-mono font-semibold text-[var(--success)]">${it.code}</span>
          </div>
          <div class="text-[var(--muted-foreground)] flex items-start gap-1.5">
            <span class="text-[var(--warning)] mt-0.5">${ic('alert', 'w-3.5 h-3.5')}</span>
            <span>${it.before}</span>
          </div>
          <div class="text-[var(--foreground)] font-medium pt-1.5 border-t border-[var(--border)] flex items-start gap-1.5">
            <span class="text-[var(--success)] mt-0.5">${ic('check', 'w-3.5 h-3.5')}</span>
            <span>${it.after}</span>
          </div>
        </div>
      `).join('');
    }

    function renderPhones() {
      const bCol = document.getElementById('before-col');
      const aCol = document.getElementById('after-col');

      if (state.mode === 'after') {
        bCol.classList.add('hidden');
        aCol.classList.remove('hidden');
      } else if (state.mode === 'before') {
        aCol.classList.add('hidden');
        bCol.classList.remove('hidden');
      } else {
        bCol.classList.remove('hidden');
        aCol.classList.remove('hidden');
      }

      const themeBtn = document.getElementById('glass-theme-btn');
      if (themeBtn) {
        themeBtn.innerHTML = state.glassTheme === 'day'
          ? `${ic('sun', 'w-3.5 h-3.5')}<span>Cristal Día</span>`
          : `${ic('moon', 'w-3.5 h-3.5')}<span>Cristal Noche</span>`;
      }

      renderBeforePhone();
      renderAfterPhone();
      renderSidebar();

      document.querySelectorAll('.scr-btn').forEach(btn => {
        const active = btn.dataset.screen === state.screen;
        btn.className = active
          ? 'scr-btn text-xs px-3 py-1.5 rounded-lg font-semibold border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] transition'
          : 'scr-btn text-xs px-3 py-1.5 rounded-lg font-medium border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition';
      });

      document.querySelectorAll('.mode-btn').forEach(btn => {
        const active = btn.dataset.mode === state.mode;
        btn.className = active
          ? 'mode-btn text-xs px-3 py-1.5 rounded-md font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] transition'
          : 'mode-btn text-xs px-3 py-1.5 rounded-md font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition';
      });
    }

    function setScreen(scr) {
      if (scr !== 'account') state.modeMenuOpen = false;
      if (scr !== state.screen) state.notificationsOpen = false;
      if (['staff-invite', 'staff-space', 'admin-review', 'partner-dashboard', 'partner-interview'].includes(scr)) clearCheckoutIntent();
      if (scr === 'checkout' && !hasValidCheckoutIntent()) {
        state.screen = 'home';
        state.searchFeedback = 'Elige un servicio y toca Reservar para confirmar una reservación.';
        renderPhones();
        return;
      }
      state.screen = scr;
      window.trackUXEvent?.('ux_screen_view', { screen_name: scr });
      renderPhones();
    }

    document.getElementById('glass-theme-btn')?.addEventListener('click', () => {
      state.glassTheme = state.glassTheme === 'day' ? 'night' : 'day';
      renderPhones();
    });

    document.querySelectorAll('.scr-btn').forEach(btn => {
      btn.addEventListener('click', () => setScreen(btn.dataset.screen));
    });

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        renderPhones();
      });
    });

    
    // ===== Nube: Firebase Auth + Firestore (cualquier dispositivo) =====
    function cloudAuthError(err) {
      const code = (err && err.code) || '';
      if (code.includes('email-already-in-use')) return 'Ya existe una cuenta con ese correo. Inicia sesión.';
      if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) return 'Correo o contraseña incorrectos.';
      if (code.includes('weak-password')) return 'La contraseña debe tener al menos 8 caracteres.';
      if (code.includes('invalid-email')) return 'Escribe un correo válido.';
      if (code.includes('popup-closed') || code.includes('cancelled')) return 'Se cerró la ventana de Google. Inténtalo de nuevo.';
      if (code.includes('network')) return 'Sin conexión. Revisa tu señal e inténtalo de nuevo.';
      if (code.includes('operation-not-allowed')) return 'Ese método de acceso aún no está habilitado en Firebase Console (Authentication).';
      return 'No se pudo completar el acceso. Inténtalo de nuevo.';
    }
    function upsertAccount(account) {
      const idx = state.partnerRegistry.findIndex(a => a.id === account.id);
      if (idx >= 0) state.partnerRegistry[idx] = account;
      else state.partnerRegistry.push(account);
      return account;
    }
    // Pases emitidos a mi nombre: entran al registro para analítica/escaneo
    // sin mezclarse con mi wallet (cuenta contenedora parcial, no se sube).
    function syncIssuedIntoRegistry(ownerId, issued) {
      const holderId = 'cloud-issued-' + ownerId;
      let holder = state.partnerRegistry.find(a => a.id === holderId);
      if (!holder) {
        holder = { id: holderId, name: '', email: '', whatsapp: '', lines: {}, media: {},
          services: [], passes: [], staff: [], profile: { photo: '', birthday: '', phone: '', allergies: [] },
          audit: [], _cloudPartial: true };
        state.partnerRegistry.push(holder);
      }
      holder.passes = window.HXCloud.mergePasses(holder.passes, issued || [], null);
      // Refleja decisiones/uso en cualquier copia local del mismo folio.
      for (const incoming of issued || []) {
        for (const acc of state.partnerRegistry) {
          const local = (acc.passes || []).find(p => p.folio === incoming.folio);
          if (local && acc.id !== holderId) Object.assign(local, incoming);
        }
      }
    }
    function navigateAfterCloudAuth() {
      const pending = state.pendingAuth;
      state.pendingAuth = null;
      state.authMessage = '';
      if ((pending && pending.staffInvite) || state.authIntent === 'staff-invite'
          || state.staffInviteToken || state.staffInviteCode) {
        clearCheckoutIntent();
        state.authIntent = null;
        setScreen('staff-invite');
        loadStaffInvitePreview();
        return;
      }
      if (urlParams.get('admin') === '1') { setScreen('admin-review'); return; }
      if (scanStaffMembership() && !(currentAccount() && (Object.keys(currentAccount().lines || {}).length || (currentAccount().services || []).length))) {
        openStaffSpace(scanStaffMembership());
        return;
      }
      if (isFleetWorkerOnly(currentAccount())) {
        state.driverShell = true; state.dashModule = 'conductor'; state.driverSection = 'conductor';
        state.accountMode = 'aliado'; setScreen('partner-dashboard'); return;
      }
      if (!pending) {
        // Sesión restaurada al recargar: si sigue en la pantalla de acceso,
        // entra al mapa liberado en vez de quedarse en "Conectando…".
        if (state.screen === 'auth' || state.screen === 'register') {
          state.accountMode = 'explorador';
          setScreen('home');
        } else renderPhones();
        return;
      }
      if (pending.allyMode || state.authIntent === 'ally' || state.authIntent === 'interview' || state.authIntent === 'dashboard') {
        state.accountMode = 'aliado';
        setScreen('partner-dashboard');
      } else if (hasValidCheckoutIntent()) {
        state.accountMode = 'explorador';
        resumeCheckoutIntent();
      } else {
        state.accountMode = 'explorador';
        state.searchFeedback = state.intent
          ? 'Listo. Conservé tu plan: “' + state.intent + '”. Ya puedes reservar y usar Servicios, HYPE WALLET y Taxi.'
          : 'Listo. Ya puedes reservar y usar Servicios, HYPE WALLET y Taxi.';
        setScreen('home');
      }
      state.authIntent = null;
    }
    async function handleCloudUser(user, isAdmin) {
      state.cloudUser = user;
      state.cloudIsAdmin = !!isAdmin;
      if (!user) {
        state.cloudReady = false;
        // Sin sesión en nube no se confía la sesión local: invitado explora,
        // y lo local queda guardado para migrar al iniciar sesión.
        state.session = null;
        state.fleetAssignment = null;
        state.staffMemberships = [];
        state.staffShell = false;
        state.driverShell = false;
        state.cloudStatus = navigator.onLine === false ? 'sin-senal' : 'guardado';
        renderPhones();
        return;
      }
      const cloud = window.HXCloud.cloud;
      try {
        let account = await cloud.loadAccount(user.uid);
        const pending = state.pendingAuth || {};
        // Escritura al iniciar solo si hay algo nuevo que subir (cuenta
        // nueva, migración o datos del registro). Antes cada arranque
        // reescribía la cuenta y encolaba todas las cuentas del admin;
        // cualquier documento rechazado disparaba «No se pudo guardar
        // en la nube» al entrar, sin que el usuario hubiera hecho nada.
        let needsCloudSave = !account._existsInCloud;
        if (!account._existsInCloud) {
          account.name = pending.name || user.displayName || account.name || '';
          account.email = (user.email || '').toLowerCase();
          if (pending.whatsapp) account.whatsapp = pending.whatsapp;
          if (pending.isRegister) {
            account.termsVersion = '2026-12-13';
            account.termsAcceptedAt = new Date().toISOString();
            account.marketingOptIn = !!pending.marketingOptIn;
          }
        }
        if (!account.email && user.email) { account.email = user.email.toLowerCase(); needsCloudSave = true; }
        // Migración: cuenta local de este dispositivo con el mismo correo
        // (o la de la sesión local) se fusiona sin duplicar ni perder fotos.
        const local = window.HXCloud.findLocalToMigrate(state.partnerRegistry, user.uid, account.email);
        let downgraded = [];
        if (local && local.migratedToUid !== user.uid) {
          const merged = window.HXCloud.mergeLocalIntoCloud(account, local);
          const prepared = window.HXCloud.prepareForFirstCloudSave(merged, account, isAdmin);
          account = prepared.account;
          downgraded = prepared.downgraded;
          account.migratedFromLocalId = local.id;
          needsCloudSave = true;
          local.migratedToUid = user.uid;
          if (downgraded.length) {
            state.cloudNotice = 'Tus datos locales se subieron a la nube. Lo que estaba activo quedó en revisión para que One By Pro lo reactive una vez.';
          } else {
            state.cloudNotice = 'Tus datos de este dispositivo se subieron a la nube.';
          }
        }
        if (pending.isRegister && state.guestPhoto && !account.profile.photo) { account.profile.photo = state.guestPhoto; needsCloudSave = true; }
        if (pending.isRegister && state.profileAllergies.length && !account.profile.allergies.length) {
          account.profile.allergies = state.profileAllergies.slice();
          needsCloudSave = true;
        }
        try { window.HypeServices.ensureAccountShape(account); } catch (_) {}
        upsertAccount(account);
        syncIssuedIntoRegistry(user.uid, account._issuedPasses);
        if (isAdmin) {
          const all = await cloud.loadAllAccounts();
          for (const acc of all) {
            if (!acc || typeof acc !== 'object' || acc.id === user.uid) continue;
            try { window.HypeServices.ensureAccountShape(acc); } catch (_) { continue; }
            upsertAccount(acc);
            syncIssuedIntoRegistry(acc.id, acc._issuedPasses);
          }
        }
        state.session = { accountId: user.uid };
        saveSession();
        state.profileAllergies = (account.profile.allergies || []).slice();
        state.checkedBookingProfileAllergies = state.profileAllergies.slice();
        state.cloudReady = true;
        await loadMyStaffAccess(account);
        if (isAdmin && cloud.loadFunnelEvents) {
          state.funnelCloudEvents = await cloud.loadFunnelEvents(500);
        }
        // Primera escritura solo cuando crea documentos o sube migración
        // o datos del registro; un arranque normal no escribe nada.
        if (needsCloudSave) {
          await cloud.saveAccount(account, { allyIsNew: !account._existsInCloud, migratedFromLocalId: account.migratedFromLocalId });
          account._existsInCloud = true;
        }
        savePartnerRegistry({ localOnly: true });
        state.cloudStatus = 'guardado';
        setupTripSubscriptions(account);
      } catch (_) {
        state.cloudReady = false;
        state.authMessage = '';
        state.cloudStatus = navigator.onLine === false ? 'sin-senal' : 'error-guardado';
        state.cloudNotice = navigator.onLine === false
          ? 'Sin señal: tus datos locales siguen en este dispositivo y se sincronizarán al volver la señal.'
          : 'Hubo un error al cargar tu cuenta de la nube. Tus datos locales siguen en este dispositivo; reintenta cuando puedas.';
      }
      navigateAfterCloudAuth();
    }
    function refreshCloudData() {
      if (!state.cloudEnabled || !window.HXCloud) return;
      const cloud = window.HXCloud.cloud;
      cloud.loadPublicCatalog().then((catalog) => {
        for (const acc of catalog) {
          if (!isPlainObj(acc)) continue;
          try { window.HypeServices.ensureAccountShape(acc); } catch (_) { continue; }
          if (state.cloudUser && acc.id === state.cloudUser.uid) continue;
          const existing = state.partnerRegistry.find(a => a && a.id === acc.id);
          if (!existing) state.partnerRegistry.push(acc);
          else if (existing._cloudPartial) upsertAccount(acc);
        }
        cacheOfflineSnapshot();
        renderPhones();
      }).catch(() => {});
      const acc = currentAccount();
      if (state.cloudUser && acc) setupTripSubscriptions(acc);
    }
    let cloudWired = false;
    function initCloud() {
      if (cloudWired) return;
      cloudWired = true;
      trackFunnel('entra', {});
      window.addEventListener('offline', () => {
        state.cloudStatus = 'sin-senal';
        cacheOfflineSnapshot();
        renderAfterPhone();
      });
      window.addEventListener('online', async () => {
        state.cloudStatus = 'guardando';
        renderAfterPhone();
        if (window.HXCloud && window.HXCloud.cloud.retrySave) {
          const res = await window.HXCloud.cloud.retrySave();
          state.cloudStatus = res.ok ? 'guardado' : 'error-guardado';
        }
        refreshCloudData();
        renderAfterPhone();
      });
      if (!state.cloudEnabled || !window.HXCloud) {
        // Firebase carga sin bloquear el pintado (index): cuando su CDN
        // llega, firebase-init avisa y la nube se conecta tarde, sin
        // recargar. Mientras tanto la app pinta en modo local.
        window.__hxCloudLateInit = () => {
          if (!window.HX_CLOUD_ENABLED || state.cloudEnabled) return;
          state.cloudEnabled = true;
          state.cloudStatus = 'conectando';
          cloudWired = false;
          initCloud();
          renderAfterPhone();
        };
        return;
      }
      const cloud = window.HXCloud.cloud;
      cloud.onStatus((s) => { state.cloudStatus = navigator.onLine === false ? 'sin-senal' : s; });
      if (cloud.onReadStatus) cloud.onReadStatus((s) => {
        const wasError = state.cloudReadStatus === 'error-lectura';
        state.cloudReadStatus = s;
        if (s === 'error-lectura' && !wasError) state.cloudBannerDismissed = false;
        renderAfterPhone();
      });
      // Catálogo público ACTIVE: el invitado ve negocios reales desde
      // cualquier lugar, sin cuenta.
      cloud.loadPublicCatalog().then((catalog) => {
        for (const acc of catalog) {
          if (!isPlainObj(acc)) continue;
          try { window.HypeServices.ensureAccountShape(acc); } catch (_) { continue; }
          if (state.cloudUser && acc.id === state.cloudUser.uid) continue;
          const existing = state.partnerRegistry.find(a => a && a.id === acc.id);
          if (!existing) state.partnerRegistry.push(acc);
          else if (existing._cloudPartial) upsertAccount(acc);
        }
        cacheOfflineSnapshot();
        renderPhones();
      }).catch(() => {
        state.cloudStatus = navigator.onLine === false ? 'sin-senal' : state.cloudStatus;
      });
      // Conductores en línea en vivo para el mapa (también sin cuenta).
      subscribeDriverLocationsLive();
      cloud.onAuth((user, isAdmin) => { handleCloudUser(user, isAdmin); });
    }

    setInterval(() => {
      if (state.screen !== 'partner-dashboard' || state.dashModule !== 'conductor' || state.driverSection !== 'conductor') return;
      const uid = state.cloudUser && state.cloudUser.uid;
      const incoming = state.driverOnline && (state.driverTrips || []).some(t => t.status === 'SOLICITADO' && !(t.rejectedBy || []).includes(uid));
      const active = driverActiveTrip();
      if (incoming || (active && active.status === 'LLEGO')) renderAfterPhone();
    }, 1000);

    function bootErrorText(err) {
      const name = (err && err.name) || 'Error';
      const msg = (err && err.message) || String(err || '');
      const line = err && err.stack ? String(err.stack).split('\n').slice(1, 3).join(' ').trim() : '';
      return (name + ': ' + msg + (line ? ' · ' + line : '')).slice(0, 400);
    }
    function sanitizeStateForBoot(keepScreen) {
      // Última red: sanea en memoria por pieza. Al arrancar vuelve a
      // Explorar; en un render posterior conserva la pantalla pedida
      // para no disfrazar un fallo del panel como «ir al mapa».
      // No borra claves locales: sesión y pases válidos se conservan.
      state.partnerRegistry = cleanObjectList(state.partnerRegistry).map(acc => {
        try { return window.HypeServices.ensureAccountShape(acc); } catch (_) { return acc; }
      });
      state.myTrips = cleanObjectList(state.myTrips);
      state.driverTrips = cleanObjectList(state.driverTrips);
      state.driverLocations = cleanObjectList(state.driverLocations);
      if (!isPlainObj(state.session) || typeof state.session.accountId !== 'string') state.session = null;
      if (!keepScreen) {
        state.screen = 'home';
        state.walletOpen = false;
        state.hxDrawerOpen = false;
        state.quickTaxiSheet = false;
        state.exploreFace = 'map';
      }
      state.notificationsOpen = false;
      state.modeMenuOpen = false;
    }
    try {
      renderPhones();
      hxMarkPainted();
    } catch (err) {
      // Nunca pantalla negra muda ni aviso como primera salida: si el
      // primer pintado truena con el estado guardado, se sanea por
      // pieza y se reintenta pintando como explorador/invitado.
      if (window.console) console.error('HX boot render', err);
      window.__hxBootError = bootErrorText(err);
      try {
        sanitizeStateForBoot();
        renderPhones();
        hxMarkPainted();
      } catch (err2) {
        if (window.console) console.error('HX boot render retry', err2);
        window.__hxBootError = bootErrorText(err2);
        const host = document.getElementById('phone-native');
        if (host) host.innerHTML = '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#000;color:#fff;font-family:system-ui,sans-serif;padding:24px;text-align:center">'
          + '<div style="font-size:24px;letter-spacing:.18em"><strong>HYPE</strong> <span style="font-weight:200">XPERIENCE</span></div>'
          + '<div style="opacity:.75;font-size:15px">Algo no cargó en este dispositivo. Recarga para intentarlo de nuevo.</div>'
          + '<div style="opacity:.55;font-size:11px;max-width:320px;word-break:break-word;user-select:all;-webkit-user-select:all">' + escHtml(window.__hxBootError) + '</div>'
          + '<button type="button" onclick="location.reload()" style="padding:12px 28px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font-weight:700;font-size:15px">Recargar</button></div>';
      }
    }
    initCloud();
    if (state.screen === 'staff-invite') loadStaffInvitePreview();
