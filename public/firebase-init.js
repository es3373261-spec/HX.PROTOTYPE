// Arranque Firebase sin bloquear el pintado (Pedro 2026-12-28): la app
// pinta en modo local de inmediato y el CDN de Firebase carga tarde;
// al llegar se conecta Auth + Firestore y se avisa a app.js
// (__hxCloudLateInit) para conectar la nube sin recargar. Sin config o
// sin red, la app sigue en modo local sin romperse.
(function () {
  var badgeEl = document.getElementById('firebase-status-badge');
  var config = window.HX_FIREBASE_CONFIG || null;
  var connected = false;
  window.HX_CLOUD_ENABLED = false;

  function tryConnect() {
    if (connected) return true;
    connected = !!(window.firebase && window.HXCloud && window.HXCloud.cloud.init(config));
    window.HX_CLOUD_ENABLED = connected;
    if (badgeEl) {
      badgeEl.textContent = connected
        ? 'Firebase conectado · nube'
        : 'Modo local · falta conectar Firebase (docs/FIREBASE.md)';
    }
    if (connected && window.__hxCloudLateInit) window.__hxCloudLateInit();
    return connected;
  }

  if (!tryConnect() && config) {
    var files = [
      'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
      'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
      'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'
    ];
    var loadNext = function (i) {
      if (i >= files.length) { tryConnect(); return; }
      var script = document.createElement('script');
      script.src = files[i];
      script.onload = function () { loadNext(i + 1); };
      script.onerror = function () { /* sin red: modo local, sin romper */ };
      document.head.appendChild(script);
    };
    loadNext(0);
  }

  window.trackUXEvent = function () {};

  // Registro de reserva del checkout: en la nube queda en reservations/;
  // los pases QR del wallet se sincronizan aparte vía HXCloud.
  window.saveReservationToFirebase = async function (payload) {
    var cloud = window.HXCloud && window.HXCloud.cloud;
    if (connected && cloud && cloud.user) {
      try {
        var ref = await cloud.db.collection('reservations').add({
          ...payload, explorerUid: cloud.user.uid, createdAt: new Date().toISOString()
        });
        return { ok: true, id: ref.id, source: 'firestore' };
      } catch (_) { /* cae a local */ }
    }
    var id = 'LAB-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    try {
      var prev = JSON.parse(localStorage.getItem('ux_reservations_lab') || '[]');
      if (!Array.isArray(prev)) prev = [];
      prev.push({ id, ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem('ux_reservations_lab', JSON.stringify(prev));
    } catch (_) {}
    return { ok: true, id, source: 'local_lab' };
  };
})();
