// Configuración de Hype View: transmisión en vivo 24 h de un punto
// estratégico de Acapulco, cara alterna de Explorar (deslizar ↔).
//
// CÓMO CONFIGURAR LA TRANSMISIÓN (cuando Pedro pase el enlace):
//   1. Pegar en streamUrl la URL de la señal. Formatos aceptados:
//      - HLS:     https://ejemplo.com/camara/playlist.m3u8
//      - YouTube: https://www.youtube.com/watch?v=XXXX
//                 https://youtu.be/XXXX
//                 https://www.youtube.com/live/XXXX
//      - Embed:   https://www.youtube.com/embed/XXXX
//   2. Escribir en placeName el nombre real del punto (ej. "La Quebrada").
//   3. Desplegar a ambos sitios. Sin streamUrl, Hype View muestra el
//      estado vacío honesto y no inventa cámara, lugar ni datos.
//
// analysis: valores reales cuando exista la fuente de análisis; mientras
// sean null, el panel muestra «Por conectar», sin cifras inventadas.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HX_HYPE_VIEW_CONFIG = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  return Object.freeze({
    streamUrl: '',
    placeName: '',
    analysis: Object.freeze({
      afluencia: null,
      trafico: null,
      ambiente: null,
      recomendacion: null
    })
  });
});
