# Reglas de flujo de usuario HX — SDD → ODD → TDD

Fuente: Plan de mejora Hype Xperience en 6 etapas (corte 27-nov-2026) + avances
del prototipo al 13-dic-2026. Principio rector del plan: una sola fuente de
verdad por dominio; ningún avance se da por hecho sin evidencia (commit,
pruebas, libro mayor o teléfono real). Puertas binarias por etapa.

## 1. SDD — Especificación (reglas)

### Identidad y modos (Etapas 4 y 5)
- R1. Una sola cuenta, varios modos: Invitado → Explorador → Aliado.
  Concierge/Admin fuera de la interfaz pública, solo por permiso explícito.
- R2. Invitado explora mapa y servicios sin cuenta; registro solo para
  reservar, pagar o colaborar. Sin sesión no hay nombre, iniciales ni maleta.
- R3. Maleta por tipo: Explorador gris (claro) / roja (oscuro); Aliado piel
  lisa en ambos temas; Admin piel de cocodrilo café predeterminada.
- R4. Registro e inicio se adaptan al modo elegido; la misma cuenta cambia
  de modo sin registrarse otra vez.
- R5. Aceptación legal interactiva: enlaces a Términos, Aviso de Privacidad
  y Contrato de Aliado; "Leí y acepto / No acepto" marca o desmarca la
  casilla; sin aceptación no hay cuenta. Versión y fecha quedan registradas.
- R6. Avisos comerciales con consentimiento separado y opcional (LFPC 76 BIS).
- R7. Recuperación de contraseña: enlace de un solo uso con caducidad,
  respuesta genérica sin revelar correos registrados, cierre de sesiones.

### Aliado y oferta (Etapas 2 y 4)
- R8. Una cuenta de aliado, muchas líneas; cada línea se verifica por
  separado con evidencia. Estados: DRAFT → PENDING_REVIEW → ACTIVE /
  SUSPENDED. Solo ACTIVE aparece en la oferta pública.
- R9. Aura entrevista y arma el expediente; nunca aprueba. One By Pro
  acepta, declina o pausa cada línea con su interruptor y auditoría.
- R10. El aliado gestiona su servicio: datos, horarios, capacidad, galería
  de fotos con portada y módulos de su dashboard según líneas ACTIVE.
- R11. Precios con IVA y costo total visible antes de pagar (LFPC);
  comisión 5% días 1-30 y 10% desde el día 31; propinas 100% del personal.
- R12. Staff solo por invitación, sin acceso a finanzas.

### Datos, Aura y seguridad (Etapas 2, 3 y 5)
- R13. Aura recomienda solo catálogo ACTIVE real con precios exactos;
  cero precios o servicios inventados; borrador sujeto a verificación.
- R14. Alergias = dato sensible de salud: consentimiento expreso, visible
  solo donde cocina decide, nunca mezclado entre aliados.
- R15. Ningún secreto en repo, chat o capturas; pruebas negativas de
  permisos obligatorias (aliado no lee a otro, staff no ve finanzas,
  explorador no entra a admin/concierge).
- R16. URL única de la app; admin en acceso separado.

### Diseño (Etapa 6)
- R17. Contraste WCAG AA 4.5:1 en texto normal; botones sin nombres cuando
  el ícono basta; cada pantalla nace del sistema, no de variantes sueltas.
- R18. Flujo validado en teléfono real con tareas completadas, no capturas.

## 2. ODD — Observabilidad (qué se mide y qué bloquea)

Eventos mínimos del flujo: `guest_explore`, `auth_start{mode}`,
`terms_accepted{version}`, `auth_success{mode}`, `interview_line_submitted`,
`admin_decision{decision}`, `offer_view`, `booking_start`, `payment_done`,
`aura_draft`, `aura_corrected`, `password_recovery_requested`.

Puertas binarias por etapa:
- Calidad: suite completa en verde; 0 fusiones en rojo.
- Datos: reconciliación diaria $0 MXN; 0 anuncios sin precio/disponibilidad.
- Data Science: 0 datos inventados por Aura en la muestra semanal.
- Full Stack: flujo completo en staging y teléfono; 0 cálculos duplicados.
- Ciberseguridad: 0 hallazgos críticos; 0 secretos fuera del gestor.
- Diseño: 0 textos normales bajo 4.5:1; tareas completadas en teléfono.

## 3. TDD — Pruebas que hacen cumplir las reglas

Cada regla crítica tiene prueba automatizada en `tests/hype-services.test.js`:
guardia de flujo por rol (R1-R4, R8, R12, R16), oferta solo ACTIVE (R8),
interruptor admin con auditoría (R9), galería con portada (R10), aceptación
legal registrada y consentimiento separado (R5-R6), catálogo de eventos
ODD completo. Sin verde, no hay merge.
