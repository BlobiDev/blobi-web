# Plan de implementación SEO para Blobi

**Estado: trabajo futuro propuesto.** Este plan parte de una auditoría del 1 de diciembre de 2026, anterior a la actualización del sitio. La home vigente explica el acceso anticipado privado por invitación, muestra una demo local y no ofrece lista de espera ni descarga pública. `public/robots.txt` y `public/sitemap.xml` ya cubren las dos homes; las páginas editoriales y tarjetas sociales siguen pendientes. Las tareas de edge y producción requieren aprobación independiente; el repositorio solo puede comprobar la imagen de origen. La [auditoría](./SEO-AUDIT.md) conserva la evidencia de aquella captura.

## Secuencia de entrega

| Unidad | Prioridad | Resultado | Dependencia |
|---|---|---|---|
| 1 | P0 | Las variantes llegan al destino público y la configuración del edge deja de inyectar analítica. | Acceso a la imagen y aprobación del propietario para el proxy o edge. |
| 2 | P1 | Las páginas publicables tienen metadatos propios, alternates recíprocos, previews sociales y sitemap. | Unidad 1 para verificar producción. |
| 3 | P1 | La demo mejora su semántica y se valida el rendimiento EN/ES. | Misma URL y perfil de prueba antes y después. |
| 4 | P1/P2 | Landing MSN, guía XMPP/federación y página de privacidad con enlaces en ambos sentidos. | Unidad 2, copy bilingüe revisado y afirmaciones respaldadas. |
| 5 | P2 | Visibilidad de las URLs y de cada clúster comprobable en buscadores. | Acceso de propietario a Search Console y despliegue verificado. |

Cada unidad cabe como cambio revisable con sus pruebas. Si hace falta revertir una publicación, volver al digest previamente validado y revertir solo las reglas del edge que correspondan a la unidad. El workflow existente publica por digest y el despliegue vive fuera de este repositorio. [README](../README.md)

## 1. Corregir redirecciones y retirar el beacon de analítica

**Archivos y operación**

- `Dockerfile` y, si la imagen reproduce el error, una configuración nginx versionada como `deploy/nginx/default.conf`. Probar primero la imagen con el mismo Host y esquema reenviado. Si nginx genera el `Location` absoluto, usar redirecciones relativas para normalizar directorios, por ejemplo con `absolute_redirect off` en el server correspondiente. Si se produce en el proxy, corregir allí el esquema y autoridad. Mantener la configuración de servicio estático, permisos y escucha en 8080.
- En nginx o en el proxy que posee la normalización de paths, redirigir `/index.html` y `/<directorio>/index.html` al directorio público con barra, usando la URI original para distinguir un acceso explícito de la resolución interna de `index.html`. Conservar la query y evitar bucles. Aplicar a rutas existentes. Mantener `404` para paths inexistentes.
- En el edge, redirigir permanentemente `www.blobi.dev` al apex HTTPS preservando path y query. Conservar la redirección HTTP a HTTPS. Si las capas crean una cadena, ajustar la regla de entrada para que las variantes comprobadas lleguen directamente al destino. Confirmar qué capa aplica cada regla antes de tocar ambas.
- En Cloudflare, revisar Web Analytics para apex y `www` y desactivar la inyección del beacon en los hostnames afectados. Comparar documento y solicitudes de red de la imagen local y del dominio. Si Web Analytics ya figura desactivado, localizar primero la regla o transformación que inserta el script. Esta operación queda fuera de este PR y requiere aprobación del propietario. [Configuración de Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/)
- `scripts/check-invite-image.sh` o un check HTTP junto a él. Añadir cobertura de URLs con y sin barra y de alias explícitos en la imagen. Mantener las verificaciones existentes con el canje activado y desactivado.

**Aceptación**

- [ ] En producción, `/es`, `/thanks`, `/es/gracias`, `/invite`, `/es/invitacion` y los alias de archivo comprobados llegan en un salto permanente a su ruta con barra en HTTPS. `www` redirige al apex conservando path y query. Ningún `Location` público expone HTTP ni `:8080`.
- [ ] En Chrome, con navegación fría a ambas homes y a las rutas de invitación sin token, el documento y el waterfall carecen de `cloudflareinsights.com` y de peticiones de analítica a `/cdn-cgi/rum`. Repetir con emulación móvil y escritorio. Verificar también el canje con fixtures sintéticos.
- [ ] `curl -LsS --max-time 10 -w '%{http_code} %{url_effective} %{num_redirects}\n' -o /dev/null URL` confirma un `200` final y el destino esperado. Una ruta inexistente conserva `404`. Un navegador conserva la funcionalidad del fragmento con datos sintéticos, sin enviar ni canjear invitaciones reales.

## 2. Modelar el head, sitemap y política de rastreo

| Archivo o superficie | Trabajo concreto |
|---|---|
| `src/components/SiteLayout.astro` | Tipar un único contrato de metadata. Cada ruta provee `title` y `description`; una ruta pública provee sus paths públicos y el par EN/ES si existe. Construir los absolutos desde `Astro.site` y los paths declarados. Quitar el fallback de descripción de home y los alternates fijos. Mantener `noindex` y `noReferrer` independientes. Aplicar el selector de idioma al par real de la página, con un enlace claramente identificado a la home del otro idioma cuando el contenido carezca de traducción. |
| `public/sitemap.xml` | Mantener las homes públicas y sus alternates recíprocos. Si se publican rutas editoriales, generar el sitemap desde un catálogo compartido por layout y páginas; incluir solo URLs públicas, absolutas, canónicas y en HTTPS. Omitir `lastmod` hasta disponer de fechas reales de cambios sustanciales. |
| `src/i18n/{en,es}.json` y las seis páginas `src/pages/` | Escribir seis pares únicos de title/description y pasarlos explícitamente desde las páginas. Los títulos de home deben indicar mensajería de escritorio con acceso anticipado privado por invitación. La descripción explica XMPP, demo local y acceso, con redacción natural por idioma. Invitación y páginas heredadas de confirmación usan copy específico de su propósito y no prometen una lista de espera. |
| Head público, `public/brand/og-blobi.png` | Componer una imagen local con el logo y arte existentes, formato horizontal de 1200 × 630 y peso inicial objetivo de hasta 250 KB. Usar alt localizado y URL absoluta. Generar `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, `og:image`, `og:image:alt`, `og:locale` y su alternate si hay traducción. Añadir `twitter:card=summary_large_image`, title, descripción, imagen y alt. Usar los locales editoriales disponibles en formato OG y `en`/`es` genéricos en hreflang. Mantener la imagen aprovechable por ambos idiomas. |
| `src/pages/index.astro` y head del layout | Publicar JSON-LD `WebSite` en la home raíz con `name: Blobi`, URL canónica, `@id` estable y lenguas del sitio. Apostar por `Article` en la guía si cuenta con autoría, fecha y texto visibles, y `BreadcrumbList` cuando existan migas visibles. Serializar datos de confianza con escape seguro para script JSON. El schema de la aplicación queda condicionado a release y evidencia. |
| `public/robots.txt` y Cloudflare | El archivo local ya permite el rastreo y declara el sitemap. Comprobar la respuesta efectiva del edge y las reglas de Cloudflare para Googlebot, Bingbot y OAI-SearchBot. Acordar con el propietario las señales de reutilización en IA y la política de entrenamiento antes de modificarlas. OAI-SearchBot y GPTBot tienen finalidades separadas. |
| `tests/seo.test.mjs`, `.github/workflows/ci.yml` y `README.md` | Revisar el HTML/XML construido con Node y usar la CI existente después de `pnpm build`. Integrar como check separado sobre `dist` para que `pnpm test` siga funcionando antes del build. Documentar cómo registrar una página, cómo validar la imagen y quién verifica el edge. |

**Aceptación**

- [ ] Cada HTML tiene un título y una descripción únicos, un `lang` correcto y un solo `h1`. La canonical pública se corresponde con la URL preferida y nunca incluye queries, fragmentos ni el host `www`.
- [ ] Cada par traducido tiene alternates EN/ES recíprocos, autorreferencia y `x-default` al equivalente EN, con destino `200` e indexable. El selector funciona sin JavaScript y jamás presenta una portada como traducción de un artículo. Mantener `/` y `/es/`, sin redirección forzada por IP o idioma.
- [ ] Las cuatro rutas transaccionales conservan `noindex`, se excluyen del sitemap y carecen de alternates y tarjetas públicas. Ambas invitaciones conservan `no-referrer`.
- [ ] XML válido, publicado y listado en el robots efectivo del edge. Cada URL XML es canónica e indexable y responde `200` sin redirección. El HTML servido a rastreadores sociales entrega los mismos metadatos y la imagen responde `200` con su tipo MIME correcto. Revisar las dos tarjetas localizadas antes de publicar. El JSON-LD parsea, refleja la página visible y pasa el [validador de Schema.org](https://validator.schema.org/).
- [ ] `pnpm test`, `pnpm build`, verificación de `dist` y comprobaciones HTTP de imagen y producción registran sus resultados. Inspeccionar ambas homes sin JavaScript y verificar que el acceso por invitación y la demo local siguen claros.

## 3. Ajustar semántica y validar rendimiento

- `src/components/Home.astro` y `src/components/AppContacts.astro`. Dar a los grupos de contactos un encabezado padre de nivel `h2` con nombre accesible, o estructura de lista equivalente si los grupos son parte del control. Sustituir los roles de pestaña del rótulo estático por HTML acorde con su función. Mantener las pestañas interactivas de conversación y verificar sus nombres, foco, panel asociado y teclado.
- Revisar `src/components/{ThemeSwitch,AppConversation,WaitlistForm,SiteLayout}.astro`, `src/scripts/home.ts` y estilos donde la prueba encuentre defectos. Ajustar el fondo o texto del pie en `SiteLayout.astro` y, si procede, en `src/styles/tokens.css`, conservando el verde de marca y verificando 4,5:1 para el texto normal. Comprobar skip link, foco visible y libre de recortes, contraste de textos y controles, uso con teclado y lector de pantalla, mensajes de estado, reflow a 320 CSS px y reducción de movimiento. Conservar tokens, composición, arte propio y comportamiento de la demo. Reutilizar `tests/browser/replay.mjs` para la regresión ya cubierta.
- Usar la sección de rendimiento de la auditoría como referencia inicial. Abrir el informe de Lighthouse y el waterfall antes de cambiar assets. Si fuentes, CSS o LCP dominan, aprovechar los assets locales y limitar fuentes y pesos a los que realmente usa cada página. Mantener dimensiones reservadas para imágenes y ventanas. Usar carga diferida en imágenes bajo el primer viewport y precarga solo para un recurso LCP confirmado. Separar CSS o JavaScript de la demo de las rutas editoriales reutilizando los imports actuales.
- Repetir tres navegaciones frías por URL y preset móvil/escritorio con la misma versión de Lighthouse y Chrome. Comparar medianas con el mismo entorno. Si existe CrUX por URL u origen, comprobar p75 por dispositivo: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. Registrar alcance y periodo del dato. [Umbrales Web Vitals](https://web.dev/articles/vitals)

**Aceptación**

- [ ] Un `h1` por página y encabezados que describen la estructura. Probar en EN/ES teclado, foco, contraste, demo, navegación responsive y movimiento reducido. Registrar pasos y defectos corregidos.
- [ ] Registrar scores y LCP/CLS/TBT de laboratorio. Cualquier caída de más de 5 puntos en el score de rendimiento o regresión de más del 10 % en la mediana de LCP se investiga antes de publicar. CLS de laboratorio ≤ 0,1 y resolución de las incidencias detectadas de contraste del pie y orden de encabezados sin nuevas regresiones de accesibilidad automatizadas; el informe manual cubre interacciones. Cuando haya datos de campo, documentar INP de campo de forma independiente del TBT de laboratorio.

## 4. Publicar el contenido por intención

Crear páginas estáticas Astro. Usar un componente editorial común solo si las primeras rutas necesitan la misma estructura, junto con los estilos y el shell existentes. Agregar cada par al catálogo de SEO, sitemap y navegación. Mantener el texto principal, las tablas y las respuestas en HTML. El equipo editorial revisa fuentes y disponibilidad antes de publicar.

| Orden y rutas propuestas | Brief para Luna | Enlaces y CTA |
|---|---|---|
| **4A · Landing** `/msn-messenger-alternative/`, `/es/alternativa-a-msn-messenger/` | Responder en el primer bloque qué es Blobi y qué hay hoy. Mostrar presencia, contactos separados y conversaciones directas en pestañas con la demo existente o una captura original con alt. Explicar que Blobi funciona sobre XMPP. Incluir una tabla breve y fechada de Blobi, Escargot y CrossTalk por objetivo, tipo de cliente, relación con redes antiguas y disponibilidad comprobada. Usar MSN Messenger como referencia descriptiva respetando identidad y [marcas](../TRADEMARKS.md). | Desde home, junto a la demo. Hacia `#demo`, `#status`, `#access` de la home del idioma y la guía cuando exista. CTA a demo y a los detalles del acceso por invitación. |
| **4B · Guía** `/guides/federated-messaging/`, `/es/guias/mensajeria-federada/` | Responder qué es la federación y cómo se relacionan cliente, cuenta, servidor y protocolo. Ilustrar dos proveedores con direcciones ficticias. Incluir una sección de clientes XMPP de escritorio y Linux con enlaces oficiales a Dino/Gajim/Monal según plataforma. Contrastar XMPP y Matrix por protocolo y ecosistema; citar los límites de interoperabilidad y distinguir cifra de transporte y E2EE. Señalar qué parte se ve hoy en Blobi y cuál sigue en desarrollo. | Desde home/status y la landing. En la guía, enlaces de retorno a la landing, estado y privacidad. |
| **4C · Transparencia** `/privacy/`, `/es/privacidad/` | Distinguir comportamiento de la demo, privacidad del sitio, invitaciones y objetivos del cliente. Verificar hosts y retención con quien opera los servicios antes de publicar detalles. La respuesta sobre «sin número» distingue registro por proveedor, identidad y visibilidad del número. | Desde footer y las rutas de invitación, manteniendo el flujo normal. Desde la guía y FAQ de landing. |
| **Después de evidencia pública** | Una landing de cliente XMPP y descargas por plataformas probadas. Si el clúster lo justifica, guía Linux con paquetes, versiones, instalación, interoperabilidad y límites de privacidad. Evaluar una comparativa de chat personal con Discord/Element y un artículo sobre registro sin número después de verificar capacidades, flujos y requisitos. | Las guías enlazan a descargas solo después de probar cada artefacto. Dar a cada URL una intención propia y llevar temas solapados a una misma pieza. |

**FAQ visible inicial:** ¿Ya puedo descargar Blobi? ¿La demo envía mensajes? ¿Es compatible con cuentas o redes antiguas de MSN? ¿Qué significa XMPP para Blobi? ¿Qué se sabe del requisito de teléfono? Responder con evidencias y enlazar al detalle. Google retiró el resultado enriquecido de FAQ en 2026. [Cambios en Google Search](https://developers.google.com/search/updates)

**Aceptación**

- [ ] Cada URL editorial recibe un enlace contextual HTML desde la home o un índice accesible. Todos los enlaces de par y de navegación llevan a destinos existentes en su idioma. Las comparativas tienen fecha de revisión, fuente oficial por alternativa y disponibilidad de Blobi en la misma tabla.
- [ ] La apertura y los fragmentos sociales reflejan el estado en desarrollo. Contrastar cualquier afirmación de lanzamiento, plataformas, cifrado, federación funcional, registro sin teléfono, archivos, voz y vídeo con una versión comprobable. Citar el registro para las funciones en curso y actualizarlo solo con evidencia del mantenedor.
- [ ] Textos escritos por intención, con nombres de productos donde aportan contexto, identidad visual intacta y cero dependencias o scripts de seguimiento añadidos.

## 5. Medir indexación, búsquedas y visibilidad en IA

- Registrar en Search Console la propiedad del dominio por DNS, si falta, y en Bing Webmaster Tools si el propietario tiene acceso. Enviar el sitemap efectivo tras desplegar. Inspeccionar ambas portadas y un par editorial. Guardar fecha, última visita, estado, canonical declarado y seleccionado, y motivo de exclusión. Revisar fases de cambios tras 2, 4 y 8 semanas, con ventanas comparables de 28 días para el informe.
- Agrupar consultas por marca, nostalgia, XMPP/federación y privacidad. Registrar impresiones, clics, CTR y posición media junto con página y país. No añadir analítica al sitio para medir accesos; usar datos de buscadores solo si el propietario lo aprueba y mantiene la separación respecto de la experiencia local.
- Usar un pequeño conjunto fijo de preguntas en inglés y español en Google cuando muestre respuestas generativas y en ChatGPT con búsqueda habilitada. Registrar la fecha, pregunta, modo, URL citada y exactitud de las afirmaciones. Repetir mensualmente como muestra cualitativa. Mantener respuestas breves con evidencia enlazable, autoría real y fecha de revisión. Google describe la elegibilidad a partir de indexación y aptitud para mostrar un snippet. [Google y funciones de IA](https://developers.google.com/search/docs/appearance/ai-features) · [OAI-SearchBot](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)
- Si las páginas quedan fuera del índice, diagnosticar primero respuesta, robots, canonical y enlaces. Si están indexadas con impresiones relevantes y CTR bajo, revisar título y descripción. Si una consulta lleva a una URL que responde otra intención, ajustar enlaces y estructura editorial antes de ampliar páginas.

**Aceptación:** dejar registro del sitemap procesado, inspecciones y línea base disponible, con responsables para revisión de contenido y operación de Cloudflare. La aprobación solicitada cubre el orden propuesto, el posicionamiento de la primera landing y las unidades 1–4. Cualquier cambio de política de entrenamiento se decide expresamente con el propietario.
