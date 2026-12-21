// Configuración web de Firebase del proyecto onebypro-b0d7d.
// Es PÚBLICA (identifica el proyecto, no es un secreto): la seguridad la
// dan Authentication y firestore.rules, no ocultar esta config.
(typeof window !== 'undefined' ? window : self).HX_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAuGpxJslbXxHhe5-0llFUJ36reDWj4EAo",
  authDomain: "onebypro-b0d7d.firebaseapp.com",
  projectId: "onebypro-b0d7d",
  storageBucket: "onebypro-b0d7d.firebasestorage.app",
  messagingSenderId: "786382555950",
  appId: "1:786382555950:web:91d78b944b8490276408bf"
};

// Clave pública VAPID Web Push: se completa desde Firebase Console.
// Vacía a propósito: sin ella FCM queda preparado pero no registra tokens.
(typeof window !== 'undefined' ? window : self).HX_FCM_VAPID_KEY = '';
