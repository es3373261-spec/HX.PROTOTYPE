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
      ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2.5 2.5 0 0 0 0-5Z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
      bed: '<path d="M3 18v-8"/><path d="M3 14h18v4"/><path d="M3 16h18"/><path d="M6 14v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M21 14v-1a3 3 0 0 0-3-3h-4"/>'
    };

    function ic(name, cls = 'w-4 h-4') {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="${cls} shrink-0 inline-block">${SVG_PATHS[name] || ''}</svg>`;
    }

    const ALL_PROFILE_ALLERGIES = ['Mariscos', 'Nueces', 'Gluten', 'Lactosa'];
    const GUEST_ALLERGY_OPTIONS = ['Sin lactosa', 'Sin gluten', 'Cacahuate', 'Vegano'];

    // Coordenadas GPS reales en Acapulco Diamante / Cabo Marqués / Puerto Marqués
    const DEFAULT_USER_COORDS = { lat: 16.7916, lng: -99.8258, label: 'Tú · Hotel Princess' };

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
    // URL única de la app: toda la navegación es interna; solo admin conserva su acceso separado.
    if (urlParams.get('admin') !== '1' && window.history?.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + '?native=1');
    }
    const escHtml = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    function loadPartnerRegistry() {
      try {
        const raw = localStorage.getItem('hx_partner_registry_v3');
        if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed)) return parsed; }
      } catch (_) {}
      return window.HypeServices.createRegistry(); // desde cero: sin cuentas demo
    }
    function loadSession() {
      try { return JSON.parse(localStorage.getItem('hx_session_v1') || 'null'); } catch (_) { return null; }
    }
    function savePartnerRegistry() {
      try { localStorage.setItem('hx_partner_registry_v3', JSON.stringify(state.partnerRegistry)); } catch (_) {}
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
      screen: urlParams.get('admin') === '1' ? 'admin-review'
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
      selectedOffer: null,
      mode: 'after',
      glassTheme: 'day',
      nativeMode: new URLSearchParams(window.location.search).get('native') === '1',

      userCoords: { ...DEFAULT_USER_COORDS },
      usingLiveGps: false,
      selectedPinId: 'cello',
      hxDrawerOpen: false,
      pinCardMinimized: false,
      hxWhenMode: 'Ahora',
      quickTaxiSheet: false,
      selectedCategory: 'movilidad',
      mobilityTab: 'directo',
      auraOpen: false,
      auraDraft: '',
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

      profileAllergies: ['Mariscos', 'Nueces'],
      checkedBookingProfileAllergies: ['Mariscos', 'Nueces'],
      allergyScope: 'owner_and_guests',
      guestAllergies: ['Sin lactosa'],

      restaurant: 'Cello at Banyan Tree',
      timeSlot: '11:00 p. m.',
      editingSlot: false,
      showHelpSheet: false,
      timerSec: 290,
      timerExpired: false,

      checkoutStep: 'form',
      taxiTimingMode: 'scheduled',
      selectedTaxiTier: 'taxi',
      includeReturnTaxi: true,
      taxiDecision: 'pending'
    };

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
          { code: 'H8', name: 'Pantalla Completa + Divulgación Progresiva', before: 'Mitad de pantalla bloqueada por listas fijas', after: '100 % del viewport dedicado al mapa; el cajón Servicios y Destinos Hype despliega la cuadrícula 2x3 bajo demanda; Aura vive sobre la navegación inferior.' },
          { code: 'H1+H6', name: 'Etiqueta Viva de Ruta + GPS Real', before: 'Sin costo ni tiempo de traslado sobre el mapa', after: 'Cápsula flotante con minutos y tarifa de Taxi sobre la ruta real, más botón para alternar tu GPS real.' }
        ]
      },
      account: {
        title: '2. Cuenta con Isla Superior y FAB Flotante',
        items: [
          { code: 'UI+H1', name: 'Isla de Perfil Flotante y Colapsable', before: 'Encabezado plano fijo + contraste 1.5:1 en avatar', after: 'Isla flotante despegada de los bordes con avatar AA (4.8:1) y FAB inferior flotante para ir directo a tu reserva.' },
          { code: 'H5+H7', name: 'Alergias Marcadas por Defecto en Tarjeta Flotante', before: 'Alergias ocultas en fila #17 sin vínculo a mesas', after: 'Tarjeta flotante esmeralda con selección activa por defecto sincronizada al Checkout.' }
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
        title: '5. Registro progresivo Aliado / Staff',
        items: [
          { code: 'ID', name: 'Cuenta única con selector de modo', before: 'Cuentas separadas por rol', after: 'Explorador / Colaborador-Aliado en una sola cuenta, con WhatsApp OTP o Google/Facebook.' },
          { code: 'VER', name: 'Verificación por estados', before: 'Perfil visible sin revisión', after: 'DRAFT y PENDING_REVIEW no aparecen en el mapa; solo ACTIVE es público.' }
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
      userMarker: null,
      etaMarker: null,
      styleReady: false,
      pendingRoute: null,
      lastFocusedKey: null,
      routeCache: {},
      fetchToken: 0
    };

    function mapProvider() {
      const token = String(window.HX_MAPBOX_TOKEN || '').trim();
      if (token.startsWith('pk.') && window.mapboxgl) {
        return { name: 'mapbox', gl: window.mapboxgl, token };
      }
      if (window.maplibregl) {
        return { name: 'maplibre', gl: window.maplibregl, token: '' };
      }
      return null;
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
      mapState.userMarker = null;
      mapState.etaMarker = null;
      mapState.styleReady = false;
      mapState.pendingRoute = null;
      mapState.lastFocusedKey = null;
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
      const color = isNight ? '#38bdf8' : '#0284c7';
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
            ${ic('taxi', 'w-3.5 h-3.5 text-sky-500')}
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

    async function syncMap(canvasEl) {
      if (!canvasEl) return;
      const isNight = state.glassTheme === 'night';
      const activeRest = getActiveRest();
      const provider = mapProvider();

      if (!provider) {
        const coordsMap = {
          cello: { x: 248, y: 205 },
          meztizza: { x: 132, y: 245 },
          lavela: { x: 268, y: 315 },
          marcos: { x: 102, y: 355 }
        };
        const uX = 72, uY = 445;
        const rPos = coordsMap[activeRest.id] || coordsMap.cello;
        const cX = Math.round((uX + rPos.x) / 2) - 22;
        const cY = Math.round((uY + rPos.y) / 2) - 24;
        const bLeft = Math.round(((0.25 * uX + 0.5 * cX + 0.25 * rPos.x) / 360) * 100);
        const bTop = Math.round(((0.25 * uY + 0.5 * cY + 0.25 * rPos.y) / 700) * 100);

        canvasEl.innerHTML = `
          <svg viewBox="0 0 360 700" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
            <rect width="360" height="700" fill="${isNight ? '#0b192c' : '#e4efe9'}" />
            <path d="M 210,0 Q 275,95 360,155 L 360,0 Z" fill="${isNight ? '#0f293a' : '#cde7d8'}" opacity="0.85" />
            <path d="M 0,515 Q 115,465 225,505 T 360,475 L 360,700 L 0,700 Z" fill="${isNight ? '#07263d' : '#bae6fd'}" opacity="0.92" />
            <path d="M 45,35 L 145,500 M 175,20 L 245,490 M 285,40 L 325,470 M 0,195 L 360,245 M 0,310 L 360,365" stroke="${isNight ? '#172a42' : '#f4f8f6'}" stroke-width="4.5" fill="none" />
            <path d="M -15,470 Q 95,410 185,320 T 370,120" stroke="${isNight ? '#334155' : '#ffffff'}" stroke-width="10" fill="none" stroke-linecap="round" />
            <path d="M ${uX},${uY} Q ${cX},${cY} ${rPos.x},${rPos.y}" stroke="${isNight ? '#38bdf8' : '#0284c7'}" stroke-width="8" fill="none" opacity="0.2" stroke-linecap="round" />
            <path d="M ${uX},${uY} Q ${cX},${cY} ${rPos.x},${rPos.y}" stroke="${isNight ? '#38bdf8' : '#0284c7'}" stroke-width="3.5" fill="none" class="route-anim" stroke-linecap="round" />
            <circle cx="${uX}" cy="${uY}" r="14" fill="#0ea5e9" opacity="0.25" />
            <circle cx="${uX}" cy="${uY}" r="5.5" fill="#0284c7" stroke="#ffffff" stroke-width="2" />
          </svg>
          <div style="left:20%; top:66%;" class="absolute lg-pill px-2 py-0.5 rounded-full text-xs font-semibold">${state.userCoords.label}</div>
          <div style="left:${bLeft}%; top:${bTop}%;" class="absolute lg-float-island px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 shadow-lg">
            ${ic('taxi', 'w-3.5 h-3.5 text-sky-500')}<span>${activeRest.etaMin} min · MXN ${activeRest.taxiFare}</span>
          </div>
          ${Object.values(RESTAURANTS).map(r => {
            const p = coordsMap[r.id];
            const isSel = r.id === state.selectedPinId;
            return `<button data-pin="${r.id}" style="left:${Math.round((p.x/360)*100)}%; top:${Math.round((p.y/700)*100)}%;" class="fb-pin-btn pointer-events-auto absolute px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-lg ${isSel ? 'lg-pill-active ring-2 ring-sky-400' : 'lg-float-island'}">${ic('utensils', 'w-3.5 h-3.5')}<span>${r.short}</span></button>`;
          }).join('')}
        `;
        canvasEl.querySelectorAll('.fb-pin-btn').forEach(b => {
          b.addEventListener('click', () => { state.selectedPinId = b.dataset.pin; state.pinCardMinimized = false; renderAfterPhone(); });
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
        mapState.map.on('load', onStyleReady);
        mapState.map.on('style.load', onStyleReady);
      }

      // Tema día/noche: Mapbox dark-v11/light-v11 o CARTO Dark Matter/Positron
      if (mapState.theme !== state.glassTheme) {
        mapState.theme = state.glassTheme;
        mapState.styleReady = false;
        mapState.map.setStyle(mapStyleUrl(provider, isNight));
      }

      // User GPS Beacon Marker
      if (mapState.userMarker) {
        mapState.userMarker.remove();
        mapState.userMarker = null;
      }
      const userEl = document.createElement('div');
      userEl.className = 'lg-map-marker';
      userEl.style.zIndex = '200';
      userEl.innerHTML = `
        <div class="flex flex-col items-center pointer-events-none">
          <div class="relative w-7 h-7 flex items-center justify-center">
            <span class="gps-pulse-ring absolute inset-0 rounded-full bg-sky-400/55"></span>
            <span class="relative w-3.5 h-3.5 rounded-full bg-sky-600 border-2 border-white shadow"></span>
          </div>
          <span class="mt-0.5 px-2 py-0.5 rounded-full lg-pill text-xs font-semibold whitespace-nowrap shadow">
            ${state.userCoords.label}
          </span>
        </div>
      `;
      mapState.userMarker = new mapState.gl.Marker({ element: userEl, anchor: 'center' })
        .setLngLat([state.userCoords.lng, state.userCoords.lat])
        .addTo(mapState.map);

      // Restaurant Liquid Glass Markers
      Object.values(mapState.restMarkers).forEach(m => m.remove());
      mapState.restMarkers = {};

      Object.values(RESTAURANTS).forEach(r => {
        const isSel = r.id === state.selectedPinId;
        const pinEl = document.createElement('div');
        pinEl.className = 'lg-map-marker';
        pinEl.style.zIndex = isSel ? '400' : '300';
        pinEl.innerHTML = `
          <div class="flex justify-center">
            <button type="button" class="px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shadow-lg ${isSel ? 'lg-pill-active scale-110 ring-2 ring-sky-400' : 'lg-float-island hover:scale-105'}">
              ${ic('utensils', 'w-3.5 h-3.5')}
              <span>${r.short}</span>
            </button>
          </div>
        `;
        pinEl.addEventListener('click', () => {
          state.selectedPinId = r.id;
          state.pinCardMinimized = false;
          window.trackUXEvent?.('ux_select_map_pin', { restaurant_id: r.id, restaurant_name: r.name });
          renderAfterPhone();
        });
        const marker = new mapState.gl.Marker({ element: pinEl, anchor: 'center' })
          .setLngLat([r.lng, r.lat])
          .addTo(mapState.map);
        mapState.restMarkers[r.id] = marker;
      });

      // Route Polyline (Cached OSRM real road geometry with immediate curved fallback)
      const cacheKey = `${state.userCoords.lat.toFixed(4)},${state.userCoords.lng.toFixed(4)}->${activeRest.id}`;
      const fallbackPts = buildCurvedFallbackCoords(state.userCoords.lat, state.userCoords.lng, activeRest.lat, activeRest.lng);

      if (mapState.routeCache[cacheKey]) {
        const cached = mapState.routeCache[cacheKey];
        if (cached.etaMin) activeRest.etaMin = cached.etaMin;
        drawRouteAndEta(cached.coords, activeRest, isNight);
      } else {
        drawRouteAndEta(fallbackPts, activeRest, isNight);
        const token = ++mapState.fetchToken;
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${state.userCoords.lng},${state.userCoords.lat};${activeRest.lng},${activeRest.lat}?overview=full&geometries=geojson`;
          const resp = await fetch(url);
          if (resp.ok) {
            const data = await resp.json();
            const route = data?.routes?.[0];
            if (route?.geometry?.coordinates?.length) {
              const latLngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
              const realMin = Math.max(4, Math.round(route.duration / 60));
              mapState.routeCache[cacheKey] = { coords: latLngs, etaMin: realMin };
              if (token === mapState.fetchToken && mapState.map && state.screen === 'home') {
                activeRest.etaMin = realMin;
                drawRouteAndEta(latLngs, activeRest, state.glassTheme === 'night');
              }
            }
          }
        } catch (_) {}
      }

      // Smooth camera fit when restaurant pin or user GPS changes
      const focusKey = `${cacheKey}|${state.nativeMode}`;
      setTimeout(() => {
        if (!mapState.map) return;
        mapState.map.resize();
        if (mapState.lastFocusedKey !== focusKey) {
          mapState.lastFocusedKey = focusKey;
          const bounds = new mapState.gl.LngLatBounds(
            [state.userCoords.lng, state.userCoords.lat],
            [activeRest.lng, activeRest.lat]
          );
          mapState.map.fitBounds(bounds, {
            padding: { top: 108, bottom: state.pinCardMinimized ? 110 : 215, left: 42, right: 42 },
            maxZoom: 15,
            duration: 650
          });
        }
      }, 60);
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
              <span class="text-red-600 line-through">Entrega</span>
              <span>Viajes</span>
              <span class="text-red-600 line-through">Recolección</span>
              <span class="text-neutral-900 font-bold border-b-2 border-neutral-900 pb-1">Sal a comer</span>
            </div>
          </div>
          <div class="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
            <div class="h-20 rounded-xl bg-neutral-100 border-2 border-red-400 flex flex-col items-center justify-center p-2 text-center">
              <span class="bg-white px-3 py-1 rounded-full shadow-sm font-medium">Consultar el mapa</span>
              <span class="text-red-700 font-semibold mt-1">Imagen estática sin pins ni FABs flotantes</span>
            </div>
            <div class="bg-amber-50 border border-amber-300 p-2.5 rounded-lg text-amber-900">
              Diseño plano pegado a los bordes, con reparto mezclado y sin funciones del Home de HX bajo el mapa.
            </div>
            <div class="rounded-xl border border-neutral-200 p-2.5 space-y-1.5">
              <div class="h-20 rounded-lg bg-amber-100 flex items-center justify-center text-neutral-600 font-medium">Tarjeta plana · Meztizza</div>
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
            <div class="px-2.5 py-1.5 rounded-full border-2 border-red-500 bg-red-50 text-red-700 font-semibold">Carrito (1)</div>
          </div>
        `;
      } else if (state.screen === 'account') {
        box.innerHTML = `
          <div class="p-4 border-b border-red-200 bg-red-50/30 flex items-center justify-between shrink-0">
            <div>
              <div class="text-xl font-bold">Pedro Salgado</div>
              <span class="text-xs text-red-700 font-medium">Header plano fijo + contraste 1.5:1</span>
            </div>
            <div class="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm" style="background:#0E8345; color:#545454;">PS</div>
          </div>
          <div class="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="bg-neutral-100 p-2.5 rounded-xl">Favoritos</div>
              <div class="bg-neutral-100 p-2.5 rounded-xl">Billetera</div>
              <div class="bg-red-50 border border-red-300 text-red-700 p-2.5 rounded-xl font-semibold">Pedidos (Reparto)</div>
            </div>
            <div class="border-2 border-amber-400 rounded-xl p-2 space-y-1.5 bg-amber-50/40">
              <div class="text-amber-800 font-semibold">4 Promos apiladas (incluyendo envíos MXN 0)</div>
            </div>
            <div class="border border-red-300 rounded-xl p-2.5">
              <div class="text-red-700 font-semibold">18 filas planas sin tarjetas flotantes ni alergias sincronizadas</div>
            </div>
          </div>
        `;
      } else if (state.screen === 'onboarding') {
        const d = state.partnerDraft;
        const partnerType = window.HypeServices.PARTNER_TYPES[d.category];
        const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
        const field = (scope, name, label, type = 'text', placeholder = '') => `
          <label class="block space-y-1">
            <span class="font-semibold">${label}</span>
            <input data-scope="${scope}" data-field="${name}" type="${type}" value="${esc(scope === 'root' ? d[name] : d[scope]?.[name])}" placeholder="${placeholder}" class="partner-input w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" />
          </label>`;
        const inviteLink = window.HypeServices.buildInviteLink(window.location.href, {
          role: d.category === 'staff' ? 'staff' : 'aliado', category: d.category,
          inviteCode: d.profile.inviteCode || '', claimBusiness: d.claimBusiness || ''
        });
        box.innerHTML = `
          <div class="px-3 pt-3 pb-1 shrink-0 z-10">
            <div class="lg-float-island rounded-2xl px-3.5 py-3 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <button id="onb-back-home" class="w-8 h-8 rounded-full lg-fab flex items-center justify-center shrink-0">${ic('arrowLeft', 'w-4 h-4')}</button>
                <div class="min-w-0">
                  <div class="font-bold truncate">Registro Colaborador / Aliado</div>
                  <div class="lg-muted">Cuenta única · Paso ${state.onboardingStep} de 3</div>
                </div>
              </div>
              <span class="lg-pill px-2.5 py-1 rounded-full font-bold shrink-0">${d.status}</span>
            </div>
            <div class="grid grid-cols-3 gap-1.5 mt-2">
              ${['Identidad', 'Categoría', 'Pagos'].map((label, i) => `<div class="rounded-full py-1.5 text-center font-bold ${state.onboardingStep === i + 1 ? 'lg-pill-active' : 'lg-fab lg-muted'}">${i + 1}. ${label}</div>`).join('')}
            </div>
          </div>
          <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
            <div class="lg-float-card rounded-2xl p-3 flex gap-2.5">
              <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('shield', 'w-4 h-4')}</span>
              <div><strong>Solo ACTIVE aparece público en el mapa.</strong><div class="lg-muted">DRAFT guarda tu avance y PENDING_REVIEW espera verificación Hype.</div></div>
            </div>
            ${state.onboardingErrors.length ? `<div class="lg-float-card rounded-2xl p-3 space-y-1" role="alert">${state.onboardingErrors.map(e => `<div class="font-semibold">• ${e}</div>`).join('')}</div>` : ''}
            ${state.onboardingSubmitted ? `
              <div class="lg-emerald rounded-2xl p-4 space-y-2 text-center">
                ${ic('check', 'w-8 h-8 mx-auto')}
                <div class="font-bold text-sm">Registro enviado a revisión</div>
                <div>Estado: <strong>PENDING_REVIEW</strong>. Tu perfil aún no aparece en el mapa; se publicará al pasar a ACTIVE.</div>
                <button id="onb-go-home" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Volver al mapa</button>
              </div>` : ''}
            ${state.onboardingStep === 1 ? `
              <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                ${field('identity', 'name', 'Nombre completo')}
                ${field('identity', 'whatsapp', 'WhatsApp', 'tel', '744 000 0000')}
                <div class="flex gap-2">
                  <button id="onb-send-otp" class="flex-1 py-2.5 rounded-full lg-fab font-bold">Enviar OTP</button>
                  <div class="flex-1">${field('identity', 'otp', 'OTP', 'numeric', '6 dígitos')}</div>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button data-provider="google" class="onb-provider-btn py-2.5 rounded-full font-bold ${d.identity.provider === 'google' ? 'lg-pill-active' : 'lg-fab'}">Continuar con Google</button>
                  <button data-provider="facebook" class="onb-provider-btn py-2.5 rounded-full font-bold ${d.identity.provider === 'facebook' ? 'lg-pill-active' : 'lg-fab'}">Continuar con Facebook</button>
                </div>
                <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                  <button data-onb-mode="explorador" class="onb-mode-btn py-2 rounded-full font-bold ${d.identity.mode === 'explorador' ? 'lg-pill-active' : 'lg-muted'}">Soy Explorador</button>
                  <button data-onb-mode="aliado" class="onb-mode-btn py-2 rounded-full font-bold ${d.identity.mode === 'aliado' ? 'lg-pill-active' : 'lg-muted'}">Soy Colaborador / Aliado</button>
                </div>
              </div>` : ''}
            ${state.onboardingStep === 2 ? `
              <div class="space-y-3">
                <div class="grid grid-cols-2 gap-2">
                  ${Object.values(window.HypeServices.PARTNER_TYPES).map(type => `
                    <button data-partner-category="${type.id}" class="partner-category-btn ${d.category === type.id ? 'lg-pill-active' : 'lg-float-card'} rounded-2xl p-3 text-left font-bold min-h-[58px]">${type.title}</button>
                  `).join('')}
                </div>
                <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                  <div class="font-bold">${partnerType.title}</div>
                  ${partnerType.fields.map(([name, label]) => field('profile', name, label, name === 'capacity' ? 'number' : 'text')).join('')}
                  ${d.category !== 'staff' ? field('root', 'claimBusiness', 'Reclamar negocio existente (opcional)', 'text', 'Nombre tal como aparece en Hype') : '<div class="lg-muted font-semibold">Staff entra solo por QR o link de invitación de un Aliado y no tendrá acceso financiero.</div>'}
                  <label class="block space-y-1">
                    <span class="font-semibold">Link de invitación pre-llenado</span>
                    <input readonly value="${esc(inviteLink)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-mono text-[11px]" />
                  </label>
                </div>
              </div>` : ''}
            ${state.onboardingStep === 3 ? `
              ${d.category === 'staff' ? `
                <div class="lg-emerald rounded-2xl p-4 space-y-2">
                  <div class="font-bold">Staff sin acceso financiero</div>
                  <div>Tu cuenta quedará vinculada al Aliado que te invitó. No configuras CLABE, Stripe ni comisiones.</div>
                </div>` : `
                <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                  <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                    <button data-payment-method="clabe" class="payment-method-btn py-2 rounded-full font-bold ${d.payments.method === 'clabe' ? 'lg-pill-active' : 'lg-muted'}">CLABE (SPEI)</button>
                    <button data-payment-method="stripe" class="payment-method-btn py-2 rounded-full font-bold ${d.payments.method === 'stripe' ? 'lg-pill-active' : 'lg-muted'}">Stripe Connect</button>
                  </div>
                  ${d.payments.method === 'clabe'
                    ? field('payments', 'clabe', 'CLABE interbancaria', 'numeric', '18 dígitos')
                    : field('payments', 'stripeConnect', 'Cuenta Stripe Connect', 'text', 'acct_… o correo de conexión')}
                  <label class="flex gap-2.5 items-start lg-fab rounded-2xl p-3 cursor-pointer">
                    <input id="onb-accept-commissions" type="checkbox" ${d.payments.acceptsCommissions ? 'checked' : ''} class="w-4 h-4 mt-0.5" />
                    <span><strong>Acepto el esquema de comisiones Hype.</strong><br><span class="lg-muted">Las propinas son 100% libres para el equipo.</span></span>
                  </label>
                </div>`}
            ` : ''}
          </div>
          <div class="absolute bottom-3 inset-x-4 z-10 flex gap-2">
            ${state.onboardingStep > 1 ? '<button id="onb-prev" class="px-5 py-3 rounded-full lg-fab font-bold">Atrás</button>' : ''}
            <button id="onb-next" class="flex-1 py-3 rounded-full lg-pill-active font-bold shadow-xl">${state.onboardingStep === 3 ? 'Enviar a revisión' : 'Continuar'}</button>
          </div>
        `;
        const syncInputs = () => {
          box.querySelectorAll('.partner-input').forEach(input => {
            const { scope, field: name } = input.dataset;
            if (scope === 'root') d[name] = input.value;
            else d[scope][name] = input.value;
          });
          const accept = document.getElementById('onb-accept-commissions');
          if (accept) d.payments.acceptsCommissions = accept.checked;
        };
        box.querySelectorAll('.partner-input').forEach(input => input.addEventListener('input', syncInputs));
        document.getElementById('onb-back-home')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('onb-go-home')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('onb-send-otp')?.addEventListener('click', () => {
          syncInputs();
          state.onboardingErrors = d.identity.whatsapp.replace(/\D/g, '').length >= 10
            ? ['OTP de demostración: escribe cualquier código de 6 dígitos. En producción lo envía el proveedor de WhatsApp.']
            : ['Escribe un WhatsApp válido para enviar el OTP'];
          renderAfterPhone();
        });
        box.querySelectorAll('.onb-provider-btn').forEach(b => b.addEventListener('click', () => { syncInputs(); d.identity.provider = b.dataset.provider; renderAfterPhone(); }));
        box.querySelectorAll('.onb-mode-btn').forEach(b => b.addEventListener('click', () => {
          syncInputs(); d.identity.mode = b.dataset.onbMode; state.accountMode = d.identity.mode; renderAfterPhone();
        }));
        box.querySelectorAll('.partner-category-btn').forEach(b => b.addEventListener('click', () => {
          syncInputs(); d.category = b.dataset.partnerCategory; state.onboardingErrors = []; renderAfterPhone();
        }));
        box.querySelectorAll('.payment-method-btn').forEach(b => b.addEventListener('click', () => {
          syncInputs(); d.payments.method = b.dataset.paymentMethod; renderAfterPhone();
        }));
        document.getElementById('onb-prev')?.addEventListener('click', () => {
          syncInputs(); state.onboardingStep -= 1; state.onboardingErrors = []; renderAfterPhone();
        });
        document.getElementById('onb-next')?.addEventListener('click', () => {
          syncInputs();
          if (state.onboardingStep === 1 && d.identity.mode === 'explorador') {
            state.accountMode = 'explorador'; state.onboardingErrors = []; setScreen('home'); return;
          }
          const errors = window.HypeServices.validatePartnerStep(d, state.onboardingStep);
          if (errors.length) { state.onboardingErrors = errors; renderAfterPhone(); return; }
          state.onboardingErrors = [];
          if (state.onboardingStep < 3) { state.onboardingStep += 1; renderAfterPhone(); return; }
          const submitted = window.HypeServices.submitPartnerDraft(d);
          state.partnerDraft = submitted;
          state.onboardingSubmitted = submitted.status === 'PENDING_REVIEW';
          state.onboardingErrors = submitted.errors || [];
          try {
            const safeCopy = JSON.parse(JSON.stringify(submitted));
            if (safeCopy.payments?.clabe) safeCopy.payments.clabe = '••••' + safeCopy.payments.clabe.slice(-4);
            localStorage.setItem('hype_partner_draft', JSON.stringify(safeCopy));
          } catch (_) {}
          renderAfterPhone();
        });
      } else if (state.screen === 'detail') {
        box.innerHTML = `
          <div class="px-3 pt-2.5 pb-2 border-b text-xs flex justify-between">
            <span>Atrás</span><span class="font-bold">La Vela Camino Real</span><span>Compartir</span>
          </div>
          <div class="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
            <div class="flex gap-2">
              <span class="px-2.5 py-1 rounded bg-red-50 border border-red-300 text-red-600 line-through">Entrega</span>
              <span class="px-2.5 py-1 rounded border font-bold">Sal a comer</span>
            </div>
            <div class="grid grid-cols-3 gap-1.5 text-center">
              <div class="border rounded py-1.5">10:15 p.m.</div>
              <div class="border rounded py-1.5">10:30 p.m.</div>
              <div class="border-2 border-red-500 bg-red-50 rounded py-1.5 text-red-600 font-semibold">Celda vacía</div>
            </div>
            <div class="bg-neutral-200 p-2 rounded-xl pr-8">
              <div class="bg-white rounded-xl p-2.5 border-2 border-red-500">
                <div class="font-bold">Encuentra una reserva</div>
                <div class="text-red-700">Modal desalineado al margen izquierdo</div>
              </div>
            </div>
          </div>
        `;
      } else {
        box.innerHTML = `
          <div class="px-3.5 py-2.5 border-b flex justify-between text-xs">
            <span>Cerrar</span><span class="font-bold">Haz una reserva</span><span></span>
          </div>
          <div class="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            <div class="font-bold text-base">Cello at Banyan Tree</div>
            <div class="text-red-700 bg-red-50 p-2 rounded border border-red-300">
              "Hoy en 11:00 PM" · "Standard asientos"
            </div>
            <div class="bg-orange-100 border border-red-400 p-2.5 rounded-xl">
              Política contradictoria sin monto MXN visible.
            </div>
            <div class="border border-red-300 bg-red-50 p-2.5 rounded-xl text-red-800">
              Sin flujo opcional para pedir Taxi ni verificación de alergias por invitados.
            </div>
          </div>
        `;
      }
    }

    // ================= AFTER SCREENS (VECTOR ICONS + FLOATING GLASS CARDS & FABS) =================
    function renderAfterPhone() {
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

      if (state.screen !== 'home' && mapState.map) {
        destroyMap();
      }

      const isNight = state.glassTheme === 'night';
      box.className = state.nativeMode
        ? `w-full h-full flex flex-col relative overflow-hidden transition-all duration-300 ${isNight ? 'lg-backdrop-night lg-night' : 'lg-backdrop-day lg-day'}`
        : `w-full h-[700px] rounded-[36px] border-[6px] border-slate-900 shadow-2xl overflow-hidden flex flex-col relative transition-all duration-300 ${isNight ? 'lg-backdrop-night lg-night' : 'lg-backdrop-day lg-day'}`;

      if (state.screen === 'home') {
        const activeRest = getActiveRest();

        if (!box.querySelector('#hx-map-canvas')) {
          destroyMap();
          box.innerHTML = `
            <div id="hx-map-canvas" class="absolute inset-0 w-full h-full z-[1]"></div>
            <div id="home-ui-layer" class="relative z-[500] w-full h-full flex flex-col justify-between pointer-events-none"></div>
          `;
        }

        const mapCanvas = box.querySelector('#hx-map-canvas');
        const uiLayer = box.querySelector('#home-ui-layer');

        uiLayer.innerHTML = `
          <!-- CAPA 1 SUPERIOR: PÍLDORAS DE CONTEXTO + AVATAR (SIN BÚSQUEDA SUPERIOR) -->
          <div class="px-3 pt-3 pointer-events-none">
            <div class="flex items-center gap-1.5 pointer-events-none">
              <button id="home-open-date" class="lg-float-island px-3 h-9 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 pointer-events-auto active:scale-95 transition">
                ${ic('users', 'w-3.5 h-3.5')}
                <span>${state.guests} pers. · Hoy</span>
                ${ic('chevDown', 'w-3 h-3 opacity-70')}
              </button>
              <button id="live-gps-fab" class="${state.usingLiveGps ? 'lg-pill-active' : 'lg-float-island'} px-3 h-9 rounded-full text-xs font-semibold inline-flex items-center gap-1 pointer-events-auto active:scale-95 transition" title="Alternar entre tu GPS real y demo Acapulco">
                ${ic('pin', 'w-3.5 h-3.5')}
                <span>${state.usingLiveGps ? 'Acapulco' : 'Mi GPS'}</span>
              </button>
              <button id="recenter-map-fab" class="lg-float-island w-9 h-9 rounded-full flex items-center justify-center pointer-events-auto active:scale-95 transition" title="Centrar mapa / siguiente lugar">
                ${ic('compass', 'w-4 h-4')}
              </button>
              <div class="flex-1"></div>
              <button id="go-account-btn" class="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-sm border border-white/75 shrink-0 pointer-events-auto active:scale-95 transition" style="background:#0E8345; color:#FFFFFF;" title="Cuenta y modo Explorador / Aliado">
                ${state.session ? `<span class="maleta-avatar ${roleSuitcaseClass()}" style="width:24px;height:32px"></span>` : ic('user', 'w-4.5 h-4.5')}
              </button>
            </div>
          </div>

          <!-- ESPACIO CENTRAL 100 % LIBRE PARA ARRASTRAR Y HACER ZOOM EN EL MAPA -->
          <div class="flex-1 pointer-events-none"></div>

          <!-- CAPA 2 INFERIOR (ESENCIAL): TARJETA CONTEXTUAL DEL PIN + DOCK MÍNIMO -->
          <div class="px-3 pb-4 space-y-2 text-xs pointer-events-none">

            ${state.pinCardMinimized ? `
              <div class="flex justify-start pointer-events-auto">
                <button id="expand-pin-card" class="lg-float-island px-3.5 py-2 rounded-full font-bold inline-flex items-center gap-2 shadow-xl">
                  ${ic('utensils', 'w-3.5 h-3.5')}
                  <span>${activeRest.short} · ${activeRest.slots[0]}</span>
                  ${ic('chevUp', 'w-3.5 h-3.5')}
                </button>
              </div>
            ` : `
              <!-- Tarjeta Flotante Única del Restaurante Seleccionado -->
              <div class="lg-float-card rounded-3xl p-3 space-y-2.5 pointer-events-auto">
                <div class="flex items-start justify-between gap-2">
                  <button id="open-detail-from-card" class="text-left min-w-0 flex-1">
                    <div class="flex items-center gap-1.5">
                      <span class="font-bold text-sm truncate">${activeRest.name}</span>
                      ${ic('chevRight', 'w-3.5 h-3.5 opacity-65')}
                    </div>
                    <div class="lg-muted flex items-center gap-1.5 truncate mt-0.5">
                      <span class="inline-flex items-center gap-0.5 font-semibold">${ic('star', 'w-3 h-3')} ${activeRest.rating}</span>
                      <span>·</span>
                      <span>${activeRest.cuisine}</span>
                    </div>
                  </button>
                  <div class="flex items-center gap-1 shrink-0">
                    <span class="lg-pill px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                      ${ic(activeRest.badgeIcon, 'w-3 h-3')}
                      <span>${activeRest.badgeText}</span>
                    </span>
                    <button id="minimize-pin-card" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center" title="Despejar vista del mapa">
                      ${ic('chevDown', 'w-3.5 h-3.5')}
                    </button>
                  </div>
                </div>

                <!-- Acciones inmediatas: Horarios 1-toque + Taxi directo -->
                <div class="flex items-center gap-1.5">
                  ${activeRest.slots.map(s => `
                    <button data-restid="${activeRest.id}" data-slot="${s}" class="pin-slot-btn flex-1 py-2 rounded-full lg-pill-active font-semibold text-center active:scale-95 transition">${s}</button>
                  `).join('')}
                  <button id="pin-taxi-direct" class="px-3 py-2 rounded-full lg-fab font-semibold shrink-0 inline-flex items-center gap-1.5 active:scale-95 transition" title="Pedir Taxi a este restaurante">
                    ${ic('taxi', 'w-3.5 h-3.5')}
                    <span>MXN ${activeRest.taxiFare}</span>
                  </button>
                </div>
              </div>
            `}

            ${state.searchFeedback ? `<div class="lg-float-island rounded-full px-3.5 py-2 font-semibold pointer-events-auto">${state.searchFeedback}</div>` : ''}
            <!-- BÚSQUEDA AURA SOBRE LA NAVEGACIÓN INFERIOR -->
            <div class="lg-float-island rounded-full p-1.5 flex items-center gap-2 pointer-events-auto">
              <button id="aura-orb-btn" class="aura-orb shrink-0 ${roleSuitcaseClass()}" title="Abrir chat con Aura" aria-label="Abrir chat con Aura"><span></span></button>
              <input id="aura-search-input" class="aura-search-input flex-1 min-w-0 bg-transparent outline-none font-semibold" type="search" autocomplete="off" placeholder="¿A dónde vas o qué experiencia buscamos?" value="${state.auraDraft.replace(/"/g, '&quot;')}" />
              <button id="aura-search-submit" class="lg-pill-active w-9 h-9 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition" title="Buscar">${ic('search', 'w-4 h-4')}</button>
            </div>
            <!-- Cápsula Flotante Inferior Mínima (Servicios Hype bajo demanda | Mi Reserva | Taxi Rápido) -->
            <div class="flex items-center gap-2 pointer-events-auto">
              <div class="flex-1 lg-float-island rounded-full p-1.5 grid grid-cols-2 gap-1 text-center">
                <button id="open-hx-drawer-btn" class="py-2.5 px-2 rounded-full lg-fab inline-flex items-center justify-center active:scale-95 transition" title="Servicios" aria-label="Servicios">
                  ${ic('grid', 'w-5 h-5')}
                </button>
                <button id="go-checkout-fab" class="py-2.5 px-2 rounded-full lg-muted inline-flex items-center justify-center active:scale-95 transition" title="Mis reservas" aria-label="Mis reservas">
                  ${ic('calendar', 'w-5 h-5')}
                </button>
              </div>
              <button id="bottom-floating-taxi-fab" class="lg-pill-active w-12 h-12 rounded-full inline-flex items-center justify-center shadow-xl active:scale-95 transition shrink-0" title="Pedir taxi" aria-label="Pedir taxi">
                ${ic('taxi', 'w-5 h-5')}
              </button>
            </div>
          </div>

          <!-- NIVEL 2 (BAJO DEMANDA): CAJÓN SERVICIOS Y DESTINOS HYPE -->
          ${state.hxDrawerOpen ? `
            <div class="absolute inset-0 bg-slate-950/35 backdrop-blur-xs z-[600] flex flex-col justify-end p-2.5 pointer-events-auto">
              <div class="lg-float-island rounded-3xl p-4 space-y-3 text-xs max-h-[88%] overflow-y-auto">
                <div class="w-10 h-1 bg-current opacity-25 rounded-full mx-auto"></div>
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm">Servicios y Destinos Hype</span>
                  <button id="close-hx-drawer" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="grid grid-cols-2 grid-rows-3 gap-2">
                  ${window.HypeServices.SERVICE_CATEGORIES.map(cat => `
                    <button data-category="${cat.id}" class="hype-category-btn ${state.selectedCategory === cat.id ? 'lg-pill-active' : 'lg-float-card'} hover-lift p-3 rounded-2xl flex items-center gap-2.5 text-left min-h-[64px]">
                      <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic(cat.icon, 'w-4.5 h-4.5')}</span>
                      <span class="min-w-0">
                        <span class="font-bold block leading-tight">${cat.title}</span>
                        <span class="opacity-75 block truncate">${cat.items.slice(0, 3).join(' · ')}</span>
                      </span>
                    </button>
                  `).join('')}
                </div>
                ${(() => {
                  const cat = window.HypeServices.SERVICE_CATEGORIES.find(c => c.id === state.selectedCategory) || window.HypeServices.SERVICE_CATEGORIES[0];
                  if (cat.id === 'movilidad') {
                    const tab = cat.tabs.find(x => x.id === state.mobilityTab) || cat.tabs[0];
                    return `
                      <div class="lg-float-card rounded-2xl p-3 space-y-2.5">
                        <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                          ${cat.tabs.map(x => `<button data-mobility-tab="${x.id}" class="mobility-tab-btn py-1.5 rounded-full font-semibold ${state.mobilityTab === x.id ? 'lg-pill-active' : 'lg-muted'}">${x.title}</button>`).join('')}
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                          ${tab.items.map(item => `<button data-service-item="${item}" class="service-item-btn lg-pill px-3 py-1.5 rounded-full font-semibold">${item}</button>`).join('')}
                        </div>
                      </div>`;
                  }
                  return `
                    <div class="lg-float-card rounded-2xl p-3 space-y-2">
                      <div class="font-bold">${cat.title}</div>
                      <div class="flex flex-wrap gap-1.5">
                        ${cat.items.map(item => `<button data-service-item="${item}" class="service-item-btn lg-pill px-3 py-1.5 rounded-full font-semibold">${item}</button>`).join('')}
                      </div>
                    </div>`;
                })()}
                ${(() => {
                  const offers = window.HypeServices.publicOffers(state.partnerRegistry);
                  return `<div class="lg-float-card rounded-2xl p-3 space-y-1.5">
                    <div class="font-bold">Servicios ofertados por aliados</div>
                    ${offers.length ? offers.map(o => `<button data-offer="${o.accountId}:${o.categoryId}" class="offer-btn w-full flex items-center gap-2.5 text-left">
                      ${o.cover ? `<img src="${o.cover}" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0" />` : `<span class="w-11 h-11 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('waves', 'w-5 h-5')}</span>`}
                      <span class="flex-1 min-w-0"><span class="font-semibold block truncate">${escHtml(o.allyName)}</span><span class="lg-muted block truncate">${escHtml(o.answers.serviceName || o.answers.businessName || o.categoryTitle)}</span></span>
                      <span class="lg-pill px-2 py-0.5 rounded-full font-bold shrink-0">${o.categoryTitle}</span></button>`).join('')
                      : '<div class="lg-muted">Aún no hay aliados activos. Los servicios de la app los gestionan los aliados registrados y aprobados, en cualquier categoría.</div>'}
                  </div>`;
                })()}
                <button id="open-onboarding-from-drawer" class="w-full py-2.5 rounded-full lg-pill-active font-bold">${(() => { const acc = state.partnerRegistry.find(a => a.id === state.session?.accountId); return acc ? 'Mi dashboard · ' + escHtml(acc.name) : 'Soy Colaborador / Aliado · Registrarme'; })()}</button>
              </div>
            </div>
          ` : ''}

          <!-- CHAT AURA -->
          ${state.auraOpen ? `
            <div class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs z-[650] flex flex-col justify-end p-2.5 pointer-events-auto">
              <div class="lg-float-island rounded-3xl p-4 space-y-3 text-xs max-h-[86%] flex flex-col">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm inline-flex items-center gap-2"><span class="aura-orb aura-orb-small ${roleSuitcaseClass()}"><span></span></span>Aura · Concierge Hype</span>
                  <button id="close-aura" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="space-y-2 overflow-y-auto pr-1">
                  ${state.auraMessages.map(m => `<div class="${m.from === 'aura' ? 'lg-float-card' : 'lg-pill-active'} rounded-2xl px-3 py-2 ${m.from === 'user' ? 'ml-10' : 'mr-10'}">${m.text}</div>`).join('')}
                </div>
                <div class="flex gap-1.5">
                  <input id="aura-chat-input" class="aura-search-input flex-1 min-w-0 lg-fab rounded-full px-3.5 py-2.5 outline-none font-semibold" placeholder="Cuéntame el plan…" autocomplete="off" />
                  <button id="aura-chat-send" class="lg-pill-active px-4 rounded-full font-bold">Enviar</button>
                </div>
              </div>
            </div>
          ` : ''}

          <!-- HOJA FLOTANTE DE COTIZACIÓN DIRECTA DE TAXI -->
          ${state.quickTaxiSheet ? `
            <div class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs z-[700] flex flex-col justify-end p-2.5 pointer-events-auto">
              <div class="lg-float-island rounded-3xl p-4 space-y-3 text-xs">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-sm inline-flex items-center gap-2">
                    <span class="w-7 h-7 rounded-lg lg-icon-orb flex items-center justify-center">${ic('taxi', 'w-4 h-4')}</span>
                    <span>Pedir Taxi hacia ${activeRest.short}</span>
                  </span>
                  <button id="close-qtaxi" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="space-y-2">
                  <div class="lg-float-card rounded-2xl p-2.5 flex justify-between items-center">
                    <div class="flex items-center gap-2.5">
                      <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center">${ic('taxi', 'w-4 h-4')}</span>
                      <div><strong>Taxi / HX</strong><div class="lg-muted">Llega en 3 min · ${activeRest.etaMin} min de ruta</div></div>
                    </div>
                    <strong class="font-mono">MXN ${activeRest.taxiFare}</strong>
                  </div>
                  <div class="lg-float-card rounded-2xl p-2.5 flex justify-between items-center">
                    <div class="flex items-center gap-2.5">
                      <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center">${ic('car', 'w-4 h-4')}</span>
                      <div><strong>HX Confort</strong><div class="lg-muted">Cabina amplia y silenciosa</div></div>
                    </div>
                    <strong class="font-mono">MXN ${activeRest.comfortFare}</strong>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <button id="qtaxi-book-table-first" class="py-2.5 rounded-full lg-fab font-semibold inline-flex items-center justify-center gap-1.5">
                    ${ic('utensils', 'w-3.5 h-3.5')}<span>Mesa + Taxi</span>
                  </button>
                  <button id="qtaxi-confirm-now" class="py-2.5 rounded-full lg-pill-active font-semibold inline-flex items-center justify-center gap-1.5">
                    ${ic('taxi', 'w-3.5 h-3.5')}<span>Pedir Taxi ya</span>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;

        // Sync Real Geographic Map (Mapbox GL / MapLibre + OSRM)
        syncMap(mapCanvas);

        document.getElementById('live-gps-fab')?.addEventListener('click', () => {
          if (state.usingLiveGps) {
            state.usingLiveGps = false;
            state.userCoords = { ...DEFAULT_USER_COORDS };
            mapState.lastFocusedKey = null;
            renderAfterPhone();
            return;
          }
          if (!navigator.geolocation) return;
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              state.usingLiveGps = true;
              state.userCoords = {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                label: 'Tú · GPS actual'
              };
              mapState.lastFocusedKey = null;
              renderAfterPhone();
            },
            () => {
              // If permission denied, gently keep Acapulco base and re-fit bounds
              mapState.lastFocusedKey = null;
              renderAfterPhone();
            },
            { enableHighAccuracy: true, timeout: 6000 }
          );
        });

        document.getElementById('recenter-map-fab')?.addEventListener('click', () => {
          const keys = Object.keys(RESTAURANTS);
          state.selectedPinId = keys[(keys.indexOf(state.selectedPinId) + 1) % keys.length];
          state.pinCardMinimized = false;
          mapState.lastFocusedKey = null;
          renderAfterPhone();
        });
        document.getElementById('minimize-pin-card')?.addEventListener('click', () => {
          state.pinCardMinimized = true;
          renderAfterPhone();
        });
        document.getElementById('expand-pin-card')?.addEventListener('click', () => {
          state.pinCardMinimized = false;
          renderAfterPhone();
        });
        document.getElementById('open-detail-from-card')?.addEventListener('click', () => setScreen('detail'));
        uiLayer.querySelectorAll('.pin-slot-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const r = RESTAURANTS[btn.dataset.restid];
            state.selectedPinId = r.id;
            state.restaurant = r.name;
            state.paymentVariant = r.variant;
            state.timeSlot = btn.dataset.slot;
            state.checkoutStep = 'form';
            setScreen('checkout');
          });
        });

        const openHxDrawer = () => { state.hxDrawerOpen = true; renderAfterPhone(); };
        document.getElementById('open-hx-drawer-btn')?.addEventListener('click', openHxDrawer);
        document.getElementById('close-hx-drawer')?.addEventListener('click', () => { state.hxDrawerOpen = false; renderAfterPhone(); });
        uiLayer.querySelectorAll('.hype-category-btn').forEach(btn => {
          btn.addEventListener('click', () => { state.selectedCategory = btn.dataset.category; renderAfterPhone(); });
        });
        uiLayer.querySelectorAll('.mobility-tab-btn').forEach(btn => {
          btn.addEventListener('click', () => { state.mobilityTab = btn.dataset.mobilityTab; renderAfterPhone(); });
        });
        uiLayer.querySelectorAll('.service-item-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const item = btn.dataset.serviceItem;
            state.hxDrawerOpen = false;
            if (state.selectedCategory === 'movilidad') { state.quickTaxiSheet = true; }
            else if (state.selectedCategory === 'mesas-clubes') { setScreen('detail'); return; }
            else { state.searchFeedback = `${item} · filtrado en el mapa Hype`; }
            renderAfterPhone();
          });
        });
        box.querySelectorAll('.offer-btn').forEach(b => b.addEventListener('click', () => {
          const [accountId, categoryId] = b.dataset.offer.split(':');
          state.selectedOffer = { accountId, categoryId };
          state.hxDrawerOpen = false;
          setScreen('ally-profile');
        }));
        document.getElementById('open-onboarding-from-drawer')?.addEventListener('click', () => {
          state.hxDrawerOpen = false; state.accountMode = 'aliado'; state.partnerDraft.identity.mode = 'aliado'; if (state.session) setScreen('partner-dashboard'); else { state.authIntent = 'ally'; state.authTab = 'register'; setScreen('auth'); }
        });

        const openAura = (seedText) => {
          state.auraOpen = true;
          if (seedText) {
            state.auraMessages.push({ from: 'user', text: seedText });
            state.auraMessages.push({ from: 'aura', text: `Para “${seedText}” te propongo empezar por ${activeRest.name} (${activeRest.cuisine}) y sumar traslado Hype. ¿Lo armamos para ${state.guests} personas hoy?` });
          }
          renderAfterPhone();
        };
        const runAuraSearch = () => {
          const input = document.getElementById('aura-search-input');
          const query = (input?.value || '').trim();
          state.auraDraft = query;
          const result = window.HypeServices.classifySearch(query);
          if (result.kind === 'place') {
            const match = Object.values(RESTAURANTS).find(r => query.toLowerCase().includes(r.short.toLowerCase()));
            if (match) { state.selectedPinId = match.id; state.pinCardMinimized = false; mapState.lastFocusedKey = null; }
            state.searchFeedback = `Mapa filtrado: ${query}`;
            state.auraOpen = false;
            renderAfterPhone();
          } else {
            state.searchFeedback = '';
            openAura(query || null);
          }
        };
        document.getElementById('aura-orb-btn')?.addEventListener('click', () => openAura(null));
        document.getElementById('aura-search-submit')?.addEventListener('click', runAuraSearch);
        document.getElementById('aura-search-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') runAuraSearch(); });
        document.getElementById('close-aura')?.addEventListener('click', () => { state.auraOpen = false; renderAfterPhone(); });
        const sendAuraChat = () => {
          const input = document.getElementById('aura-chat-input');
          const text = (input?.value || '').trim();
          if (!text) return;
          state.auraMessages.push({ from: 'user', text });
          state.auraMessages.push({ from: 'aura', text: 'Lo reviso contra el catálogo activo de Hype y te confirmo disponibilidad antes de reservar. ¿Fecha, personas y alguna alergia?' });
          renderAfterPhone();
        };
        document.getElementById('aura-chat-send')?.addEventListener('click', sendAuraChat);
        document.getElementById('aura-chat-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendAuraChat(); });

        const openQuickTaxi = () => { state.hxDrawerOpen = false; state.quickTaxiSheet = true; renderAfterPhone(); };
        document.getElementById('pin-taxi-direct')?.addEventListener('click', openQuickTaxi);
        document.getElementById('bottom-floating-taxi-fab')?.addEventListener('click', openQuickTaxi);
        document.getElementById('close-qtaxi')?.addEventListener('click', () => { state.quickTaxiSheet = false; renderAfterPhone(); });
        document.getElementById('qtaxi-book-table-first')?.addEventListener('click', () => {
          state.quickTaxiSheet = false;
          state.restaurant = activeRest.name;
          state.paymentVariant = activeRest.variant;
          state.checkoutStep = 'form';
          setScreen('checkout');
        });
        document.getElementById('qtaxi-confirm-now')?.addEventListener('click', () => {
          state.quickTaxiSheet = false;
          state.restaurant = activeRest.name;
          state.taxiTimingMode = 'now';
          state.taxiDecision = 'added';
          state.checkoutStep = 'final_pass';
          setScreen('checkout');
        });
        document.getElementById('home-open-date')?.addEventListener('click', () => {
          state.showDateModal = true;
          setScreen('detail');
        });
        document.getElementById('go-account-btn')?.addEventListener('click', () => setScreen('account'));
        document.getElementById('go-checkout-fab')?.addEventListener('click', () => setScreen('checkout'));

      } else if (state.screen === 'account') {
        const p = promos[state.promoIndex];
        box.innerHTML = `
          <div id="acc-scroll" class="flex-1 overflow-y-auto px-3.5 pt-3 pb-24 space-y-3.5 text-xs">
            <!-- Tarjeta unificada: perfil (1) + sesión (3) + modo de cuenta (4) -->
            <div class="lg-float-card rounded-3xl p-3.5 space-y-3.5">
            <div id="acc-header" class="flex items-center justify-between transition-all duration-200">
              <div class="flex items-center gap-2.5">
                <button id="acc-back-home" class="w-8 h-8 rounded-full lg-fab flex items-center justify-center">${ic('arrowLeft', 'w-4 h-4')}</button>
                <div>
                  <div class="${state.accountCompact ? 'text-sm' : 'text-base'} font-bold">${(() => { const acc = state.partnerRegistry.find(a => a.id === state.session?.accountId); return acc ? escHtml(acc.name) : 'Invitado'; })()}</div>
                  ${state.accountCompact ? '' : `<div class="text-xs lg-muted">${(() => { const acc = state.partnerRegistry.find(a => a.id === state.session?.accountId); return acc ? escHtml(acc.email) : 'Explora sin cuenta · regístrate cuando quieras'; })()}</div>`}
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs lg-pill px-2.5 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                  ${ic('check', 'w-3 h-3')}<span>AA 4.8:1</span>
                </span>
                ${state.session ? `<span class="maleta-avatar ${roleSuitcaseClass()}"></span>` : `<div class="w-10 h-10 rounded-full flex items-center justify-center shadow-md border border-white/70" style="background:#0E8345; color:#FFFFFF;">${ic('user', 'w-5 h-5')}</div>`}
              </div>
            </div>
            <div class="border-t border-white/25"></div>
            <!-- Sesión dentro de la tarjeta unificada -->

            <div class="space-y-2.5">
              ${(() => {
                const acc = state.partnerRegistry.find(a => a.id === state.session?.accountId);
                return acc ? `
                  <div class="flex items-center justify-between gap-2">
                    <div class="min-w-0"><div class="font-bold truncate">${escHtml(acc.name)}</div>
                    <div class="lg-muted truncate">${escHtml(acc.email)} · sesión iniciada</div></div>
                    <span class="lg-pill px-2.5 py-1 rounded-full font-bold shrink-0">${Object.values(acc.lines).some(l => l.status === 'ACTIVE') ? 'ALIADO ACTIVO' : Object.keys(acc.lines).length ? 'EN REVISIÓN' : 'EXPLORADOR'}</span>
                  </div>
                  <button id="acc-logout" class="w-full py-2.5 rounded-full lg-fab font-bold">Cerrar sesión</button>`
                : `
                  <div><div class="font-bold">Sin sesión</div>
                  <div class="lg-muted">Explora el mapa y los servicios sin cuenta. Regístrate solo cuando quieras reservar o colaborar como aliado.</div></div>
                  <button id="acc-open-auth" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Registrarme / Iniciar sesión</button>`;
              })()}
            </div>
            <div class="border-t border-white/25"></div>
            <!-- Modo de cuenta dentro de la tarjeta unificada -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <div class="font-bold">Modo de cuenta</div>
                  <div class="lg-muted">Una sola cuenta para explorar y colaborar</div>
                </div>
                <span class="lg-pill px-2.5 py-1 rounded-full font-bold">${(() => { const acc = state.partnerRegistry.find(a => a.id === state.session?.accountId); if (!acc) return 'INVITADO'; const ls = Object.values(acc.lines); return ls.some(l => l.status === 'ACTIVE') ? 'ALIADO ACTIVO' : ls.length ? 'EN REVISIÓN' : 'SIN LÍNEAS'; })()}</span>
              </div>
              <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                <button data-account-mode="explorador" class="account-mode-btn py-2 rounded-full font-bold ${(!state.session || state.accountMode === 'explorador') ? 'lg-pill-active' : 'lg-muted'}">Explorador</button>
                <button data-account-mode="aliado" class="account-mode-btn py-2 rounded-full font-bold ${(state.session && state.accountMode === 'aliado') ? 'lg-pill-active' : 'lg-muted'}">Colaborador / Aliado</button>
              </div>
              ${!state.session ? '<div class="lg-muted">Como invitado solo exploras. Para colaborar como aliado primero crea tu cuenta o inicia sesión; Aura te entrevista después.</div>' : state.accountMode === 'aliado' ? '<button id="acc-open-interview" class="w-full py-2.5 rounded-full lg-pill-active font-bold">Entrevista multicategoría de Aliado</button><button id="acc-open-dashboard" class="w-full py-2.5 rounded-full lg-fab font-bold">Mi dashboard de Aliado</button><button id="acc-open-onboarding" class="w-full py-2.5 rounded-full lg-fab font-bold">Registro Aliado / Staff (clásico)</button>' : ''}
            </div>
            </div>
            <!-- Tarjeta 2: acciones rápidas, después de la unificada -->
            <div class="grid grid-cols-3 gap-2.5 text-center">
              <button id="acc-go-res" class="lg-float-card hover-lift p-3 rounded-2xl flex flex-col items-center gap-1.5 font-semibold">
                <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center">${ic('utensils', 'w-4 h-4')}</span>
                <span>Reservas</span>
              </button>
              <button id="acc-go-rides" class="lg-float-card hover-lift p-3 rounded-2xl flex flex-col items-center gap-1.5 font-semibold">
                <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center">${ic('taxi', 'w-4 h-4')}</span>
                <span>Viajes</span>
              </button>
              <div class="lg-float-card hover-lift p-3 rounded-2xl flex flex-col items-center gap-1.5 font-semibold">
                <span class="w-9 h-9 rounded-xl lg-icon-orb flex items-center justify-center">${ic('wallet', 'w-4 h-4')}</span>
                <span>Billetera</span>
              </div>
            </div>

            <!-- Floating Emerald Allergy Card (Checked by Default) -->
            <div class="lg-emerald rounded-2xl p-3.5 space-y-2.5">
              <div class="flex items-start gap-2.5">
                <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('leaf', 'w-4 h-4')}</span>
                <div>
                  <div class="font-bold">Alergias de tu perfil (Por defecto)</div>
                  <div class="opacity-85">Marcadas automáticamente al reservar mesa</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${ALL_PROFILE_ALLERGIES.map(alg => {
                  const isOn = state.profileAllergies.includes(alg);
                  return `
                    <button data-palg="${alg}" class="prof-alg-btn px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1 transition ${isOn ? 'lg-pill-active' : 'lg-pill opacity-75'}">
                      ${ic(isOn ? 'check' : 'plus', 'w-3 h-3')}<span>${alg}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Floating Single Promo Carousel Card -->
            ${state.promoDismissed ? '' : `
              <div class="lg-float-card rounded-2xl p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold inline-flex items-center gap-1.5">${ic('sparkles', 'w-3.5 h-3.5')}<span>${p.title}</span></span>
                  <div class="flex items-center gap-1 shrink-0">
                    <button id="prev-promo" class="lg-fab w-6 h-6 rounded-full flex items-center justify-center">${ic('chevLeft', 'w-3.5 h-3.5')}</button>
                    <span class="font-mono px-1">${p.badge}</span>
                    <button id="next-promo" class="lg-fab w-6 h-6 rounded-full flex items-center justify-center">${ic('chevRight', 'w-3.5 h-3.5')}</button>
                    <button id="close-promo" class="w-6 h-6 rounded-full flex items-center justify-center opacity-70">${ic('close', 'w-3.5 h-3.5')}</button>
                  </div>
                </div>
                <p class="lg-muted">${p.desc}</p>
              </div>
            `}

            <!-- Floating Category Cards -->
            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Movilidad y Experiencias</div>
              <div class="lg-float-card rounded-2xl divide-y divide-white/25">
                <div class="p-3 flex items-center justify-between">
                  <span class="inline-flex items-center gap-2.5">${ic('utensils', 'w-4 h-4')}<span>Mis reservas para salir a comer</span></span>
                  <span class="font-semibold inline-flex items-center gap-1">1 activa ${ic('chevRight', 'w-3.5 h-3.5')}</span>
                </div>
                <div class="p-3 flex items-center justify-between">
                  <span class="inline-flex items-center gap-2.5">${ic('taxi', 'w-4 h-4')}<span>Mis viajes y taxis programados</span></span>
                  ${ic('chevRight', 'w-3.5 h-3.5 opacity-60')}
                </div>
                <div class="p-3 flex items-center justify-between">
                  <span class="inline-flex items-center gap-2.5">${ic('heart', 'w-4 h-4')}<span>Restaurantes y destinos guardados</span></span>
                  ${ic('chevRight', 'w-3.5 h-3.5 opacity-60')}
                </div>
              </div>
            </div>

            <div class="space-y-1.5">
              <div class="text-xs font-bold uppercase tracking-wider lg-subtle px-1">Cuenta y Seguridad</div>
              <div class="lg-float-card rounded-2xl divide-y divide-white/25">
                <div class="p-3 flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    ${ic('shield', 'w-4 h-4')}
                    <div>
                      <div class="font-semibold">Cuenta y seguridad HX</div>
                      <div class="lg-muted">Configuración unificada</div>
                    </div>
                  </div>
                  ${ic('chevRight', 'w-3.5 h-3.5 opacity-60')}
                </div>
                <div class="p-3 flex items-center justify-between">
                  <span class="inline-flex items-center gap-2.5">${ic('help', 'w-4 h-4')}<span>Ayuda con Viajes o Reservas</span></span>
                  ${ic('chevRight', 'w-3.5 h-3.5 opacity-60')}
                </div>
              </div>
            </div>
          </div>

          <!-- FLOATING ACTION CAPSULE AT BOTTOM OF ACCOUNT -->
          <div class="absolute bottom-3 inset-x-4 z-10">
            <button id="test-sync-checkout" class="w-full py-2.5 px-4 rounded-full lg-pill-active font-semibold text-xs shadow-xl flex items-center justify-between active:scale-95 transition">
              <span class="inline-flex items-center gap-2">${ic('leaf', 'w-4 h-4')}<span>Aplicar ${state.profileAllergies.length} alergias en mi reserva</span></span>
              ${ic('arrowRight', 'w-4 h-4')}
            </button>
          </div>
        `;

        const scroller = document.getElementById('acc-scroll');
        scroller?.addEventListener('scroll', () => {
          const shouldCompact = scroller.scrollTop > 22;
          if (shouldCompact !== state.accountCompact) {
            state.accountCompact = shouldCompact;
            const hdr = document.getElementById('acc-header');
            if (hdr) hdr.className = `lg-float-island rounded-2xl px-3.5 ${shouldCompact ? 'py-2' : 'py-3.5'} flex items-center justify-between transition-all duration-200`;
          }
        });
        document.getElementById('acc-back-home')?.addEventListener('click', () => setScreen('home'));
        document.getElementById('acc-go-res')?.addEventListener('click', () => setScreen('checkout'));
        document.getElementById('acc-go-rides')?.addEventListener('click', () => setScreen('home'));
        box.querySelectorAll('.prof-alg-btn').forEach(b => {
          b.addEventListener('click', () => {
            const alg = b.dataset.palg;
            if (state.profileAllergies.includes(alg)) {
              state.profileAllergies = state.profileAllergies.filter(x => x !== alg);
              state.checkedBookingProfileAllergies = state.checkedBookingProfileAllergies.filter(x => x !== alg);
            } else {
              state.profileAllergies.push(alg);
              if (!state.checkedBookingProfileAllergies.includes(alg)) state.checkedBookingProfileAllergies.push(alg);
            }
            renderAfterPhone();
          });
        });
        box.querySelectorAll('.account-mode-btn').forEach(b => {
          b.addEventListener('click', () => {
            if (b.dataset.accountMode === 'aliado' && !state.session) {
              state.authIntent = 'ally'; state.authTab = 'register'; setScreen('auth'); return;
            }
            state.accountMode = b.dataset.accountMode;
            state.partnerDraft.identity.mode = state.accountMode;
            renderAfterPhone();
          });
        });
        document.getElementById('acc-open-onboarding')?.addEventListener('click', () => setScreen('onboarding'));
        document.getElementById('acc-open-interview')?.addEventListener('click', () => setScreen(state.session ? 'partner-interview' : 'auth'));
        document.getElementById('acc-open-dashboard')?.addEventListener('click', () => setScreen(state.session ? 'partner-dashboard' : 'auth'));
        document.getElementById('acc-open-auth')?.addEventListener('click', () => { state.authIntent = 'explorer'; setScreen('auth'); });
        document.getElementById('acc-logout')?.addEventListener('click', () => {
          state.session = window.HypeServices.logoutSession();
          saveSession(); state.authMessage = 'Sesión cerrada. Puedes registrar otra cuenta o iniciar sesión.';
          setScreen('auth');
        });
        document.getElementById('test-sync-checkout')?.addEventListener('click', () => {
          state.checkedBookingProfileAllergies = [...state.profileAllergies];
          state.checkoutStep = 'form';
          setScreen('checkout');
        });
        document.getElementById('prev-promo')?.addEventListener('click', () => { state.promoIndex = (state.promoIndex + promos.length - 1) % promos.length; renderAfterPhone(); });
        document.getElementById('next-promo')?.addEventListener('click', () => { state.promoIndex = (state.promoIndex + 1) % promos.length; renderAfterPhone(); });
        document.getElementById('close-promo')?.addEventListener('click', () => { state.promoDismissed = true; renderAfterPhone(); });

      } else if (['auth', 'partner-interview', 'admin-review', 'partner-dashboard', 'ally-profile'].includes(state.screen)) {
        const H = window.HypeServices;
        const myAccount = state.partnerRegistry.find(a => a.id === state.session?.accountId);
        const catTitle = (id) => H.SERVICE_CATEGORIES.find(c => c.id === id)?.title || id;
        const statusChip = (st) => `<span class="lg-pill px-2.5 py-1 rounded-full font-bold shrink-0">${st}</span>`;
        const header = (title, sub) => `
          <div class="px-3 pt-3 pb-1 shrink-0 z-10">
            <div class="lg-float-island rounded-2xl px-3.5 py-3 flex items-center gap-2.5">
              <button class="back-home-btn w-8 h-8 rounded-full lg-fab flex items-center justify-center shrink-0">${ic('arrowLeft', 'w-4 h-4')}</button>
              <div class="min-w-0"><div class="font-bold truncate">${title}</div><div class="lg-muted text-xs">${sub}</div></div>
            </div>
          </div>`;

        if (state.screen === 'auth' || ((state.screen === 'partner-interview' || state.screen === 'partner-dashboard') && !myAccount)) {
          const isRegister = state.authTab === 'register';
          if (!state.authIntent) state.authIntent = (state.screen === 'partner-interview' || state.screen === 'partner-dashboard') ? 'ally' : 'explorer';
          const allyMode = state.authIntent === 'ally' || state.authIntent === 'interview' || state.authIntent === 'dashboard';
          box.innerHTML = `
            ${header(isRegister ? (allyMode ? 'Crear cuenta de Colaborador / Aliado' : 'Crear tu cuenta de Explorador') : (allyMode ? 'Iniciar sesión como Aliado' : 'Iniciar sesión como Explorador'), allyMode ? 'Gestionas el servicio que se oferta · Aura te entrevista por categoría' : 'Reservas, favoritos y experiencias en Acapulco')}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              <div class="flex flex-col items-center gap-1 py-1">
                <span class="maleta-avatar ${allyMode ? 'maleta-aliado' : ''}" style="width:52px;height:68px"></span>
                <div class="text-lg tracking-wide"><strong class="${allyMode ? 'text-[#6b3410]' : ''}">HYPE</strong> <span class="font-light tracking-[0.18em] ${allyMode ? 'text-[#b07d2b]' : ''}">XPERIENCE</span></div>
                <div class="lg-muted">${allyMode ? 'Colaborador / Aliado · piel lisa' : 'Explorador · Acapulco'}</div>
              </div>
              <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                <button data-auth-intent="explorer" class="auth-intent-btn py-2 rounded-full font-bold ${!allyMode ? 'lg-pill-active' : 'lg-muted'}">Explorador</button>
                <button data-auth-intent="ally" class="auth-intent-btn py-2 rounded-full font-bold ${allyMode ? 'lg-pill-active' : 'lg-muted'}">Colaborador / Aliado</button>
              </div>
              <div class="lg-fab p-1 rounded-full grid grid-cols-2 gap-1 text-center">
                <button data-auth-tab="register" class="auth-tab-btn py-2 rounded-full font-bold ${isRegister ? 'lg-pill-active' : 'lg-muted'}">Registrarme</button>
                <button data-auth-tab="login" class="auth-tab-btn py-2 rounded-full font-bold ${!isRegister ? 'lg-pill-active' : 'lg-muted'}">Iniciar sesión</button>
              </div>
              ${state.authMessage ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.authMessage)}</div>` : ''}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                ${isRegister ? `
                <label class="block space-y-1"><span class="font-semibold">${allyMode ? 'Nombre o negocio' : 'Tu nombre'}</span>
                  <input id="auth-name" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="name" /></label>
                ${allyMode ? `<label class="block space-y-1"><span class="font-semibold">WhatsApp de contacto del negocio</span>
                  <input id="auth-whatsapp" type="tel" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="tel" /></label>` : ''}` : ''}
                <label class="block space-y-1"><span class="font-semibold">Correo</span>
                  <input id="auth-email" type="email" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="email" /></label>
                <label class="block space-y-1"><span class="font-semibold">Contraseña</span>
                  <span class="relative block">
                    <input id="auth-password" type="password" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 pr-20 outline-none font-semibold" autocomplete="${isRegister ? 'new-password' : 'current-password'}" />
                    <button type="button" id="auth-toggle-pass" class="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full lg-pill font-bold">Mostrar</button>
                  </span>
                  ${isRegister ? '<span class="lg-muted block">Mínimo 8 caracteres, con mayúscula, número y símbolo recomendado.</span>' : ''}</label>
                ${!isRegister ? '<button type="button" id="auth-forgot" class="font-bold underline underline-offset-2">¿Olvidaste tu contraseña?</button>' : ''}
                ${isRegister ? `
                <label class="flex items-start gap-2.5 cursor-pointer">
                  <input id="auth-terms" type="checkbox" class="mt-0.5 w-4 h-4 shrink-0" ${state.termsChecked ? 'checked' : ''} />
                  <span>Acepto los <button type="button" data-legal="terminos" class="legal-link font-bold underline underline-offset-2">Términos y Condiciones</button> y el <button type="button" data-legal="privacidad" class="legal-link font-bold underline underline-offset-2">Aviso de Privacidad</button>${allyMode ? ' y el <button type="button" data-legal="contrato-aliado" class="legal-link font-bold underline underline-offset-2">Contrato de Aliado</button>' : ''}.</span>
                </label>
                <label class="flex items-start gap-2.5 cursor-pointer">
                  <input id="auth-marketing" type="checkbox" class="mt-0.5 w-4 h-4 shrink-0" ${state.marketingChecked ? 'checked' : ''} />
                  <span>Quiero recibir avisos comerciales y promociones. <span class="lg-muted">(Opcional, puedes negarte sin afectar tu cuenta.)</span></span>
                </label>` : ''}
                <button id="auth-submit" class="w-full py-3 rounded-full lg-pill-active font-bold">${isRegister ? (allyMode ? 'Crear cuenta y empezar entrevista' : 'Crear cuenta de Explorador') : (allyMode ? 'Entrar a mi cuenta de Aliado' : 'Entrar como Explorador')}</button>
                <div class="lg-muted">${allyMode ? 'Aura te entrevista por las categorías que operes: movilidad, mesas, mar, playa, eventos o estancias. One By Pro acepta cada línea antes de ofertarla.' : 'Una sola cuenta: si después operas un servicio, cambias a Colaborador / Aliado desde tu perfil sin crear otra cuenta.'}</div>
              </div>
              <button id="auth-explore" class="w-full py-3 rounded-full lg-fab font-bold">Explorar sin cuenta</button>
              ${state.legalDoc ? `<div class="lg-float-card rounded-3xl p-4 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-bold text-sm">${state.legalDoc === 'terminos' ? 'Términos y Condiciones' : state.legalDoc === 'privacidad' ? 'Aviso de Privacidad' : 'Contrato de Aliado'}</div>
                  <button id="legal-close" class="w-7 h-7 rounded-full lg-fab flex items-center justify-center">${ic('close', 'w-3.5 h-3.5')}</button>
                </div>
                <div class="lg-muted">Versión 2026-12-13 · Borrador para revisión legal antes del lanzamiento.</div>
                ${state.legalDoc === 'terminos' ? `
                  <p><strong>1. Servicio.</strong> HYPE XPERIENCE es una plataforma que conecta Exploradores con Aliados verificados de servicios turísticos en Acapulco. El servicio lo presta el Aliado; la plataforma gestiona reserva, pago y comprobante.</p>
                  <p><strong>2. Precios.</strong> Todo precio se muestra en MXN con IVA incluido y costo total antes de pagar, conforme a la Ley Federal de Protección al Consumidor.</p>
                  <p><strong>3. Cancelación.</strong> Cada servicio muestra su política de cancelación y reembolso antes de la compra; el comprobante electrónico detalla servicio, fecha, total y proveedor.</p>
                  <p><strong>4. Cuenta.</strong> Eres responsable de tu contraseña. Puedes cerrar tu cuenta y ejercer tus derechos ARCO en cualquier momento.</p>`
                : state.legalDoc === 'privacidad' ? `
                  <p><strong>Responsable.</strong> One By Pro, operador de HYPE XPERIENCE en Acapulco, Guerrero. Domicilio y correo de contacto se publicarán en la versión final.</p>
                  <p><strong>Datos.</strong> Nombre, correo, WhatsApp, reservas y, solo si los registras, datos de salud como alergias alimentarias, que son datos sensibles y requieren tu consentimiento expreso.</p>
                  <p><strong>Finalidades.</strong> Crear tu cuenta, gestionar reservas y pagos, seguridad y soporte. Los avisos comerciales son opcionales y requieren tu aceptación separada.</p>
                  <p><strong>Derechos ARCO.</strong> Puedes acceder, rectificar, cancelar u oponerte al uso de tus datos, y revocar tu consentimiento, escribiendo al correo de contacto. Respondemos en los plazos de la LFPDPPP vigente.</p>`
                : `
                  <p><strong>1. Verificación.</strong> Cada línea de servicio se activa solo tras evidencia y aceptación de One By Pro. Solo líneas ACTIVE se ofertan.</p>
                  <p><strong>2. Comisión.</strong> 5% los primeros 30 días desde la activación y 10% desde el día 31, sobre el precio con IVA; las propinas son 100% del personal.</p>
                  <p><strong>3. Precios y cupo.</strong> El Aliado mantiene precios, horarios y capacidad reales y actualizados; la plataforma muestra el total al Explorador.</p>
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
          document.getElementById('auth-explore')?.addEventListener('click', () => setScreen('home'));
          document.getElementById('auth-toggle-pass')?.addEventListener('click', (e) => {
            const input = document.getElementById('auth-password');
            if (input) { input.type = input.type === 'password' ? 'text' : 'password'; e.target.textContent = input.type === 'password' ? 'Mostrar' : 'Ocultar'; }
          });
          box.querySelectorAll('.legal-link').forEach(b => b.addEventListener('click', (e) => {
            e.preventDefault(); state.legalDoc = b.dataset.legal; renderAfterPhone();
          }));
          document.getElementById('legal-close')?.addEventListener('click', () => { state.legalDoc = null; renderAfterPhone(); });
          document.getElementById('auth-terms')?.addEventListener('change', (e) => { state.termsChecked = e.target.checked; });
          document.getElementById('auth-marketing')?.addEventListener('change', (e) => { state.marketingChecked = e.target.checked; });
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
          document.getElementById('recover-submit')?.addEventListener('click', () => {
            const email = document.getElementById('recover-email')?.value || '';
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { state.authMessage = 'Escribe un correo válido.'; renderAfterPhone(); return; }
            state.authTab = 'login';
            state.authMessage = 'Si existe una cuenta con ese correo, te enviamos un enlace para restablecer tu contraseña. Revisa tu bandeja y spam.';
            renderAfterPhone();
          });
          document.getElementById('auth-submit')?.addEventListener('click', async () => {
            const email = document.getElementById('auth-email')?.value || '';
            const password = document.getElementById('auth-password')?.value || '';
            if (password.length < 8) { state.authMessage = 'La contraseña debe tener al menos 8 caracteres.'; renderAfterPhone(); return; }
            if (isRegister && !document.getElementById('auth-terms')?.checked) { state.authMessage = 'Acepta los Términos y Condiciones y el Aviso de Privacidad para crear tu cuenta.'; renderAfterPhone(); return; }
            const passwordHash = await hashPassword(password);
            const res = isRegister
              ? H.registerPartner(state.partnerRegistry, {
                  name: document.getElementById('auth-name')?.value || '',
                  whatsapp: document.getElementById('auth-whatsapp')?.value || '',
                  email, passwordHash, termsVersion: '2026-12-13',
                  marketingOptIn: !!document.getElementById('auth-marketing')?.checked
                })
              : H.authenticatePartner(state.partnerRegistry, email, passwordHash);
            if (!res.ok) { state.authMessage = res.error; renderAfterPhone(); return; }
            state.session = res.session;
            state.authMessage = '';
            savePartnerRegistry(); saveSession();
            const acc = state.partnerRegistry.find(a => a.id === res.session.accountId);
            const hasActive = acc && Object.values(acc.lines).some(l => l.status === 'ACTIVE');
            if (state.authIntent === 'ally' || state.authIntent === 'interview') {
              state.accountMode = 'aliado';
              setScreen(hasActive ? 'partner-dashboard' : 'partner-interview');
            } else if (state.authIntent === 'dashboard') {
              state.accountMode = 'aliado'; setScreen('partner-dashboard');
            } else {
              state.accountMode = 'explorador'; setScreen('account');
            }
            state.authIntent = null;
          });

        } else if (state.screen === 'partner-interview') {

          const lines = Object.values(myAccount.lines);
          box.innerHTML = `
            ${header('Entrevista de Aliado', 'Aura entrevista · una cuenta, todas tus categorías')}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              <div class="lg-float-card rounded-2xl p-3 flex gap-2.5">
                <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('sparkles', 'w-4 h-4')}</span>
                <div><strong>Soy Aura, tu entrevistadora.</strong><div class="lg-muted">Elige las categorías que operas. Por cada una te pido los datos y la evidencia de que tienes lo que describes. One By Pro acepta o declina cada línea por separado; solo ACTIVE aparece en el mapa.</div></div>
              </div>
              ${state.interviewMessage ? `<div class="lg-float-card rounded-2xl p-3 font-semibold" role="alert">${escHtml(state.interviewMessage)}</div>` : ''}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                <label class="block space-y-1"><span class="font-semibold">Tu nombre o negocio</span>
                  <input id="int-name" value="${escHtml(myAccount.name)}" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
                <label class="block space-y-1"><span class="font-semibold">WhatsApp de contacto</span>
                  <input id="int-whatsapp" value="${escHtml(myAccount.whatsapp)}" type="tel" class="w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>
              </div>
              <div>
                <div class="font-bold px-1 pb-1.5">¿Qué categorías operas?</div>
                <div class="grid grid-cols-2 gap-2">
                  ${H.SERVICE_CATEGORIES.map(c => `
                    <button data-int-category="${c.id}" class="int-category-btn ${myAccount.lines[c.id] ? 'lg-pill-active' : 'lg-float-card'} rounded-2xl p-3 text-left font-bold min-h-[52px]">
                      ${c.title}${myAccount.lines[c.id] ? `<div class="text-[11px] opacity-80">${myAccount.lines[c.id].status}</div>` : ''}
                    </button>`).join('')}
                </div>
              </div>
              ${lines.map(line => {
                const req = H.CATEGORY_REQUIREMENTS[line.categoryId];
                const check = H.lineChecklist(myAccount, line.categoryId);
                const editable = line.status === 'DRAFT';
                return `
                <div class="lg-float-card rounded-2xl p-3.5 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <div class="font-bold">${catTitle(line.categoryId)}</div>${statusChip(line.status)}
                  </div>
                  ${line.declineReason ? `<div class="lg-fab rounded-2xl p-2.5"><strong>Declinado:</strong> ${escHtml(line.declineReason)}<div class="lg-muted">Corrige y reenvía; no pierdes lo capturado.</div></div>` : ''}
                  ${req.questions.map(([field, prompt]) => `
                    <label class="block space-y-1"><span class="font-semibold">${prompt}</span>
                      <input data-int-answer="${line.categoryId}:${field}" value="${escHtml(line.answers[field])}" ${editable ? '' : 'disabled'} class="int-answer w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" /></label>`).join('')}
                  ${req.evidence.map(([field, prompt]) => `
                    <label class="block space-y-1"><span class="font-semibold">Evidencia: ${prompt}</span>
                      <span class="flex items-center gap-2">
                        <input data-int-evidence="${line.categoryId}:${field}" type="file" accept="image/*,.pdf" ${editable ? '' : 'disabled'} class="int-evidence flex-1 min-w-0 text-[11px]" />
                      </span>
                      ${line.evidence[field] ? `<span class="lg-muted">Adjunto: ${escHtml(line.evidence[field])}</span>` : '<span class="lg-muted">Sin adjuntar</span>'}
                    </label>`).join('')}
                  ${editable ? `
                    <div class="lg-muted font-semibold">${check.complete ? 'Expediente completo. Listo para revisión.' : `Faltan ${check.missingQuestions.length} datos y ${check.missingEvidence.length} evidencias.`}</div>
                    <button data-int-submit="${line.categoryId}" class="int-submit-btn w-full py-2.5 rounded-full lg-pill-active font-bold">Enviar ${catTitle(line.categoryId)} a revisión</button>`
                  : `<div class="lg-muted font-semibold">${line.status === 'PENDING_REVIEW' ? 'En revisión de One By Pro.' : line.status === 'ACTIVE' ? 'Activa: ya aparece en el mapa y en tu dashboard.' : 'Pausada por el administrador.'}</div>`}
                </div>`;
              }).join('')}
              <button id="int-go-dashboard" class="w-full py-3 rounded-full lg-fab font-bold">Ver mi dashboard de Aliado</button>
              <button class="logout-btn w-full py-3 rounded-full lg-fab font-bold">Cerrar sesión</button>
            </div>`;
          const syncIdentity = () => {
            myAccount.name = document.getElementById('int-name')?.value || '';
            myAccount.whatsapp = document.getElementById('int-whatsapp')?.value || '';
          };
          box.querySelectorAll('.int-category-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            const cat = b.dataset.intCategory;
            if (myAccount.lines[cat]) H.removeServiceLine(myAccount, cat);
            else H.addServiceLine(myAccount, cat);
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.int-answer').forEach(input => input.addEventListener('input', () => {
            const [cat, field] = input.dataset.intAnswer.split(':');
            H.setLineAnswer(myAccount, cat, field, input.value); savePartnerRegistry();
          }));
          box.querySelectorAll('.int-evidence').forEach(input => input.addEventListener('change', () => {
            const [cat, field] = input.dataset.intEvidence.split(':');
            H.addLineEvidence(myAccount, cat, field, input.files?.[0]?.name || '');
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.int-submit-btn').forEach(b => b.addEventListener('click', () => {
            syncIdentity();
            if (!myAccount.name.trim() || myAccount.whatsapp.replace(/\D/g, '').length < 10) {
              state.interviewMessage = 'Antes de enviar: escribe tu nombre y un WhatsApp válido.';
              renderAfterPhone(); return;
            }
            const res = H.submitServiceLine(myAccount, b.dataset.intSubmit);
            state.interviewMessage = res.ok
              ? `${catTitle(b.dataset.intSubmit)} enviado a revisión (PENDING_REVIEW). One By Pro lo acepta o declina con su interruptor.`
              : `Expediente incompleto: faltan ${res.missingQuestions.length} datos y ${res.missingEvidence.length} evidencias.`;
            savePartnerRegistry(); renderAfterPhone();
          }));
          document.getElementById('int-go-dashboard')?.addEventListener('click', () => { syncIdentity(); savePartnerRegistry(); setScreen('partner-dashboard'); });

        } else if (state.screen === 'admin-review') {
          const rows = state.partnerRegistry.flatMap(acc => Object.values(acc.lines)
            .filter(line => line.status !== 'DRAFT' || line.declineReason)
            .map(line => ({ acc, line })));
          box.innerHTML = `
            ${header('Admin One By Pro', 'Interruptor de registros de aliados · acceso separado')}
            <div class="px-3.5 pt-2.5"><div class="lg-float-card rounded-2xl p-3 flex items-center gap-3">
              <span class="maleta-avatar maleta-admin" style="width:38px;height:50px"></span>
              <div><div class="font-bold text-xs">One By Pro · Administrador</div>
              <div class="lg-muted text-xs">Perfil predeterminado: maleta de piel de cocodrilo café</div></div>
            </div></div>
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              <div class="lg-float-card rounded-2xl p-3"><strong>Cola de revisión.</strong><div class="lg-muted">Acepta, declina o pausa cada línea de servicio. El agente armó el expediente; la decisión es tuya y queda en auditoría.</div></div>
              ${rows.length ? rows.map(({ acc, line }) => {
                const req = H.CATEGORY_REQUIREMENTS[line.categoryId];
                const key = `${acc.id}:${line.categoryId}`;
                const isOn = line.status === 'ACTIVE';
                return `
                <div class="lg-float-card rounded-2xl p-3.5 space-y-2.5">
                  <div class="flex items-center justify-between gap-2">
                    <div class="min-w-0"><div class="font-bold truncate">${escHtml(acc.name || 'Sin nombre')}</div>
                    <div class="lg-muted">${catTitle(line.categoryId)} · ${escHtml(acc.whatsapp)}</div></div>
                    ${statusChip(line.status)}
                  </div>
                  <div class="space-y-1">
                    ${req.questions.map(([f, label]) => `<div><span class="lg-muted">${label}</span> <strong>${escHtml(line.answers[f] || '—')}</strong></div>`).join('')}
                    ${req.evidence.map(([f, label]) => `<div><span class="lg-muted">${label}:</span> <strong>${escHtml(line.evidence[f] || 'sin adjuntar')}</strong></div>`).join('')}
                  </div>
                  ${line.declineReason ? `<div class="lg-fab rounded-2xl p-2.5"><strong>Motivo de declinación:</strong> ${escHtml(line.declineReason)}</div>` : ''}
                  <input data-admin-reason="${key}" placeholder="Motivo (al declinar o pausar)" class="admin-reason w-full lg-fab rounded-2xl px-3.5 py-2.5 outline-none font-semibold" autocomplete="off" />
                  <div class="flex items-center gap-2">
                    <button data-admin-toggle="${key}" role="switch" aria-checked="${isOn}" class="admin-toggle-btn flex items-center gap-2.5 flex-1 py-2.5 px-3 rounded-full font-bold ${isOn ? 'lg-pill-active' : 'lg-fab'}">
                      <span class="relative w-11 h-6 rounded-full shrink-0" style="background:${isOn ? '#0E8345' : 'rgba(120,120,128,.45)'}">
                        <span class="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow" style="left:${isOn ? '22px' : '2px'}; transition:left .2s"></span>
                      </span>
                      <span>${isOn ? 'Activo · tocar para pausar' : line.status === 'SUSPENDED' ? 'Pausado · tocar para reactivar' : 'Aceptar registro'}</span>
                    </button>
                    ${line.status === 'PENDING_REVIEW' ? `<button data-admin-decline="${key}" class="admin-decline-btn px-4 py-2.5 rounded-full lg-fab font-bold">Declinar</button>` : ''}
                  </div>
                </div>`;
              }).join('') : '<div class="lg-float-card rounded-2xl p-4 text-center font-semibold">No hay registros en revisión.</div>'}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-1.5">
                <div class="font-bold">Auditoría</div>
                ${state.partnerRegistry.flatMap(acc => acc.audit.map(a => ({ acc, a }))).slice(-8).reverse().map(({ acc, a }) =>
                  `<div class="lg-muted">${escHtml(a.at.slice(0, 16).replace('T', ' '))} · ${escHtml(acc.name)} · ${catTitle(a.categoryId)}: ${a.from} → ${a.to} por ${escHtml(a.admin)}${a.reason ? ' · ' + escHtml(a.reason) : ''}</div>`).join('') || '<div class="lg-muted">Sin movimientos todavía.</div>'}
              </div>
            </div>`;
          const reasonFor = (key) => box.querySelector(`[data-admin-reason="${key}"]`)?.value || '';
          box.querySelectorAll('.admin-toggle-btn').forEach(b => b.addEventListener('click', () => {
            const [accId, cat] = b.dataset.adminToggle.split(':');
            const acc = state.partnerRegistry.find(a => a.id === accId);
            const line = acc.lines[cat];
            const decision = line.status === 'ACTIVE' ? 'pause' : 'accept';
            H.adminReviewLine(acc, cat, decision, { admin: 'One By Pro', reason: reasonFor(b.dataset.adminToggle) });
            savePartnerRegistry(); renderAfterPhone();
          }));
          box.querySelectorAll('.admin-decline-btn').forEach(b => b.addEventListener('click', () => {
            const [accId, cat] = b.dataset.adminDecline.split(':');
            const acc = state.partnerRegistry.find(a => a.id === accId);
            H.adminReviewLine(acc, cat, 'decline', { admin: 'One By Pro', reason: reasonFor(b.dataset.adminDecline) || 'Evidencia insuficiente' });
            savePartnerRegistry(); renderAfterPhone();
          }));

        } else if (state.screen === 'ally-profile') {
          const acc = state.partnerRegistry.find(a => a.id === state.selectedOffer?.accountId);
          const line = acc?.lines[state.selectedOffer?.categoryId];
          const media = acc && line ? H.mediaList(acc, line.categoryId) : [];
          const cover = acc && line ? H.coverMedia(acc, line.categoryId) : null;
          const a = line?.answers || {};
          box.innerHTML = `
            ${header(acc ? escHtml(acc.name) : 'Aliado', line ? catTitle(line.categoryId) + ' · ficha pública' : '')}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              ${cover ? `<img src="${cover.dataUrl}" alt="" class="w-full h-52 object-cover rounded-3xl" />`
                : `<div class="lg-float-card rounded-3xl h-40 flex items-center justify-center font-semibold">Sin foto de portada todavía</div>`}
              ${media.length > 1 ? `<div class="flex gap-2 overflow-x-auto pb-1">
                ${media.map(m => `<img src="${m.dataUrl}" alt="${escHtml(m.name)}" class="w-24 h-16 object-cover rounded-2xl shrink-0" />`).join('')}
              </div>` : ''}
              <div class="lg-float-card rounded-2xl p-3.5 space-y-2">
                <div class="font-bold text-sm">${escHtml(a.serviceName || a.businessName || a.brand || (acc && acc.name) || '')}</div>
                ${Object.entries(a).map(([k, v]) => `<div><span class="lg-muted">${escHtml(k)}:</span> <strong>${escHtml(v)}</strong></div>`).join('')}
                <div class="lg-muted">Operado por ${acc ? escHtml(acc.name) : ''} · verificado por One By Pro</div>
              </div>
              <button id="ally-reserve" class="w-full py-3 rounded-full lg-pill-active font-bold">Reservar con este aliado</button>
              ${myAccount && acc && myAccount.id === acc.id ? '<button id="ally-my-dashboard" class="w-full py-3 rounded-full lg-fab font-bold">Este es mi servicio · Ir a mi dashboard</button>' : ''}
            </div>`;
          document.getElementById('ally-reserve')?.addEventListener('click', () => setScreen('checkout'));
          document.getElementById('ally-my-dashboard')?.addEventListener('click', () => setScreen('partner-dashboard'));

        } else {
          const modules = H.dashboardModules(myAccount);
          const lines = Object.values(myAccount.lines);
          const activeLines = lines.filter(l => l.status === 'ACTIVE');
          const previewLines = lines.filter(l => l.status !== 'ACTIVE');
          const panelFor = (line) => {
            const a = line.answers || {};
            const locked = line.status !== 'ACTIVE';
            const head = `<div class="flex items-center justify-between gap-2">
                <div class="font-bold">${catTitle(line.categoryId)}</div>${statusChip(line.status)}</div>
              ${locked ? '<div class="lg-muted font-semibold">Vista previa: se desbloquea cuando One By Pro acepte esta línea.</div>' : ''}`;
            const bar = (label, pct, detail) => `<div class="space-y-1">
                <div class="flex justify-between gap-2"><span class="font-semibold">${label}</span><span class="lg-muted">${detail}</span></div>
                <div class="h-2 rounded-full" style="background:rgba(120,120,128,.25)"><div class="h-2 rounded-full" style="width:${pct}%;background:#0E8345"></div></div></div>`;
            const rows = {
              'mar-tours': `
                <div class="lg-muted">${escHtml(a.serviceName || 'Tu embarcación')} · Muelle: ${escHtml(a.dock || 'por definir')} · Capacidad: ${escHtml(a.capacity || '—')} pasajeros</div>
                ${bar('Salida 11:00', 72, 'cupo por horario')}
                ${bar('Salida 13:00', 45, 'cupo por horario')}
                ${bar('Salida 16:30', 88, 'casi llena')}
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Boletos QR</div><div class="lg-muted">escanear al abordar</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Manifiesto</div><div class="lg-muted">pasajeros por salida</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Corte</div><div class="lg-muted">del día por embarcación</div></div>
                </div>`,
              'movilidad': `
                <div class="lg-muted">${escHtml(a.model || 'Tu unidad')} · Placas ${escHtml(a.plates || '—')} · Gama ${escHtml(a.tier || '—')}</div>
                ${bar('Viajes de hoy', 60, 'estado en línea')}
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Viajes</div><div class="lg-muted">solicitudes</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Mi unidad</div><div class="lg-muted">documentos</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Ganancias</div><div class="lg-muted">y comisión</div></div>
                </div>`,
              'mesas-clubes': `
                <div class="lg-muted">${escHtml(a.businessName || 'Tu negocio')} · ${escHtml(a.schedule || '')}</div>
                ${bar('Mesas ocupadas', 64, 'mapa de mesas')}
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Cocina</div><div class="lg-muted">comandas</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Mesas</div><div class="lg-muted">turnos</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Menú</div><div class="lg-muted">precios con IVA</div></div>
                </div>`,
              'playa-day-pass': `
                <div class="lg-muted">${escHtml(a.businessName || 'Tu club')} · ${escHtml(a.schedule || '')}</div>
                ${bar('Camastros de hoy', 55, 'inventario day pass')}
                <div class="grid grid-cols-2 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Accesos del día</div><div class="lg-muted">QR de entrada</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Inventario</div><div class="lg-muted">disponibilidad</div></div>
                </div>`,
              'eventos': `
                <div class="lg-muted">${escHtml(a.brand || 'Tu evento')} · ${escHtml(a.venue || '')} · Aforo ${escHtml(a.capacity || '—')}</div>
                ${bar('Boletos vendidos', 70, 'aforo en vivo')}
                <div class="grid grid-cols-2 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Escáner QR</div><div class="lg-muted">acceso</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Corte</div><div class="lg-muted">por evento</div></div>
                </div>`,
              'estancias-villa': `
                <div class="lg-muted">${escHtml(a.businessName || 'Tu propiedad')} · ${escHtml(a.zone || '')}</div>
                ${bar('Ocupación del mes', 58, 'calendario de noches')}
                <div class="grid grid-cols-3 gap-2 text-center">
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Noches</div><div class="lg-muted">tarifas</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Limpieza</div><div class="lg-muted">tareas</div></div>
                  <div class="lg-fab rounded-2xl p-2.5"><div class="font-bold text-sm">Check-in</div><div class="lg-muted">huéspedes</div></div>
                </div>`
            };
            return `<div class="lg-float-card rounded-2xl p-3.5 space-y-3 ${locked ? 'opacity-80' : ''}">${head}${rows[line.categoryId] || ''}</div>`;
          };
          box.innerHTML = `
            ${header('Dashboard de Aliado', escHtml(myAccount.name || 'Tu cuenta') + ' · vista previa con datos de ejemplo')}
            <div class="flex-1 overflow-y-auto px-3.5 pt-2.5 pb-28 space-y-3.5 text-xs">
              <div class="grid grid-cols-4 gap-2 text-center">
                <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">12</div><div class="lg-muted">Reservas hoy</div></div>
                <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">$4,850</div><div class="lg-muted">Ingresos MXN</div></div>
                <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">68%</div><div class="lg-muted">Ocupación</div></div>
                <div class="lg-float-card rounded-2xl p-2.5"><div class="font-bold text-base">4.9</div><div class="lg-muted">Calificación</div></div>
              </div>
              ${activeLines.map(panelFor).join('')}
              ${previewLines.map(panelFor).join('')}
              ${!lines.length ? '<div class="lg-float-card rounded-2xl p-4 text-center font-semibold">Aún no agregas categorías. Empieza la entrevista con Aura y tu dashboard se genera con los módulos de cada servicio.</div>' : ''}
              ${lines.map(line => {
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
                  <div class="lg-muted">Estas fotos se muestran en tu ficha pública cuando ${catTitle(line.categoryId)} está ACTIVE. La portada es la primera que ve el viajero.</div>
                  ${media.length ? `<div class="grid grid-cols-3 gap-2">
                    ${media.map(m => `<div class="relative">
                      <img src="${m.dataUrl}" alt="${escHtml(m.name)}" class="w-full h-20 object-cover rounded-2xl" />
                      ${m.cover ? '<span class="absolute top-1 left-1 lg-pill-active px-2 py-0.5 rounded-full font-bold text-[10px]">PORTADA</span>' : ''}
                      <div class="flex gap-1 mt-1">
                        ${m.cover ? '' : `<button data-media-cover="${line.categoryId}:${m.id}" class="media-cover-btn flex-1 py-1 rounded-full lg-fab font-bold text-[11px]">Portada</button>`}
                        <button data-media-remove="${line.categoryId}:${m.id}" class="media-remove-btn flex-1 py-1 rounded-full lg-fab font-bold text-[11px]">Quitar</button>
                      </div>
                    </div>`).join('')}
                  </div>` : '<div class="lg-fab rounded-2xl p-3 text-center font-semibold">Aún no cargas fotos. Sube las de tus embarcaciones para que el viajero vea tu servicio.</div>'}
                  <label class="block w-full py-3 rounded-full lg-pill-active font-bold text-center cursor-pointer">
                    Cargar fotos
                    <input data-media-upload="${line.categoryId}" type="file" accept="image/*" multiple class="media-upload hidden" />
                  </label>
                </div>`;
              }).join('')}
              <div>
                <div class="font-bold px-1 pb-1.5">Módulos de tu cuenta</div>
                <div class="grid grid-cols-2 gap-2">
                  ${modules.map(m => `<div class="lg-float-card rounded-2xl p-3 font-bold min-h-[50px] flex items-center">${m}</div>`).join('')}
                </div>
              </div>
              <div class="lg-muted px-1">Cifras de vista previa. Al conectar reservas y pagos reales, este dashboard mostrará tus datos en vivo.</div>
              <button id="dash-go-interview" class="w-full py-3 rounded-full lg-pill-active font-bold">Entrevista / agregar categorías</button>
              <button class="logout-btn w-full py-3 rounded-full lg-fab font-bold">Cerrar sesión</button>
            </div>`;
          document.getElementById('dash-go-interview')?.addEventListener('click', () => setScreen('partner-interview'));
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
              const dataUrl = await shrinkImage(file);
              if (dataUrl) H.addMedia(myAccount, cat, { name: file.name, dataUrl });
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
        box.querySelectorAll('.logout-btn').forEach(b => b.addEventListener('click', () => {
          state.session = H.logoutSession(); saveSession();
          state.authMessage = 'Sesión cerrada. Puedes registrar otra cuenta o iniciar sesión.';
          setScreen('auth');
        }));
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
            state.checkoutStep = 'form';
            setScreen('checkout');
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

      } else {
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

                <label class="lg-fab rounded-2xl p-2.5 flex items-center justify-between cursor-pointer">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-xl lg-icon-orb flex items-center justify-center shrink-0">${ic('refresh', 'w-4 h-4')}</span>
                    <div>
                      <div class="font-semibold">Incluir taxi de regreso (-15 %)</div>
                      <div class="lg-muted">Al concluir tu estancia (~2 h 30 min)</div>
                    </div>
                  </div>
                  <input id="toggle-return-taxi" type="checkbox" ${state.includeReturnTaxi ? 'checked' : ''} class="w-4 h-4" />
                </label>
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
          document.getElementById('toggle-return-taxi')?.addEventListener('change', e => {
            state.includeReturnTaxi = e.target.checked;
            renderAfterPhone();
          });
          const persistPass = async (decision) => {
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
          document.getElementById('reopen-taxi-offer')?.addEventListener('click', () => { state.checkoutStep = 'taxi_offer'; renderAfterPhone(); });
          document.getElementById('go-map-from-pass')?.addEventListener('click', () => setScreen('home'));
          document.getElementById('reset-checkout')?.addEventListener('click', () => {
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
                <label class="flex items-start gap-2 pt-1 border-t border-current/15 cursor-pointer">
                  <input id="prepay-ack" type="checkbox" ${state.prepayAccepted ? 'checked' : ''} class="mt-0.5" />
                  <span class="font-medium">Acepto el prepago hoy de <strong>MXN ${prepayTotal}.00</strong> acreditable a mi consumo.</span>
                </label>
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
        document.getElementById('prepay-ack')?.addEventListener('change', e => { state.prepayAccepted = e.target.checked; renderAfterPhone(); });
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
        document.getElementById('confirm-booking-btn')?.addEventListener('click', () => {
          if (isPrepay && !state.prepayAccepted) return;
          state.checkoutStep = 'taxi_offer';
          renderAfterPhone();
        });
      }
    }

    function renderSidebar() {
      const info = heuristicsByScreen[state.screen];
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

    renderPhones();
