// Arranque Firebase: con config conecta Auth + Firestore (nube, cualquier
// dispositivo); sin config la app sigue en modo local sin romperse.
(function () {
  var badgeEl = document.getElementById('firebase-status-badge');
  var config = window.HX_FIREBASE_CONFIG || null;
  var connected = !!(window.HXCloud && window.HXCloud.cloud.init(config));
  window.HX_CLOUD_ENABLED = connected;
  if (badgeEl) {
    badgeEl.textContent = connected
      ? 'Firebase conectado · nube'
      : 'Modo local · falta conectar Firebase (docs/FIREBASE.md)';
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
      prev.push({ id, ...payload, createdAt: new Date().toISOString() });
      localStorage.setItem('ux_reservations_lab', JSON.stringify(prev));
    } catch (_) {}
    return { ok: true, id, source: 'local_lab' };
  };
})();
