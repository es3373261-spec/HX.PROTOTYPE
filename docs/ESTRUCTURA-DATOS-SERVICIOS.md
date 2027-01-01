# Estructura de carga de datos por servicio

Aprobada por Pedro el 2027-01-01. Una sola fuente de verdad en
`public/hype-services.js` (`DATA_STRUCTURE` + `serviceDataChecklist`):
checklist del expediente admin, progreso del colaborador, puerta de
publicación y requerimiento de datos salen de ahí.

## Base indispensable (todas las categorías)
Nombre comercial, categoría y tipo, ubicación con pin + zona, horario
real o «por confirmar» declarado, precio a reportar en MXN, contacto,
foto principal real y responsable de la línea.

## Indispensable por categoría
- Mesas y Clubes: carta con precios, capacidad/mesas, acepta reservas sí/no.
- Mar y Tours: embarcación, capacidad por salida, dos puntos de abordaje
  con pin, actividades con precio.
- Playa y Day Pass: tipos de camastro y precio, cantidad, acceso.
- Eventos: fecha/hora, venue con pin, aforo y precio por zona.
- Estancias y Villa: unidades y capacidad, precio por noche, check-in/out.
- HYPE TAXI: conductor, unidad marca/modelo/placas, zona, tarifa base.

Recomendado y opcional no bloquean. Puerta de publicación: 100% de
indispensables para aceptar directo; menos, solo con motivo registrado.
Cada línea se verifica por separado. Solo ACTIVO es visible al
explorador (mapa, Servicios y Aura).

## Requerimiento de datos
«Pedir corrección» genera la lista exacta de faltantes. Canal oficial:
dentro de la app (banner en Panel, campana, tareas ✓/! al campo exacto,
progreso). WhatsApp queda preparado con lista y enlace para que One By
Pro lo envíe con un toque; no hay envío automático sin WhatsApp
Business API. Todo queda en historial/auditoría.

## Aura Administrador
Botones + texto libre sobre la barra del panel. Responde de forma
determinista desde datos reales del panel (pendientes, fichas
incompletas, corte, reservas esperando, conductores en línea). Nunca
decide ni inventa; si el dato no está, lo dice.
