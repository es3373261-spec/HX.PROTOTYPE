// Aura conversacional: motor Gemini vía Firebase AI Logic (fase 1).
//
// Principios (reglas R1–R18 del repo):
// - Aura conversa y extrae datos; NUNCA aprueba líneas (eso es de One By Pro).
// - Nunca inventa precios, horarios, ubicaciones ni negocios.
// - Al explorador solo le ofrece el catálogo ACTIVE real que la app le pasa;
//   si no hay opciones, vacío honesto.
// - Toda respuesta del modelo se valida en cliente antes de aplicar nada.
// - Ante error, cuota agotada o JSON inválido, se devuelve fallback y la app
//   sigue con el guion actual sin romperse.
// - El SDK de Firebase AI Logic se carga de forma diferida, solo cuando Aura
//   conversacional está habilitada y se usa por primera vez. Sin secretos:
//   la clave de Gemini la custodia Firebase; el cliente usa App Check.
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXAuraAI = api;
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';

  const CATEGORIES = Object.freeze([
    { id: 'movilidad', title: 'HYPE TAXI', items: ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'] },
    { id: 'mesas-clubes', title: 'Mesas y Clubes', items: ['Restaurantes', 'Bares', 'Antros'] },
    { id: 'mar-tours', title: 'Mar y Tours', items: ['Yates', 'La Roqueta', 'Jet ski', 'Paracaídas', 'Banana', 'Buceo', 'Paseo en lancha', 'Esquiar', 'Snorkel', 'Kayak', 'Paddle'] },
    { id: 'playa-day-pass', title: 'Playa y Day Pass', items: ['Camastros', 'Acceso por día', 'Club de playa'] },
    { id: 'eventos', title: 'Eventos', items: ['Conciertos', 'Fiestas'] },
    { id: 'estancias-villa', title: 'Estancias y Villa', items: ['Hoteles', 'Villas', 'Casas', 'Departamentos'] }
  ]);

  // Campos que la entrevista necesita por categoría. Espejo de
  // CATEGORY_REQUIREMENTS.questions en hype-services.js (sin evidencias:
  // fotos/documentos se adjuntan con las tarjetas del guion, no por chat).
  const REQUIRED_FIELDS = Object.freeze({
    'movilidad': ['tier', 'plates', 'model', 'zone'],
    'mesas-clubes': ['businessName', 'schedule', 'capacity', 'zone'],
    'mar-tours': ['serviceName', 'dock', 'capacity', 'schedule'],
    'playa-day-pass': ['businessName', 'inventory', 'schedule'],
    'eventos': ['brand', 'venue', 'capacity', 'schedule'],
    'estancias-villa': ['businessName', 'capacity', 'zone', 'rules']
  });

  // Campos que el modelo puede extraer. Todo lo demás se descarta al validar.
  const EXTRACTABLE_FIELDS = Object.freeze([
    'name', 'whatsapp', 'categoryId',
    'tier', 'plates', 'model', 'zone',
    'businessName', 'schedule', 'capacity',
    'serviceName', 'dock', 'inventory',
    'brand', 'venue', 'rules',
    'price', 'unit', 'detail'
  ]);

  const ACTIONS = Object.freeze(['ask', 'confirm', 'show_results', 'fallback', 'none']);
  const MAX_REPLY_CHARS = 1200;
  const MAX_FIELD_CHARS = 300;

  function isBlank(value) {
    return value == null || (typeof value === 'string' && !value.trim())
      || (Array.isArray(value) && !value.length);
  }

  // Faltantes de una categoría según los datos ya capturados.
  function missingFieldsFor(categoryId, fields) {
    const required = REQUIRED_FIELDS[categoryId] || [];
    const data = fields || {};
    return required.filter(f => isBlank(data[f]));
  }

  function buildSystemPrompt(opts) {
    const o = opts || {};
    const mode = o.mode === 'collaborator' ? 'collaborator' : 'explorer';
    const lines = [
      'Eres Aura, la asistente conversacional de Hype Xperience en Acapulco.',
      'Hablas español claro y breve, como una persona que ayuda, sin tecnicismos.',
      'Categorías de Hype: ' + CATEGORIES.map(c => c.title + ' (' + c.items.join(', ') + ')').join('; ') + '.',
      'Reglas que nunca rompes:',
      '- Nunca inventes precios, horarios, ubicaciones, negocios ni disponibilidad. Si no tienes el dato, dilo y pregunta.',
      '- Nunca apruebas ni prometes aprobar una línea de colaborador: One By Pro revisa cada línea por separado y solo lo validado aparece en el mapa.',
      '- Si el usuario pide algo fuera de Hype Xperience, redirige con amabilidad a los servicios de la app.',
      '- No pidas contraseñas, datos bancarios completos ni códigos de verificación.',
      'Responde SIEMPRE con un solo objeto JSON válido, sin texto fuera del JSON, con esta forma:',
      '{"reply":"tu mensaje para el usuario","extractedFields":{},"missingFields":[],"recommendedIds":[],"confidence":0.0,"action":"ask"}',
      'action solo puede ser: ask (preguntas un dato), confirm (pides confirmar datos capturados), show_results (muestras opciones del catálogo), fallback (no puedes ayudar con eso), none.',
      'confidence es tu certeza de 0 a 1 sobre los datos extraídos.'
    ];
    if (mode === 'collaborator') {
      lines.push(
        'Modo colaborador: entrevistas a la persona para registrar su servicio. Extrae de su mensaje libre todos los datos que dé, aunque vengan varios en una frase.',
        'extractedFields solo puede usar estas claves: ' + EXTRACTABLE_FIELDS.join(', ') + '.',
        'categoryId solo puede ser: ' + CATEGORIES.map(c => c.id).join(', ') + '.',
        'Pregunta solo por los datos que falten, uno o dos por turno, en lenguaje natural.',
        'Las fotos y documentos no se piden por chat: dile que los adjunte en las tarjetas de la entrevista.',
        'Cuando ya no falte nada, usa action confirm y resume los datos para que la persona los confirme antes de enviar a revisión.'
      );
      if (o.categoryId && REQUIRED_FIELDS[o.categoryId]) {
        lines.push('Categoría en registro: ' + o.categoryId + '. Datos requeridos: ' + REQUIRED_FIELDS[o.categoryId].join(', ') + '.');
      }
    } else {
      lines.push(
        'Modo explorador: ayudas a encontrar planes y reservar.',
        'Solo puedes recomendar servicios del catálogo ACTIVE que se te pasa en el mensaje del sistema de cada turno. Nunca recomiendes nada fuera de ese catálogo.',
        'Si el catálogo no trae opciones para lo que pide, dilo con honestidad (vacío honesto) y sugiere otra categoría o zona, sin inventar.',
        'extractedFields puede traer categoryId, zone, capacity (personas) y schedule si el usuario los menciona.',
        'Máximo 3 recomendaciones por respuesta, con el precio final tal como viene en el catálogo.',
        'Si usas action show_results, recommendedIds es obligatorio: trae los id exactos de los servicios recomendados tal como vienen en el catálogo, máximo 3. Nunca inventes un id.',
        'Todo monto que menciones en reply debe ser el priceFinal exacto de alguna opción del catálogo; si una opción no trae precio, di precio por confirmar sin inventar cifra.',
        'Si el catálogo está vacío, nunca uses show_results ni recommendedIds: responde el vacío honesto con action ask o none.'
      );
    }
    return lines.join('\n');
  }

  function sanitizeCatalog(catalog) {
    if (!Array.isArray(catalog)) return [];
    return catalog.slice(0, 30).map(c => ({
      id: String(c && c.id || ''),
      name: String(c && c.name || '').slice(0, 120),
      category: String(c && c.category || c && c.categoryId || '').slice(0, 60),
      zone: String(c && c.zone || '').slice(0, 80),
      priceFinal: (c && typeof c.priceFinal === 'number' && Number.isFinite(c.priceFinal)) ? c.priceFinal : null,
      schedule: String(c && c.schedule || '').slice(0, 80)
    })).filter(c => c.id && c.name);
  }

  function buildUserPrompt(opts) {
    const o = opts || {};
    const parts = [];
    const history = Array.isArray(o.history) ? o.history.slice(-12) : [];
    if (history.length) {
      parts.push('Historial reciente:');
      for (const turn of history) {
        const who = turn && turn.from === 'user' ? 'Usuario' : 'Aura';
        parts.push(who + ': ' + String(turn && turn.text || '').slice(0, 500));
      }
      parts.push('');
    }
    if (o.mode === 'collaborator') {
      parts.push('Datos ya capturados (no los vuelvas a preguntar): ' + JSON.stringify(o.knownFields || {}));
      const missing = o.missingFields || missingFieldsFor(o.categoryId, o.knownFields);
      parts.push('Datos que faltan: ' + (missing.length ? missing.join(', ') : 'ninguno'));
    } else {
      const catalog = sanitizeCatalog(o.catalog);
      parts.push('Catálogo ACTIVE real (única fuente permitida): ' + JSON.stringify(catalog));
      if (!catalog.length) parts.push('El catálogo está vacío para esta búsqueda: responde con vacío honesto.');
    }
    parts.push('Mensaje del usuario: ' + String(o.message || '').slice(0, 1000));
    parts.push('Responde solo el objeto JSON.');
    return parts.join('\n');
  }

  function sanitizeExtractedFields(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    for (const key of EXTRACTABLE_FIELDS) {
      const value = raw[key];
      if (isBlank(value)) continue;
      if (key === 'categoryId') {
        if (CATEGORIES.some(c => c.id === value)) out.categoryId = value;
        continue;
      }
      if (typeof value === 'number' && Number.isFinite(value)) { out[key] = value; continue; }
      if (typeof value === 'string') out[key] = value.trim().slice(0, MAX_FIELD_CHARS);
    }
    return out;
  }

  // Valida y normaliza la respuesta del modelo. Nunca lanza: si algo no
  // cuadra devuelve { ok:false, reason } y la app cae al guion.
  function parseAuraResponse(text) {
    if (typeof text !== 'string' || !text.trim()) return { ok: false, reason: 'empty' };
    let raw = text.trim();
    const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) raw = fence[1].trim();
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start < 0 || end <= start) return { ok: false, reason: 'no-json' };
    let data;
    try { data = JSON.parse(raw.slice(start, end + 1)); }
    catch (_) { return { ok: false, reason: 'invalid-json' }; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, reason: 'not-object' };
    const reply = typeof data.reply === 'string' ? data.reply.trim().slice(0, MAX_REPLY_CHARS) : '';
    if (!reply) return { ok: false, reason: 'no-reply' };
    let confidence = Number(data.confidence);
    if (!Number.isFinite(confidence)) confidence = 0;
    confidence = Math.max(0, Math.min(1, confidence));
    const action = ACTIONS.includes(data.action) ? data.action : 'ask';
    const missingFields = Array.isArray(data.missingFields)
      ? data.missingFields.filter(f => typeof f === 'string' && EXTRACTABLE_FIELDS.includes(f)).slice(0, 12)
      : [];
    // Se conservan hasta 10 para que el anclaje detecte más de 3.
    const recommendedIds = Array.isArray(data.recommendedIds)
      ? [...new Set(data.recommendedIds.filter(id => typeof id === 'string' && id.trim()).map(id => id.trim()))].slice(0, 10)
      : [];
    return {
      ok: true,
      data: {
        reply,
        extractedFields: sanitizeExtractedFields(data.extractedFields),
        missingFields,
        recommendedIds,
        confidence,
        action
      }
    };
  }

  // Montos con marca de moneda en el texto ($220, MXN 1,250.50, 300 pesos).
  // Números sin moneda (personas, horarios, conteos) no son precios.
  function amountsInText(text) {
    const amounts = [];
    const pattern = /(?:MXN|\$)\s*(\d[\d,]*(?:\.\d{1,2})?)|(\d[\d,]*(?:\.\d{1,2})?)\s*(?:MXN|pesos)\b/gi;
    let match;
    while ((match = pattern.exec(String(text || ''))) !== null) {
      const value = Number(String(match[1] || match[2]).replace(/,/g, ''));
      if (Number.isFinite(value)) amounts.push(value);
    }
    return amounts;
  }

  // Verificación de anclaje (etapa 3 Data Science): el texto de Gemini solo
  // pasa si todo lo que recomienda y todo monto que menciona existe en el
  // catálogo ACTIVE que se le pasó. Si no cuadra, la app cae al guion.
  function validateExplorerGrounding(data, catalog) {
    const clean = sanitizeCatalog(catalog);
    const ids = new Set(clean.map(c => c.id));
    const recommendedIds = (data && data.recommendedIds) || [];
    if (!clean.length && data && data.action === 'show_results') {
      return { ok: false, reason: 'grounding:empty-catalog' };
    }
    if (recommendedIds.length > 3) return { ok: false, reason: 'grounding:too-many-ids' };
    if (recommendedIds.some(id => !ids.has(id))) {
      return { ok: false, reason: 'grounding:unknown-id' };
    }
    if (data && data.action === 'show_results' && !recommendedIds.length) {
      return { ok: false, reason: 'grounding:missing-ids' };
    }
    const prices = new Set(clean
      .filter(c => typeof c.priceFinal === 'number')
      .map(c => Math.round(c.priceFinal * 100)));
    const invented = amountsInText(data && data.reply)
      .some(amount => !prices.has(Math.round(amount * 100)));
    if (invented) return { ok: false, reason: 'grounding:invented-price' };
    return { ok: true };
  }

  // Fusiona campos extraídos sin pisar datos ya confirmados/capturados.
  // Solo sobrescribe claves listadas en opts.allowOverwrite (corrección
  // explícita del usuario). Devuelve qué se aplicó y qué se omitió.
  function mergeExtractedFields(confirmed, extracted, opts) {
    const base = Object.assign({}, confirmed || {});
    const allow = new Set((opts && opts.allowOverwrite) || []);
    const applied = {};
    const skipped = [];
    for (const [key, value] of Object.entries(sanitizeExtractedFields(extracted))) {
      if (!isBlank(base[key]) && !allow.has(key)) { skipped.push(key); continue; }
      base[key] = value;
      applied[key] = value;
    }
    return { fields: base, applied, skipped };
  }

  // ¿Puede arrancar Aura conversacional? Sin enabled o sin site key de
  // App Check no se carga SDK ni se hace red: respaldo al guion.
  function conversationalStatus(config) {
    const cfg = config || {};
    if (!cfg.enabled) return { ready: false, reason: 'disabled' };
    if (!String(cfg.appCheckSiteKey || '').trim()) return { ready: false, reason: 'missing-app-check-key' };
    if (!String(cfg.model || '').trim()) return { ready: false, reason: 'missing-model' };
    return { ready: true, reason: 'ok' };
  }

  let modelPromise = null;

  // Carga diferida del SDK modular de Firebase AI Logic. Solo corre cuando
  // conversationalStatus dice ready y el usuario usa Aura por primera vez.
  function loadModel(config) {
    if (modelPromise) return modelPromise;
    const version = String(config.sdkVersion || '12.4.0');
    const base = 'https://www.gstatic.com/firebasejs/' + version + '/';
    modelPromise = (async () => {
      const [{ initializeApp }, { initializeAppCheck, ReCaptchaV3Provider }, { getAI, getGenerativeModel, GoogleAIBackend }] =
        await Promise.all([
          import(base + 'firebase-app.js'),
          import(base + 'firebase-app-check.js'),
          import(base + 'firebase-ai.js')
        ]);
      const firebaseConfig = root.HX_FIREBASE_CONFIG;
      if (!firebaseConfig) throw new Error('missing-firebase-config');
      // App secundaria: la principal sigue en el SDK compat de la app.
      const app = initializeApp(firebaseConfig, 'aura-ai');
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(String(config.appCheckSiteKey)),
        isTokenAutoRefreshEnabled: true
      });
      const ai = getAI(app, { backend: new GoogleAIBackend() });
      return getGenerativeModel(ai, {
        model: String(config.model),
        systemInstruction: buildSystemPrompt({ mode: 'explorer' }),
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: typeof config.temperature === 'number' ? config.temperature : 0.4
        }
      });
    })();
    modelPromise.catch(() => { modelPromise = null; });
    return modelPromise;
  }

  async function defaultTransport(request) {
    const model = await loadModel(request.config);
    // El prompt de sistema depende del modo; se antepone al turno para no
    // recrear el modelo por modo.
    const prompt = request.systemPrompt + '\n\n' + request.userPrompt;
    const result = await model.generateContent(prompt);
    return result && result.response ? result.response.text() : '';
  }

  // Punto de entrada. Nunca lanza: { ok:true, data, merged, missingFields }
  // o { ok:false, fallback:true, reason } para seguir con el guion.
  // opts.transport es inyectable para pruebas sin red.
  async function askAura(opts) {
    const o = opts || {};
    const config = o.config || root.HX_AURA_CONFIG || {};
    const status = conversationalStatus(config);
    if (!status.ready) return { ok: false, fallback: true, reason: status.reason };
    const message = String(o.message || '').trim();
    if (!message) return { ok: false, fallback: true, reason: 'empty-message' };
    const mode = o.mode === 'collaborator' ? 'collaborator' : 'explorer';
    const knownFields = o.knownFields || {};
    const missing = missingFieldsFor(o.categoryId, knownFields);
    const request = {
      config,
      systemPrompt: buildSystemPrompt({ mode, categoryId: o.categoryId }),
      userPrompt: buildUserPrompt({
        mode, message, history: o.history, knownFields,
        categoryId: o.categoryId, missingFields: missing, catalog: o.catalog
      })
    };
    const transport = typeof o.transport === 'function' ? o.transport : defaultTransport;
    const timeoutMs = typeof config.timeoutMs === 'number' && config.timeoutMs > 0 ? config.timeoutMs : 20000;
    let text;
    try {
      text = await Promise.race([
        transport(request),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), timeoutMs))
      ]);
    } catch (err) {
      return { ok: false, fallback: true, reason: 'transport:' + String(err && err.message || err).slice(0, 80) };
    }
    const parsed = parseAuraResponse(typeof text === 'string' ? text : '');
    if (!parsed.ok) return { ok: false, fallback: true, reason: parsed.reason };
    if (parsed.data.action === 'fallback') return { ok: false, fallback: true, reason: 'model-fallback', data: parsed.data };
    if (mode === 'explorer') {
      const grounding = validateExplorerGrounding(parsed.data, o.catalog);
      if (!grounding.ok) return { ok: false, fallback: true, reason: grounding.reason, data: parsed.data };
    }
    const merged = mergeExtractedFields(knownFields, parsed.data.extractedFields, o.mergeOpts);
    return {
      ok: true,
      data: parsed.data,
      merged,
      missingFields: missingFieldsFor(o.categoryId, merged.fields)
    };
  }

  return {
    CATEGORIES, REQUIRED_FIELDS, EXTRACTABLE_FIELDS, ACTIONS,
    buildSystemPrompt, buildUserPrompt, sanitizeCatalog,
    parseAuraResponse, sanitizeExtractedFields, mergeExtractedFields,
    amountsInText, validateExplorerGrounding,
    missingFieldsFor, conversationalStatus, askAura
  };
});
