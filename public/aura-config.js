// Configuración de Aura conversacional (Gemini vía Firebase AI Logic).
//
// SEGURIDAD: aquí NO va ninguna clave API ni secreto. La clave de Gemini la
// custodia Firebase AI Logic en el servidor de Google; el cliente solo se
// identifica con App Check (site key pública de reCAPTCHA v3, no es secreta).
//
// Para activar (ver docs/AURA-CONVERSACIONAL.md):
//   1. Habilitar AI Logic + Gemini Developer API en la consola de Firebase.
//   2. Registrar la app web en App Check (reCAPTCHA v3) y pegar abajo la
//      site key pública.
//   3. Poner enabled: true.
// Con enabled: false la app funciona idéntica al guion actual de Aura.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HX_AURA_CONFIG = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  return Object.freeze({
    // Interruptor principal. Activado 2026-12-20 tras habilitar AI Logic y
    // App Check en consola. false = Aura guionada, sin red ni SDK.
    enabled: true,
    // Modelo Gemini Flash (configurable; verifica disponibilidad en AI Logic).
    model: 'gemini-2.5-flash',
    // Site key PÚBLICA de reCAPTCHA v3 para Firebase App Check. Vacía hasta
    // registrar la app en consola. Sin ella, Aura conversacional no arranca
    // y cae al guion (App Check es obligatorio en Firebase AI Logic).
    appCheckSiteKey: '6LedH00uAAAAACDyZ97Mwqi_vmFERdi8i7ZXJQar',
    // Versión del SDK modular de Firebase que se carga de forma diferida
    // solo cuando Aura conversacional se usa por primera vez.
    sdkVersion: '12.4.0',
    // Tiempo máximo de espera al modelo antes de caer al guion.
    timeoutMs: 20000,
    // Turnos de historial que se mandan como contexto.
    maxHistoryTurns: 12,
    // Temperatura baja: extracción de datos, no creatividad.
    temperature: 0.4
  });
});
