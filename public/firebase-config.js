// Configuración web de Firebase del proyecto onebypro-b0d7d.
// Es PÚBLICA (identifica el proyecto, no es un secreto): la seguridad la
// dan Authentication y firestore.rules, no ocultar esta config.
//
// Cómo llenarla (Pedro, una sola vez — pasos completos en docs/FIREBASE.md):
//   Firebase Console → onebypro-b0d7d → Configuración del proyecto →
//   Tus apps → app web → copiar el objeto firebaseConfig y pegarlo aquí:
//
// window.HX_FIREBASE_CONFIG = {
//   apiKey: "...", authDomain: "onebypro-b0d7d.firebaseapp.com",
//   projectId: "onebypro-b0d7d", storageBucket: "onebypro-b0d7d.appspot.com",
//   messagingSenderId: "...", appId: "..."
// };
//
// Mientras siga en null, la app funciona en modo local (este dispositivo).
window.HX_FIREBASE_CONFIG = null;
