const test = require('node:test');
const assert = require('node:assert/strict');
const Aura = require('../public/aura-ai.js');
const config = require('../public/aura-config.js');

const READY = { enabled: true, model: 'gemini-2.5-flash', appCheckSiteKey: 'site-key-publica', timeoutMs: 1000 };

test('config activada: encendida con site key pública, sin secretos, modelo Flash', () => {
  assert.equal(config.enabled, true);
  assert.match(config.model, /flash/i);
  assert.match(config.appCheckSiteKey, /^6L[\w-]{38}$/);
  const serialized = JSON.stringify(config);
  assert.doesNotMatch(serialized, /AIza|sk-|api[_-]?key/i);
});

test('sin enabled o sin App Check no arranca: respaldo al guion', () => {
  assert.equal(Aura.conversationalStatus(config).ready, true);
  assert.equal(Aura.conversationalStatus({ enabled: true, model: 'm', appCheckSiteKey: '' }).reason,
    'missing-app-check-key');
  assert.equal(Aura.conversationalStatus(READY).ready, true);
});

test('prompt de sistema: reglas duras en ambos modos', () => {
  const collab = Aura.buildSystemPrompt({ mode: 'collaborator', categoryId: 'mar-tours' });
  assert.match(collab, /Nunca inventes precios/);
  assert.match(collab, /Nunca apruebas/);
  assert.match(collab, /One By Pro revisa/);
  assert.match(collab, /serviceName/);
  const explorer = Aura.buildSystemPrompt({ mode: 'explorer' });
  assert.match(explorer, /catálogo ACTIVE/);
  assert.match(explorer, /vacío honesto/);
  assert.match(explorer, /Máximo 3/);
});

test('faltantes por categoría espejo de la entrevista', () => {
  assert.deepEqual(Aura.missingFieldsFor('mar-tours', {}),
    ['serviceName', 'dock', 'capacity', 'schedule']);
  assert.deepEqual(Aura.missingFieldsFor('mar-tours',
    { serviceName: 'SEA WOLF', dock: 'Malecón', capacity: '15', schedule: '11:00' }), []);
  assert.deepEqual(Aura.missingFieldsFor('categoria-invalida', {}), []);
});

test('parseo válido: normaliza y descarta claves no permitidas', () => {
  const parsed = Aura.parseAuraResponse(JSON.stringify({
    reply: 'Perfecto, ¿a qué hora salen?',
    extractedFields: { serviceName: 'SEA WOLF', capacity: 15, password: 'x', status: 'ACTIVE', categoryId: 'mar-tours' },
    missingFields: ['schedule', 'inventado'],
    confidence: 1.7,
    action: 'ask'
  }));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.data.extractedFields,
    { serviceName: 'SEA WOLF', capacity: 15, categoryId: 'mar-tours' });
  assert.deepEqual(parsed.data.missingFields, ['schedule']);
  assert.equal(parsed.data.confidence, 1);
});

test('parseo acepta cerca de código y rechaza basura sin lanzar', () => {
  const fenced = Aura.parseAuraResponse('```json\n{"reply":"Hola","action":"none"}\n```');
  assert.equal(fenced.ok, true);
  assert.equal(fenced.data.reply, 'Hola');
  for (const bad of ['', 'sin json', '{roto', '{"reply":""}', '[]', null, 42]) {
    assert.equal(Aura.parseAuraResponse(bad).ok, false, String(bad));
  }
});

test('fusión: no pisa datos confirmados salvo corrección explícita', () => {
  const merged = Aura.mergeExtractedFields(
    { serviceName: 'LED YATELIN', capacity: '15' },
    { serviceName: 'OTRO', capacity: '20', dock: 'Puerto Marqués' });
  assert.equal(merged.fields.serviceName, 'LED YATELIN');
  assert.equal(merged.fields.capacity, '15');
  assert.equal(merged.fields.dock, 'Puerto Marqués');
  assert.deepEqual(merged.skipped.sort(), ['capacity', 'serviceName']);
  const corrected = Aura.mergeExtractedFields(
    { capacity: '15' }, { capacity: '20' }, { allowOverwrite: ['capacity'] });
  assert.equal(corrected.fields.capacity, '20');
});

test('askAura apagada: fallback inmediato sin transporte', async () => {
  let called = false;
  const res = await Aura.askAura({
    config: { ...READY, enabled: false }, message: 'hola',
    transport: async () => { called = true; return '{}'; }
  });
  assert.equal(res.ok, false);
  assert.equal(res.fallback, true);
  assert.equal(res.reason, 'disabled');
  assert.equal(called, false);
});

test('askAura colaborador: extrae, fusiona y calcula faltantes', async () => {
  const res = await Aura.askAura({
    config: READY, mode: 'collaborator', categoryId: 'mar-tours',
    message: 'Tengo la lancha SEA WOLF para 15 personas, salimos del Malecón',
    knownFields: { schedule: '11:00' },
    transport: async (req) => {
      assert.match(req.systemPrompt, /Modo colaborador/);
      assert.match(req.userPrompt, /SEA WOLF/);
      return JSON.stringify({
        reply: 'Registrado. ¿Confirmas la salida 11:00?',
        extractedFields: { serviceName: 'SEA WOLF', capacity: 15, dock: 'Malecón', schedule: '12:00' },
        missingFields: [], confidence: 0.9, action: 'confirm'
      });
    }
  });
  assert.equal(res.ok, true);
  assert.equal(res.merged.fields.schedule, '11:00'); // no pisa lo confirmado
  assert.equal(res.merged.fields.serviceName, 'SEA WOLF');
  assert.deepEqual(res.missingFields, []);
});

test('askAura explorador: solo catálogo ACTIVE sanitizado en el prompt', async () => {
  const res = await Aura.askAura({
    config: READY, mode: 'explorer', message: '¿qué hay para cenar?',
    catalog: [{ id: 'a1', name: 'Milk Shake', categoryId: 'mesas-clubes', zone: 'Zócalo', priceFinal: 220, secret: 'x' }],
    transport: async (req) => {
      assert.match(req.userPrompt, /Milk Shake/);
      assert.doesNotMatch(req.userPrompt, /secret/);
      assert.match(req.systemPrompt, /recommendedIds/);
      return JSON.stringify({ reply: 'Milk Shake en el Zócalo, $220 final.', extractedFields: {}, missingFields: [], recommendedIds: ['a1'], confidence: 0.8, action: 'show_results' });
    }
  });
  assert.equal(res.ok, true);
  assert.equal(res.data.action, 'show_results');
  assert.deepEqual(res.data.recommendedIds, ['a1']);
});

const CATALOG = [
  { id: 'a1', name: 'Milk Shake', categoryId: 'mesas-clubes', zone: 'Zócalo', priceFinal: 220 },
  { id: 'b2', name: 'SEA WOLF', categoryId: 'mar-tours', zone: 'Malecón', priceFinal: 3150 }
];

function explorerWith(reply, extra, catalog) {
  return Aura.askAura({
    config: READY, mode: 'explorer', message: '¿qué hay?',
    catalog: catalog === undefined ? CATALOG : catalog,
    transport: async () => JSON.stringify({
      reply, extractedFields: {}, missingFields: [], confidence: 0.8,
      action: 'show_results', ...extra
    })
  });
}

test('anclaje: id fuera del catálogo cae al guion', async () => {
  const res = await explorerWith('Te recomiendo un lugar increíble.', { recommendedIds: ['inventado'] });
  assert.equal(res.ok, false);
  assert.equal(res.fallback, true);
  assert.equal(res.reason, 'grounding:unknown-id');
});

test('anclaje: show_results sin recommendedIds o con más de 3 cae al guion', async () => {
  const sinIds = await explorerWith('Milk Shake en el Zócalo.', {});
  assert.equal(sinIds.fallback, true);
  assert.equal(sinIds.reason, 'grounding:missing-ids');
  const muchos = await explorerWith('Varias opciones.', { recommendedIds: ['a1', 'b2', 'a1', 'b2'] });
  assert.equal(muchos.ok, true); // duplicados se deduplican a 2
  const cuatro = Aura.validateExplorerGrounding(
    { reply: 'Opciones.', action: 'show_results', recommendedIds: ['a1', 'b2', 'c3', 'd4'] },
    [...CATALOG, { id: 'c3', name: 'X' }, { id: 'd4', name: 'Y' }]);
  assert.equal(cuatro.ok, false);
  assert.equal(cuatro.reason, 'grounding:too-many-ids');
});

test('anclaje: precio inventado en el texto cae al guion; precio real pasa', async () => {
  const inventado = await explorerWith('Milk Shake, solo $150 final.', { recommendedIds: ['a1'] });
  assert.equal(inventado.fallback, true);
  assert.equal(inventado.reason, 'grounding:invented-price');
  const inventadoPesos = await explorerWith('SEA WOLF por 2,000 pesos.', { recommendedIds: ['b2'] });
  assert.equal(inventadoPesos.reason, 'grounding:invented-price');
  const real = await explorerWith('SEA WOLF, MXN 3,150 final para 15 personas.', { recommendedIds: ['b2'] });
  assert.equal(real.ok, true);
});

test('anclaje: show_results con catálogo vacío cae al guion; vacío honesto pasa', async () => {
  const vacio = await explorerWith('Claro, hay un yate disponible.', { recommendedIds: [] }, []);
  assert.equal(vacio.fallback, true);
  assert.equal(vacio.reason, 'grounding:empty-catalog');
  const honesto = await Aura.askAura({
    config: READY, mode: 'explorer', message: '¿yates?', catalog: [],
    transport: async () => JSON.stringify({
      reply: 'Ahorita no tengo opciones activas para eso; ¿quieres otra categoría?',
      extractedFields: {}, missingFields: [], recommendedIds: [], confidence: 0.7, action: 'ask'
    })
  });
  assert.equal(honesto.ok, true);
});

test('anclaje: no aplica a la entrevista de colaborador', async () => {
  const res = await Aura.askAura({
    config: READY, mode: 'collaborator', categoryId: 'mar-tours',
    message: 'Cobro 3,000 por hora',
    knownFields: { serviceName: 'SEA WOLF', dock: 'Malecón', capacity: '15', schedule: '11:00' },
    transport: async () => JSON.stringify({
      reply: 'Confirmo: $3,000 por hora. ¿Lo enviamos a revisión?',
      extractedFields: { price: 3000 }, missingFields: [], confidence: 0.9, action: 'confirm'
    })
  });
  assert.equal(res.ok, true);
});

test('askAura: error, cuota o JSON inválido caen al guion sin lanzar', async () => {
  const boom = await Aura.askAura({ config: READY, message: 'hola', transport: async () => { throw new Error('429 quota'); } });
  assert.equal(boom.fallback, true);
  assert.match(boom.reason, /429/);
  const garbage = await Aura.askAura({ config: READY, message: 'hola', transport: async () => 'claro que sí' });
  assert.equal(garbage.fallback, true);
  const slow = await Aura.askAura({
    config: { ...READY, timeoutMs: 10 }, message: 'hola',
    transport: () => new Promise(r => setTimeout(() => r('{"reply":"tarde"}'), 200))
  });
  assert.equal(slow.fallback, true);
  assert.match(slow.reason, /timeout/);
});
