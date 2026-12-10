# PÉREZ ABOGADOS — Contenido pendiente de aprobación profesional

Revisión del 08/12/2026, actualizada el 10/12/2026. Nada de lo listado debe publicarse sin la aprobación del despacho.
La web está marcada `noindex` hasta entonces.

## 1. Datos del despacho por confirmar
- [ ] Denominación definitiva y legal: se usa «PÉREZ ABOGADOS · Estudio Jurídico», sin inventar razón social ni registro.
- [ ] RUC, teléfono y correo. El correo es necesario para las notificaciones del formulario. **El despacho no tiene oficina física:** la web no la menciona en ningún sitio, y la consulta presencial dice «En Guayaquil, en el lugar que se acuerde». Confirmar que esta fórmula es correcta.
- [ ] Apellido de «Sandy».
- [ ] Fotografías reales de los dos abogados.
- [ ] Formación, trayectoria y especialidad de cada abogado.
- [ ] Qué abogado lleva cada área. Ahora pone «asignación por confirmar».
- [ ] Horario de atención y días disponibles. El formulario ofrece de lunes a viernes, por la mañana o por la tarde.
- [ ] Si se ofrecen consultas virtuales (videollamada) y con qué herramienta.
- [ ] **Número de WhatsApp del despacho.** Se pone en `whatsapp` de `src/data/content.ts`. Con el número aparecen el botón de WhatsApp en la barra fija del móvil y el botón flotante en escritorio, con un mensaje ya escrito.
- [ ] **Fotos de los dos abogados**: una individual de cada uno (vertical 4:5, mínimo 1200×1500 px, fondo neutro) y una conjunta (horizontal 3:2). Ver `COMO_ACTUALIZAR.md`. Nunca fotos de banco de imágenes ni generadas con IA.

## 1b. Perfiles de los abogados (`src/data/team.ts`)
Cada abogado tiene página propia (`/abogados/darwin-perez-coello/`, `/abogados/sandy/`). Para cada uno faltan:
- [ ] Biografía profesional · frase profesional (headline) · áreas que dirige.
- [ ] Formación universitaria · másteres y posgrados · especializaciones y certificaciones.
- [ ] Trayectoria profesional · experiencia en instituciones · experiencia en litigios (sin datos de clientes).
- [ ] Publicaciones · docencia y ponencias · reconocimientos verificables · idiomas · matrícula (opcional).
Lo que esté vacío no se publica. En la versión de revisión cada hueco aparece marcado como [POR COMPLETAR].

## 1c. Publicaciones y casos (`src/content/`)
- [ ] Primeras publicaciones del Observatorio. Mientras no haya ninguna, la sección, el menú y la página no aparecen en la web publicada.
- [ ] Casos de la sección «Experiencia»: solo con autorización del cliente, anonimizados y respetando el secreto profesional y las normas de publicidad de la profesión. Mientras no haya ninguno, la sección no existe.

## 1d. Orientador «¿En qué podemos ayudarle?» (portada)
- [ ] Aprobar los 6 textos de orientación (`guide` en `src/data/content.ts`). Son orientación general, con aviso de que no son un diagnóstico.

## 2. Servicios propuestos (no confirmados)
Cada área tiene una lista de servicios propuesta según el brief. El despacho debe marcar cuáles ofrece realmente.
- [ ] **Penal:** 10 servicios, en `src/data/areas.ts`.
- [ ] **Constitucional:** 7 garantías, cada una con su finalidad, requisitos, cuándo procede y base normativa.
- [ ] **Administrativo:** 8 servicios.
- [ ] **Civil:** 9 servicios. Confirmar si los **asuntos sucesorios** forman parte de los servicios.
- [ ] **Corporativo:** 10 servicios.
- [ ] Ámbitos del **Business Desk**: Sociedades, Contratos, Cumplimiento, Sector público, Conflictos y Riesgo penal.

## 3. Textos que afirman algo sobre el despacho
- [ ] Portada: «Asesoramos y defendemos a personas y empresas en Derecho penal, constitucional, administrativo, civil y corporativo, con consultas presenciales en Guayaquil y virtuales.»
- [ ] El despacho: la presentación y la ficha (sede, a quién atiende, modalidades).
- [ ] Equipo: «Cada asunto lo dirige un abogado del despacho, que le atiende personalmente durante todo el proceso.»
- [ ] Métodos THE CASE (5 fases) y THE DEFENSE (6 etapas). Confirmar que describen su forma real de trabajar.
- [ ] «Cómo interviene el despacho» en cada área (4 pasos por área).
- [ ] Consulta: el proceso de 3 pasos («Cuéntenos · Le llamamos · Conversamos») y el aviso de que la solicitud no supone cita ni relación profesional.
- [ ] Franja del pie: «Consulta presencial en Guayaquil · Consulta virtual por videollamada · Personas y empresas · Trato confidencial».
- [ ] Equipo (portada): «Cada asunto lo dirige personalmente un abogado del despacho, de la primera conversación a la última actuación.»
- [ ] Página de confirmación: los pasos «Qué pasa ahora» y la lista «Para la consulta, tenga a mano» (identificación, documentos, fechas, resumen).

## 4. Contenido jurídico que debe revisar un abogado
Todas las referencias a normas, preguntas frecuentes y etapas procesales están en `src/data/areas.ts`.

**Plazos.** No se publica ningún plazo concreto, salvo estos dos:
- La audiencia de **flagrancia dentro de las 24 horas** (Constitución, art. 77; COIP, art. 529).
- La **audiencia de hábeas corpus dentro de las 24 horas** desde que se presenta (Constitución, art. 89).

Los demás plazos se describen como «breves» o «según el caso».
- [ ] Confirmar si se quiere publicar el término de la acción extraordinaria de protección (LOGJCC, art. 60: 20 días desde la notificación, según nuestra lectura; verificar).

**Artículos citados.** Verificar la numeración y que sigan vigentes:
- Constitución, arts. 11.9, 76, 77 y 86 a 94.
- LOGJCC: 26-38, 39-42, 43-46, 47-48, 49-51, 52-57 y 58-64.

**Reformas recientes que hay que tener en cuenta:**
- La **Ley Orgánica de Integridad Pública** (2025) reformó, entre otros, plazos del COIP: investigación previa e instrucción fiscal.
- La Corte Constitucional la declaró **inconstitucional por la forma** (sentencia 52-25-IN/25, 26/09/2025; Registro Oficial del 03/10/2025). Los efectos son mixtos: los procesos iniciados durante su vigencia siguen con esa norma.
- Por eso la web **no publica plazos de etapas penales**. Confirmar el texto vigente de los arts. 580, 585, 590, 592 y 529 del COIP.

**Afirmaciones generales que conviene confirmar:**
- Garantías jurisdiccionales sin patrocinio de abogado (Constitución, art. 86.2.c).
- El acta de mediación con acuerdo tiene efecto de sentencia ejecutoriada (Ley de Arbitraje y Mediación).
- El silencio administrativo positivo y sus excepciones (COA).
- No es obligatorio agotar la vía administrativa (Constitución, art. 173; COA).
- Procedimientos ordinario, sumario, ejecutivo y monitorio, y las audiencias de cada uno (COGEP).
- Las formas societarias habituales (Cía. Ltda., S.A. y SAS), la constitución electrónica y las obligaciones anuales ante la Superintendencia de Compañías, Valores y Seguros.
- Las obligaciones de la LOPDP para empresas.

**Otras comprobaciones:**
- [ ] **Publicidad de servicios jurídicos:** comprobar que la web cumple el COFJ (art. 335) y el código de ética aplicable. La web no promete resultados ni publica casos.
- [ ] **Aviso de privacidad** (`/privacidad/`): es un borrador según la LOPDP. Completar lo que está entre corchetes: responsable, plazo de conservación, contacto para ejercer derechos y transferencia internacional a Netlify.
- [ ] **Aviso legal o condiciones de uso:** hoy solo existe la frase del pie («la información de este sitio es general y no constituye asesoramiento jurídico…»). Con los datos reales se puede añadir una página corta con: titular de la web, RUC, matrícula profesional de cada abogado, uso permitido de los contenidos y límites de responsabilidad. El despacho decide si la quiere y redacta o aprueba el texto.
- [ ] **Derechos de las fotos:** las fotos definitivas deben ser propias del despacho. Cada abogado debe dar su autorización por escrito para publicar su imagen, porque es un dato personal según la LOPDP. Las fotos de banco de imágenes de la demo nunca salen en la web publicada.

## 4b. Marco normativo enlazado
Cada área enlaza sus normas a la ficha oficial del catálogo de normativa del Gobierno (gob.ec/regulaciones), comprobadas una a una el 10/12/2026 (`src/data/normas.ts`). Sin enlace comprobado, y por eso se citan sin enlace: la LOSNCP y la normativa de la Superintendencia de Compañías.
- [ ] Un abogado debe confirmar que los artículos citados (p. ej. Constitución arts. 76, 77, 86-94; LOGJCC arts. 52-64) siguen vigentes tras las últimas reformas publicadas en el Registro Oficial.

## 5. Técnico pendiente
- [ ] Conectar el correo de notificaciones del formulario en Netlify (Forms → Notifications). El formulario ya está preparado: `name="consulta"`, campo anti-spam y página `/consulta/recibida/`.
- [ ] Publicar en Netlify y probar un envío real.
- [ ] **Dirección de la web:** al publicar en Netlify, renombrar el sitio a `perez-abogados` (Site settings → Change site name) para que coincida con `https://perez-abogados.netlify.app`. Si se usa otra dirección o el dominio propio, cambiarla en `astro.config.mjs` (`site`) y volver a compilar. Esa dirección se usa para la imagen al compartir por WhatsApp, el enlace canónico y el sitemap.
- [ ] **Datos estructurados para Google** (LegalService, servicios por área, FAQ): no llevan dirección, teléfono ni horario porque no están confirmados. Añadirlos en `src/pages/index.astro` cuando el despacho los dé.
- [ ] **Imagen al compartir** (`public/og.jpg`) y **icono de móvil** (`public/apple-touch-icon.png`): usan el logo y el lema actuales. Si cambia el lema, hay que regenerarlos.
- [ ] Quitar `noindex` cuando el despacho apruebe el contenido (y comprobar que robots.txt no bloquea nada).
- [ ] **Al lanzar:** dar de alta el dominio en Google Search Console y enviar el sitemap; crear el Perfil de Empresa en Google como **empresa de área de servicio (sin dirección)**; decidir si se quiere analítica **sin cookies** (Netlify Analytics, Plausible o Cloudflare), y si es así actualizar la política de privacidad.
- [ ] **Seguridad de las cuentas:** activar el doble factor en GitHub (obligatorio desde el 18-1-2027), Netlify y el registrador del dominio.
- [ ] **Dos versiones:** `npm run build` genera la web publicable (sin marcas de pendiente); `npm run build:revision` genera la de revisión para el despacho, con todas las marcas [POR COMPLETAR] y las plantillas de publicación y de caso. Zips en `entrega/`.
- [ ] Publicar los primeros artículos del Observatorio (gestor de contenidos).
- [ ] Prueba en un móvil real y en Safari, y medición con Lighthouse.
- [ ] **Automatización de la consulta (propuesta para ofrecer).** Hoy Netlify solo avisa al despacho. Con el correo de empresa se puede añadir:
  - correo automático de confirmación al cliente;
  - reserva de cita en el calendario del despacho con enlace de videollamada.

  Requiere confirmar el plan de correo (Google Workspace) y un servicio de envío.

## Fuentes consultadas en esta revisión
- Corte Constitucional del Ecuador, sobre la Ley de Integridad Pública y la Ley de Solidaridad Nacional: https://www.corteconstitucional.gob.ec/la-corte-constitucional-se-pronuncia-sobre-la-ley-de-integridad-publica-la-ley-de-solidaridad-nacional-y-propuestas-de-consulta-popular-y-de-reforma-constitucional/
- Lexis, sobre la publicación en el Registro Oficial de la inconstitucionalidad de la LOIP: https://www.lexis.com.ec/noticias/registro-oficial-del-dia-corte-constitucional-declara-inconstitucional-por-la-forma-la-ley-organica-de-integridad-publica
- Texto de la LOIP (CPCCS, PDF): https://www.cpccs.gob.ec/wp-content/uploads/2025/07/LEY-ORGANICA-DE-INTEGRIDAD-PUBLICA-LOIP.pdf. No se pudo extraer el texto automáticamente.
- Sentencias de la Corte Constitucional de 2025 que aplican los arts. 40, 42 y 58 de la LOGJCC (portal esacc.corteconstitucional.gob.ec).

No se encontró en línea un texto oficial consolidado de 2026 del COIP, la LOGJCC, el COA o el COGEP. La verificación final debe hacerse con el Registro Oficial o con una base jurídica (Lexis, Ediciones Legales).

## 1e. Cifras de trayectoria (portada)

La portada tiene una sección «Trayectoria», después de «El despacho»: cifras, casos destacados y formación del equipo. Solo aparece con datos reales. Hace falta que el despacho confirme cifras **comprobables**, por ejemplo los años de ejercicio y el número aproximado de asuntos dirigidos. Van en `src/data/trust.ts`. Los casos destacados son los 3 últimos casos autorizados, y la formación sale de los posgrados de cada perfil.
