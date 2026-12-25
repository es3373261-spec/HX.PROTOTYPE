// Hype View: lógica pura de la cara alterna de Explorar.
// Deslizar ↔ alterna Mapa / Hype View sin romper pane/zoom del mapa:
// en el mapa el gesto solo cuenta si nace en el borde; en Hype View,
// cualquier deslizamiento horizontal claro regresa.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXHypeView = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const EDGE_PX = 32;
  const MIN_DX = 64;

  // ¿El gesto es un swipe horizontal válido para cambiar de cara?
  // startX/width: posición inicial y ancho del contenedor.
  function isFaceSwipe(face, startX, width, dx, dy) {
    if (Math.abs(dx) < MIN_DX) return false;
    if (Math.abs(dx) < Math.abs(dy) * 1.6) return false;
    if (face === 'hypeview') return true;
    // En el mapa, solo desde el borde: el centro sigue siendo pane/zoom.
    return startX <= EDGE_PX || startX >= width - EDGE_PX;
  }

  // Cara siguiente: cualquier swipe válido alterna.
  function nextFace(face) {
    return face === 'hypeview' ? 'map' : 'hypeview';
  }

  function youtubeId(url) {
    const m = String(url || '').match(
      /(?:youtube\.com\/(?:watch\?[^#]*v=|live\/|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : '';
  }

  // Tipo de señal configurada: 'none' | 'hls' | 'youtube' | 'invalid'
  function streamKind(url) {
    const u = String(url || '').trim();
    if (!u) return 'none';
    if (/\.m3u8(\?|#|$)/i.test(u)) return 'hls';
    if (youtubeId(u)) return 'youtube';
    return 'invalid';
  }

  function youtubeEmbedUrl(url) {
    const id = youtubeId(url);
    if (!id) return '';
    return 'https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&mute=1&playsinline=1&rel=0';
  }

  // Filas del panel de análisis: valor real o «Por conectar», nunca inventado.
  function analysisRows(config) {
    const a = (config && config.analysis) || {};
    const row = (id, label) => ({
      id, label,
      value: a[id] != null && String(a[id]).trim() !== '' ? String(a[id]) : 'Por conectar'
    });
    return [
      row('afluencia', 'Afluencia'),
      row('trafico', 'Tráfico'),
      row('ambiente', 'Ambiente'),
      row('recomendacion', 'Recomendación cercana')
    ];
  }

  return { EDGE_PX, MIN_DX, isFaceSwipe, nextFace, streamKind, youtubeId, youtubeEmbedUrl, analysisRows };
});
