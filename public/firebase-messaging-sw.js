// Service worker FCM de HX.PROTOTYPE.
// Solo muestra notificaciones cuando Firebase Messaging está configurado
// con VAPID y un servidor/Cloud Function envía el mensaje. Este archivo no
// contiene claves secretas: reutiliza la configuración web pública.
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
importScripts('/firebase-config.js');

if (self.HX_FIREBASE_CONFIG && self.firebase) {
  if (!firebase.apps.length) firebase.initializeApp(self.HX_FIREBASE_CONFIG);
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const notification = (payload && payload.notification) || {};
    const data = (payload && payload.data) || {};
    const title = notification.title || data.title || 'HYPE XPERIENCE';
    const body = notification.body || data.body || 'Tienes una actualización en Hype.';
    self.registration.showNotification(title, {
      body,
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      data: { url: data.url || '/?native=1' }
    });
  });
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/?native=1';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          if ('navigate' in client) client.navigate(url);
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
