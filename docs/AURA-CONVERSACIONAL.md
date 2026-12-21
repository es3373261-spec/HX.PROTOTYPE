# Aura conversacional (Gemini vía Firebase AI Logic) — fase 1

Aura puede conversar de verdad: en la entrevista de colaborador extrae datos
de mensajes libres ("tengo una lancha para 15 personas, salimos del Malecón
a las 11") y en el buscador del explorador responde sobre el catálogo ACTIVE
real. Nace **apagada**: con `enabled: false` la app funciona idéntica al
guion actual, sin cargar SDK ni hacer red.

## Cómo está construida

- `public/aura-config.js` — interruptor, modelo Flash, site key de App Check.
  **Ningún secreto vive en el repo.** La clave de Gemini la custodia Firebase
  AI Logic; el cliente solo se identifica con App Check.
- `public/aura-ai.js` — prompt de sistema con las reglas de Hype (nunca
  inventar precios/horarios/ubicaciones, nunca aprobar líneas — eso es de
  One By Pro —, solo catálogo ACTIVE, vacío honesto), respuesta JSON
  estructurada `{reply, extractedFields, missingFields, confidence, action}`
  validada en cliente, fusión de campos sin pisar datos ya capturados.
- El SDK de Firebase AI Logic se carga **diferido**, solo cuando Aura
  conversacional está habilitada y se usa por primera vez.
- Ante error, cuota agotada, timeout o JSON inválido, Aura cae al guion
  actual sin romper la entrevista ni el buscador. Las tarjetas de resultados
  del explorador siguen siendo las del catálogo determinista.
- Fotos y documentos no se piden por chat: se adjuntan en las tarjetas de
  la entrevista, igual que hoy.

## Activación (pasos de Pedro en consola)

1. **Firebase Console** → proyecto `onebypro-b0d7d` → **AI Logic** →
   habilitar con **Gemini Developer API** (disponible en plan Spark sin
   costo; Vertex/Agent Platform exige Blaze y no es la ruta de esta fase).
2. **App Check** → registrar la app web con proveedor **reCAPTCHA v3** para
   los dominios `hx-prototype.web.app` y `onebypro-b0d7d.web.app`. App Check
   es obligatorio en Firebase AI Logic: protege la cuota contra abuso desde
   fuera de la app.
3. Copiar la **site key pública** de reCAPTCHA en
   `public/aura-config.js` → `appCheckSiteKey` (es pública, no es secreto).
4. Poner `enabled: true` en el mismo archivo, subir y desplegar a ambos
   sitios como siempre.
5. Probar en teléfono: entrevista de colaborador con un mensaje libre y
   buscador del explorador. Si algo falla, la app debe seguir con el guion;
   para apagar, `enabled: false` y redesplegar.

## Créditos Google AI Pro

El plan AI Pro incluye USD 10/mes en créditos de Google Cloud para la API de
Gemini. Se reclaman en **Google AI Studio** con la cuenta del plan
("Claim monthly credits"), vinculando una cuenta de facturación con saldo
prepago mayor a cero (recarga mínima USD 5 como respaldo). Cada crédito dura
12 meses y se acumula. No son los créditos de Flow/Veo (otra bolsa), y el
crédito de bienvenida de USD 300 de Google Cloud **no** paga Gemini
Developer API. Antes de gastar crédito, la API tiene nivel gratuito con
cuota diaria en modelos Flash.

## Límites honestos de esta fase

- Sin App Check registrado y `enabled: true`, Aura conversacional no
  arranca: respaldo al guion por diseño.
- El modelo puede equivocarse al extraer; por eso nada se aplica sin
  validación en cliente, no se pisan datos capturados y One By Pro sigue
  aprobando cada línea. La confirmación final sigue en las tarjetas.
- La cuota gratuita y los créditos tienen límites; al agotarse, respaldo al
  guion hasta el siguiente periodo o recarga.
- WhatsApp, pases Apple/Google Wallet y animaciones de transición son fases
  posteriores; no están en este cambio.
