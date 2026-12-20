# AGENTS.md — Contrato de trabajo para agentes de IA

Este archivo se aplica a todo el repositorio. Leer primero `README.md` y respetar sus objetivos, roadmap y Design System v1.

## Misión
Construir una **demo comercial de alta calidad**, no una plantilla autogenerada. Priorizar claridad, precisión editorial, confianza, accesibilidad, rendimiento y mantenimiento. Es una propuesta **no oficial**, sin asociación comercial confirmada.

## Antes de cualquier tarea
1. Inspeccionar archivos, scripts, dependencias y cambios locales existentes.
2. Resumir el objetivo y las restricciones; identificar la fase del roadmap.
3. Proponer un plan breve para cambios no triviales. No rehacer decisiones aprobadas sin explicar por qué.
4. No afirmar que hay diseño Figma, assets licenciados, API, precios ni funcionalidades cuando no existen.

## Normas de diseño
- Seguir tokens del README; nunca dispersar hexadecimales en componentes.
- Dos temas completos, más modo Sistema. Contraste y fotografía deben funcionar en ambos.
- No añadir glow, glassmorphism, gradients decorativos, sombras SaaS, iconos encerrados en cuadrados, carruseles automáticos ni grillas de tarjetas repetidas por inercia.
- Usar composición editorial con intencionalidad, no complejidad ornamental.
- Mantener consistencia de contenido entre desktop/mobile y claro/oscuro.
- Antes de implementar una pantalla, describir composición, medidas, densidad, tipografía, estados y comportamiento responsive.
- Si existe una referencia visual aprobada, comparar renders reales a 375 y 1440 px; corregir divergencias importantes.

## Normas de ingeniería
- TypeScript estricto, sin `any` evitable; componentes pequeños, claros y nombrados por responsabilidad.
- Separar presentación, datos y lógica de negocio. Evitar sobrearquitectura y dependencias innecesarias.
- Preferir Server Components cuando corresponda; `use client` solo para interacción real.
- HTML semántico; accesibilidad de teclado, foco, labels, mensajes de error y reduced motion.
- Nunca desactivar lint/types/tests para hacer pasar una entrega.
- No almacenar secretos ni exponer tokens sensibles en cliente.
- Sanitizar/validar datos externos; seguir buenas prácticas de dependencias y enlaces.
- No instalar paquetes ni cambiar configuración global si no aporta valor claro.
- Respetar compatibilidad de las versiones realmente instaladas; no inventar APIs.

## Modelo comercial y datos
- El sitio es una demo; no procesar pagos, crear órdenes reales, contactar clientes ni ejecutar cobros.
- El carrito agrupa **solicitudes de cotización**, no promete stock.
- Cotización USDT siempre muestra fuente/fecha si es real; en caso contrario se marca explícitamente «Valor de ejemplo».
- No publicar precios, rebajas, descuentos, plazos o garantías ficticios como reales.
- No copiar testimonios, teléfonos, imágenes de WhatsApp o datos personales de terceros sin permiso explícito.
- No usar el logo oficial ni fotografías de marca sin comprobar derechos/autorización para el uso propuesto; para la demo pública usar recursos permitidos y aviso de no afiliación.
- No añadir claims como «más barato», «100 % seguro» o «original garantizado» sin confirmación.

## QA obligatorio por cambio
- Ejecutar scripts disponibles de lint, typecheck, tests y build pertinentes; si faltan, reportar y proponer incorporarlos.
- Probar estados normal, hover, focus, disabled, loading, empty y error según corresponda.
- Revisar 320, 375, 768, 1024, 1440 y 1920 px al tocar layout.
- Probar tema claro/oscuro/sistema y persistencia; evitar hydration mismatch y flash de tema.
- Navegar con teclado y comprobar ausencia de scroll horizontal inesperado.
- Optimizar imágenes y prevenir saltos de layout.
- No declarar «listo» sin indicar qué fue comprobado realmente.

## Flujo Git
- Trabajar con cambios pequeños y descriptivos.
- No sobrescribir trabajo de otras personas ni hacer force push sobre ramas compartidas.
- Para cambios sustanciales, preferir rama + pull request y un resumen de criterios de aceptación.
- No reescribir documentación aprobada solo para acomodar una implementación.
- Documentar decisiones y deuda técnica, sin comentarios redundantes.

## Formato de entrega del agente
1. **Resumen:** qué se implementó y por qué.
2. **Archivos:** rutas creadas/modificadas.
3. **Validación:** comandos y comprobaciones ejecutados, con resultados.
4. **Visual QA:** breakpoints y temas realmente inspeccionados.
5. **Pendientes:** riesgos, datos demo, assets sin licencia, decisiones abiertas.
6. **Siguiente paso:** una acción concreta alineada al roadmap.


## Uso de Impeccable y revisión visual
- Leer [DESIGN.md](./DESIGN.md) antes de crear o modificar una interfaz.
- Impeccable es una ayuda opcional para auditar, criticar, simplificar, adaptar y pulir pantallas; el README y DESIGN.md tienen prioridad cuando existan conflictos.
- Verificar si está instalado y qué comandos ofrece la versión actual. No inventar comandos, resultados ni auditorías ejecutadas.
- En cada cambio visual sustancial: (1) definir intención editorial y layout, (2) implementar, (3) inspeccionar capturas reales en móvil y desktop en ambos temas, (4) criticar composición, contraste, tipografía y patrones genéricos, (5) corregir y volver a comprobar.
- Evitar la tentación de «mejorar» añadiendo gradientes, brillos, tarjetas o animaciones sin necesidad. El refinamiento suele consistir en quitar ruido y mejorar jerarquía.
- En la entrega, distinguir entre revisión manual, revisión con Impeccable y pruebas automatizadas. No confundir una sugerencia de skill con validación funcional.

## Herramientas de diseño y verificación en Codex
Las habilidades se instalan en el perfil de usuario de Codex, fuera del repositorio. Comprobar disponibilidad y leer el SKILL.md correspondiente antes de usar cada una. Las copias de OpenCode son independientes. Registrar versiones o revisiones verificadas y limitaciones. Pedir autorización para nuevas instalaciones.

1. **Antes de diseñar**, consultar [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) para navegación, búsqueda, accesibilidad y flujos de cotización. Usar Taste Skill (`design-taste-frontend`) para comparar composición, tipografía, fotografía y densidad, y `taste-copywriting` para revisar claridad y voseo. Preservar tokens, contenido verificado y documentos de marca.
2. **Antes de programar**, distinguir propuestas generadas de capturas reales. Para navbar y hero, comparar tres direcciones, mostrar la elegida en claro y oscuro a 1440 y 390 px de referencia y esperar aprobación explícita. Revisar el acceso al buscador, lista, WhatsApp y catálogo, además de la legibilidad y el contraste.
3. **Movimiento**, seleccionar las habilidades de Emil Kowalski pertinentes, por ejemplo `animate`, `review-animations` o `animation-performance`. Usar `scroll-craft` solo cuando el desplazamiento aporte información. Mantener scroll nativo cuando sea posible, permitir interrupciones y ofrecer una alternativa sin movimiento. Ninguna acción comercial debe depender de completar una animación.
4. **Después de implementar**, usar Playwright para abrir la demo local y obtener capturas explícitas en los anchos del QA, incluyendo 390 px para el hero. La configuración actual de pruebas solo captura automáticamente en fallos. Revisar teclado, foco, menús, búsqueda y mensajes prearmados sin enviarlos. No actualizar referencias visuales sin inspeccionar diferencias.
5. **Crítica y corrección**, contrastar las capturas con el diseño aprobado. Usar Impeccable para jerarquía (`critique`), accesibilidad (`audit`), casos límite (`harden`) y acabado (`polish`) según corresponda. Corregir dentro del alcance aprobado, repetir capturas y documentar qué se comprobó. No confundir una revisión de mockups con pruebas de la web.
- Orden de prioridad ante conflictos: petición explícita del usuario → `DESIGN.md` y `README.md` → `AGENTS.md` → sugerencias de skills. Explicar cualquier cambio de diseño que requiera aprobación.

## Flujo de conversión obligatorio
- Leer [USER_FLOWS.md](./USER_FLOWS.md) antes de implementar navegación, fichas de producto, CTA o lista de consulta.
- WhatsApp es el objetivo comercial: permitir consulta directa desde producto, consulta de varios artículos desde una lista y consulta general desde navegación/contacto.
- Usar número configurable `5491131568131` (facilitado por el solicitante, **pendiente de verificación con Rial**), codificar mensajes con `encodeURIComponent` y no enviar automáticamente.
- No crear checkout, pasarela de pago ni confirmaciones de compra. No inferir mensaje enviado a partir de un clic.

## English design brief — mandatory reading
Before creating the navbar or hero, read [HERO_DESIGN_BRIEF.md](./HERO_DESIGN_BRIEF.md) alongside DESIGN.md and USER_FLOWS.md. First propose three distinct visual concepts, then prepare desktop/mobile dark/light designs for approval. Do not implement an unapproved hero concept or replace existing tokens with skill-generated defaults.

## Estado de la demo
La base Next.js, TypeScript y Tailwind ya existe. Conservarla al iterar sobre Header + Hero v2. Confirmar la dirección visual con el usuario antes de implementar cambios.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
