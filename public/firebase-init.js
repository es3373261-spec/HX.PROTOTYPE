// Modo laboratorio seguro: no conecta a ningun proyecto Firebase.
// Las reservas de prueba se guardan solo en este navegador.
const badgeEl = document.getElementById("firebase-status-badge");
if (badgeEl) badgeEl.textContent = "Laboratorio local \u00b7 sin Firebase";

window.trackUXEvent = function () {};

window.saveReservationToFirebase = async function (payload) {
  const id = "LAB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  try {
    const prev = JSON.parse(localStorage.getItem("ux_reservations_lab") || "[]");
    prev.push({ id, ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem("ux_reservations_lab", JSON.stringify(prev));
  } catch (_) {}
  return { ok: true, id, source: "local_lab" };
};
