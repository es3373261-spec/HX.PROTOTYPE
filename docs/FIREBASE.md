# HX.PROTOTYPE — Persistencia en la nube (Firebase Auth + Firestore)

Objetivo: que los cambios se conserven y el link
<https://hx-prototype.web.app> funcione igual desde cualquier parte del
mundo y cualquier dispositivo. Proyecto Firebase: **onebypro-b0d7d**,
sitio Hosting **hx-prototype** (target `lab`).

La app funciona en dos modos sin romperse:

- **Sin config** (`public/firebase-config.js` en `null`): modo local actual,
  datos solo en ese dispositivo, con aviso discreto en Cuenta.
- **Con config**: Firebase Auth (Google + correo/contraseña) y Firestore
  como fuente de verdad. El invitado explora sin cuenta y ve el catálogo
  ACTIVE real; la cuenta se pide al reservar/pagar.

## Pasos de Pedro (una sola vez, ~15 min, sin facturación)

### 1. Habilitar acceso (Authentication)
1. [Firebase Console](https://console.firebase.google.com/) → proyecto
   **onebypro-b0d7d** → **Authentication** → *Comenzar*.
2. Pestaña *Sign-in method* → habilitar **Google** (elige correo de soporte)
   y **Correo electrónico/contraseña**.
3. En *Settings → Authorized domains* confirma que esté
   `hx-prototype.web.app` (suele venir por defecto).

### 2. Crear la base de datos (Firestore)
1. **Firestore Database** → *Crear base de datos* → **modo producción**
   (reglas cerradas por defecto; las nuestras se despliegan en el paso 5).
2. Región: la más cercana disponible (p. ej. `us-central` o
   `northamerica-northeast1`); no se puede cambiar después.

### 3. Registrar la app web y pegar la config
1. **Configuración del proyecto** (engrane) → *Tus apps* → icono **Web `</>`**
   → nombre `HX.PROTOTYPE` → registrar (sin Hosting, ya existe el sitio).
2. Copia el objeto `firebaseConfig` que muestra la consola.
3. Pégalo en `public/firebase-config.js` sustituyendo el `null`:

   ```js
   window.HX_FIREBASE_CONFIG = {
     apiKey: "...", authDomain: "onebypro-b0d7d.firebaseapp.com",
     projectId: "onebypro-b0d7d", storageBucket: "onebypro-b0d7d.appspot.com",
     messagingSenderId: "...", appId: "..."
   };
   ```

   Esta config es pública (identifica el proyecto, no es un secreto); la
   seguridad la dan Authentication y `firestore.rules`.

### 4. Crear tu cuenta de explorador y hacerla admin
1. Despliega primero (paso 5) y abre
   <https://hx-prototype.web.app/?native=1&admin=1>.
2. El botón de regreso al mapa te lleva a **Crear Cuenta de Explorador** con
   tu nombre (Pedro Maximiliano Salgado Tenorio) y tu correo
   (es3373261@gmail.com) precargados; escribe tu contraseña y créala
   (o entra con Google usando ese mismo correo).
3. En Firebase Console → **Authentication → Users**, copia el **UID** de esa
   cuenta.
4. **Firestore Database** → *Iniciar colección* → ID `admins` → documento con
   ID = tu UID y un campo, p. ej. `rol: "one-by-pro"`. Nadie puede crearse
   admin desde la app; solo desde la consola.
5. Vuelve a abrir el link admin: ya entras al interruptor One By Pro, y el
   botón de regreso te devuelve al mapa liberado como tu explorador.

### 5. Desplegar reglas + sitio (Cloud Shell)
```bash
cd ~/HX.PROTOTYPE
git pull
firebase deploy --only firestore:rules,hosting:lab --project onebypro-b0d7d
```

### 6. Primera migración de datos locales
En el teléfono donde hoy vive la cuenta (p. ej. Rebeca Concierge con sus
fotos), abre la app ya desplegada e inicia sesión con el correo de esa
cuenta (creándola si hace falta). Sus datos locales se suben solos a la
nube sin duplicarse en siguientes inicios. Lo que estaba ACTIVE en local
entra **en revisión** (nadie se autoactiva en la nube): One By Pro lo
reactiva una vez desde el panel admin y ya queda visible en cualquier
dispositivo.

## Modelo de datos

| Ruta | Contenido | Quién lee |
|---|---|---|
| `users/{uid}` | perfil, alergias, entrevista, staff, aceptación legal | dueño y admin |
| `allies/{uid}` | nombre, WhatsApp, `tieneLineaActiva`, `staffEmails` | público si tiene línea activa; dueño/admin |
| `allies/{uid}/lines/{cat}` | línea de verificación | público solo `ACTIVE`; dueño/admin |
| `allies/{uid}/services/{id}` | servicio, precio a reportar, comisión | público solo `ACTIVE`; dueño/admin |
| `allies/{uid}/media/{id}` | una foto por documento (dataURL comprimida) | público si tiene línea activa; dueño/admin |
| `passes/{folio}` | pase QR, método de pago, estado | explorador, colaborador dueño, su staff, admin |
| `reservations/{id}` | registro del checkout mesa+taxi | explorador dueño y admin |
| `admins/{uid}` | habilita panel One By Pro | solo el propio uid; escritura solo consola |
| `audit/{id}` | auditoría admin | solo admin |

Reglas (`firestore.rules`, cerrado por defecto): el dueño no se activa
solo (un servicio entra `ACTIVE` solo si su línea ya está `ACTIVE`), no se
fija su comisión (solo admin), las alergias no salen de `users/{uid}`, y un
pase usado no reingresa (solo cambia `status`/`usedAt`, dueño/staff/admin).

## Fotos: dataURL en Firestore (por ahora)
Cada foto comprimida vive como dataURL en su propio documento de
`allies/{uid}/media` (límite de reglas: < 900 KB; Firestore admite 1 MiB
por documento). Alcanza para el piloto sin facturación. Los **videos** de
servicio hoy son temporales del dispositivo (`blob:`) y no suben.
Siguiente paso cuando haya Blaze: Firebase Storage + `storage.rules` y
guardar solo la URL en Firestore.

## Sin conexión
Firestore guarda en caché local (persistencia offline): los cambios hechos
sin señal se suben solos al volver la conexión. La app muestra el estado
discreto en Cuenta: *Guardado en la nube / Guardando… / Sin conexión*.

## Límites conocidos
- Pago con tarjeta sigue simulado; pasarela real es fase posterior.
- Invitación de staff: se registra por correo; el staff entra con su cuenta
  usando ese correo y puede escanear pases del colaborador.
- Si dos dispositivos editan lo mismo a la vez, gana la última escritura
  (sin resolución de conflictos fina en esta fase).
