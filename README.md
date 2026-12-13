# HX.PRO \u2014 Hype Xperience Liquid Glass

Prototipo UX/UI de Hype Xperience (mapa Dark Matter / Liquid Glass, Aura, Servicios y Destinos Hype en cuadrícula 2x3, checkout, taxi y registro progresivo Aliado/Staff en 3 pasos) preparado para probarse sin tocar produccion:

- No incluye la configuracion de Firebase de `onebypro-b0d7d`.
- No escribe en Realtime Database ni envia eventos a Analytics.
- Las reservas de prueba se guardan solo en el navegador (`localStorage`).
- `firebase.json` usa el target de Hosting `lab`; un despliegue sin target configurado falla en vez de sobrescribir el sitio principal.
- Los restaurantes, precios, horarios y promociones son datos de demostracion no verificados. No procesa pagos ni reservas reales.

## Desplegar desde Cloud Shell con otra cuenta de Google

Requisito: esa cuenta debe tener acceso al proyecto Firebase destino. Una cuenta distinta no puede desplegar en `onebypro-b0d7d` si no fue agregada como miembro del proyecto.

Ruta recomendada: crear un proyecto Firebase nuevo de laboratorio con la otra cuenta y desplegar ahi.

```bash
git clone https://github.com/es3373261-spec/HX.PROTOTYPE.git
cd HX.PROTOTYPE
firebase login --no-localhost
firebase projects:list
firebase use --add
firebase target:apply hosting lab <ID_DEL_SITIO_DE_HOSTING>
firebase deploy --only hosting:lab
```

En `firebase use --add`, selecciona el proyecto nuevo de laboratorio y usa el alias `default`. El ID del sitio de Hosting normalmente coincide con el ID del proyecto en un proyecto nuevo; verificalo en Firebase Console > Hosting.

## Condicion de paro

Antes de desplegar ejecuta `firebase use` y confirma el proyecto activo. Si aparece `onebypro-b0d7d`, no despliegues salvo que el target `lab` apunte a un segundo sitio de Hosting creado expresamente para este laboratorio, nunca al sitio principal.

## Mapa (Mapbox GL JS)

El mapa usa Mapbox GL JS (estilos `dark-v11` de noche y `light-v11` de dia) cuando hay un token publico configurado en `public/mapbox-config.js`. Sin token usa MapLibre GL JS con los estilos vectoriales CARTO Dark Matter / Positron (gratis, sin token), con la misma interfaz, marcadores y ruta OSRM.

Para activar Mapbox: crea una cuenta gratuita en mapbox.com (50,000 cargas web gratis al mes), crea un token **publico** (`pk.`) restringido por URL al dominio del laboratorio (por ejemplo `https://hypxapk.web.app`) y pegalo en `window.HX_MAPBOX_TOKEN` en `public/mapbox-config.js`. Nunca pongas un token secreto (`sk.`) en este repositorio: es publico y quedaria expuesto.

## Vista previa local

```bash
npm run preview
```

## Pruebas

```bash
npm test
```

La lógica de categorías, búsqueda Aura, invitaciones, estados DRAFT / PENDING_REVIEW / ACTIVE y validación de Aliado/Staff vive en `public/hype-services.js` y se prueba en `tests/hype-services.test.js`.
