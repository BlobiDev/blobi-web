# Auditoría SEO de blobi.dev

**Nota:** Este corte documenta el sitio público antes de la actualización de diciembre de 2026. Las referencias a la lista de espera y al estado del producto describen esa captura histórica; el estado vigente se mantiene en [PRODUCT.md](../PRODUCT.md) y el registro de funciones.

**Corte: 1 de diciembre de 2026, America/Hermosillo.** Blobi tiene una oportunidad editorial concreta en la intersección de la nostalgia de MSN Messenger y la mensajería de escritorio basada en XMPP. La primera apuesta es una landing bilingüe que lleve a la demo y a la lista de espera. Antes de publicarla, corregir las redirecciones que exponen el puerto interno, retirar el beacon de analítica detectado en producción y publicar el sitemap. La oferta pública comprobada es un sitio de proyecto en desarrollo, con demo local y lista de espera.

## Alcance y evidencia

- **Producción:** inspección GET del HTML entregado, cabeceras HTTP, variantes de URL, robots y sitemap. Las pruebas de invitación usaron URLs vacías y la lista de espera se revisó en HTML, sin enviar formularios.
- **Repositorio:** checkout `feat/invite-redeem-button` en `ed1f749`. GitHub API confirmó `main` en [`6d641f0`](https://github.com/BlobiDev/blobi-web/commit/6d641f0d554f7b59b16a388e011e124c5604ee37) y la comparación devolvió cero archivos distintos. El digest exacto de la imagen desplegada queda por confirmar. La publicación de imágenes es manual y el despliegue se gestiona fuera del repositorio. [README](../README.md) · [Workflow de publicación](../.github/workflows/publish.yml)
- **Investigación orgánica:** búsquedas web en inglés por las ocho frases y variantes semánticas, más contraste con fuentes de los proyectos. Es una muestra cualitativa, sin rankings geoacotados, históricos de demanda ni datos de Search Console. «Potencial» combina intención observada, diferenciación y capacidad de satisfacerla con evidencia propia.
- **Madurez:** el registro marca como disponible únicamente la privacidad del sitio. La arquitectura XMPP, presencia, ventanas y otras funciones de escritorio aparecen en desarrollo. La API de Releases del repo del cliente devolvió una lista vacía y el repositorio es privado. La demo del sitio es local y usa conversaciones simuladas. [Registro de funciones](../src/content/features/features.yaml) · [Producto](../PRODUCT.md)

## Hallazgos técnicos

| Prioridad | Hallazgo comprobado | Efecto y decisión |
|---|---|---|
| **P0** | `/es`, `/thanks`, `/es/gracias`, `/invite` y `/es/invitacion` devuelven `301` con `Location: http://blobi.dev:8080/…/`. Seguir ese destino agotó el tiempo de espera en las primeras cuatro rutas probadas. Con barra final, las cinco rutas responden `200`. | Afecta acceso directo, enlaces con variantes y rastreo. Corregir la redirección en servidor o proxy según el origen confirmado del encabezado. Conservar las rutas transaccionales, sus parámetros y el uso del fragmento de invitación. |
| **P0** | En las 12 navegaciones de Lighthouse, ambas portadas cargaron `static.cloudflareinsights.com/beacon.min.js/…` con `200`. Una segunda prueba con Chrome lo encontró en el HTML de ambas homes y observó un `POST /cdn-cgi/rum` en el propio dominio. El script no está en el repositorio y las respuestas de `curl` no lo mostraron. El pie y el registro afirman que el sitio no usa analítica ni hace solicitudes a terceros. | Verificar la configuración de Web Analytics en Cloudflare. La inyección por el edge es consistente con la documentación de Cloudflare. Retirar el beacon en producción y comprobar las solicitudes reales antes de reutilizar esa afirmación en contenido o snippets. [Web Analytics de Cloudflare](https://developers.cloudflare.com/web-analytics/get-started/) |
| **P1** | `https://www.blobi.dev/`, `/index.html` y `/es/index.html` sirven `200` duplicados. El canonical apunta al host y path preferidos. `http://blobi.dev/` redirige con `308` a HTTPS. Una variante de la home con query conserva canonical limpio. | Consolidar host y alias de archivos con redirecciones permanentes. Mantener el canonical limpio para parámetros ordinarios. Una URL inexistente comprobada sí devuelve `404`. |
| **P1** | `/sitemap.xml`, `/sitemap-index.xml` y `/sitemap-0.xml` devuelven `404`. Astro tiene `site: 'https://blobi.dev'`, salida estática y ninguna integración. | Generar un sitemap desde una lista explícita de rutas públicas y comprobarlo en la imagen y el dominio. [Configuración Astro](../astro.config.mjs) |
| **P1** | [robots.txt público](https://blobi.dev/robots.txt) devuelve `200` con texto de Cloudflare sobre señales de contenido. La respuesta capturada contiene comentarios, sin grupo `User-agent`, directiva `Content-Signal` ni línea `Sitemap`. El repo carece de `public/robots.txt`. | Publicar reglas intencionales y verificar la respuesta efectiva del edge. Las homes y robots respondieron `200` con cabeceras de agente simuladas para Googlebot, Bingbot, OAI-SearchBot y GPTBot. La política de bots y los desafíos para rastreadores verificados requieren inspección operativa. [Robots gestionado por Cloudflare](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) |
| **P1** | Seis títulos únicos y dos descripciones en seis rutas. `SiteLayout.astro` toma la descripción de `copy.home.lead` en todas las páginas. Las homes tienen descripciones traducidas, útiles para marca, aunque el título se apoya en el lema y el lead empieza identificando a Blobi como un mensajero para tres plataformas. | Dar a cada ruta metadatos editoriales propios. Identificar el estado en desarrollo en los snippets para evitar una expectativa de descarga pública. [Layout](../src/components/SiteLayout.astro) |
| **P1** | `/thanks/`, `/es/gracias/`, `/invite/` y `/es/invitacion/` declaran `noindex`, sin canonical ni hreflang. Las dos invitaciones declaran `no-referrer` en HTML. | Conservar exclusión y rastreo accesible para que los buscadores puedan leer `noindex`. Mantener los fragmentos fuera de sitemap, metadatos, logs de pruebas y enlaces públicos. Estas etiquetas describen el rastreo y el referer. La validación de acceso sigue a cargo de la aplicación. [Directiva noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| **P1** | Ambas homes responden `200`, tienen canonical autorreferente, `lang` correcto y alternates recíprocos `en`, `es` y `x-default` hacia `/`. El layout fija esos destinos a las homes y su selector también. | Conservar el par actual. Modelar pares por contenido para que las páginas nuevas nunca hereden el canonical o la traducción de otra página. [Guía de hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) |
| **P1** | Las páginas examinadas carecen de Open Graph, Twitter Cards y JSON-LD. El sitio ya tiene marca y arte propio servido localmente. | Añadir vistas previas sociales solo en páginas públicas. Declarar la entidad `WebSite` en la home raíz con datos verificables. Reservar schema de app descargable para cuando haya oferta pública verificable y datos suficientes. [Open Graph](https://ogp.me/) · [Software app en Google](https://developers.google.com/search/docs/appearance/structured-data/software-app) |
| **P1** | Las portadas entregan contenido principal y enlaces de navegación en HTML. Tienen salto a `main`, un `h1`, cuatro `h2`, labels y controles con ARIA. El primer bloque de contactos salta de `h1` a tres `h3`; «People» / su equivalente ES usa `role=tablist` y un `span role=tab` para un rótulo estático. Los enlaces de navegación actuales van a fragmentos de las portadas y la otra lengua. | Corregir el nivel de los encabezados y la semántica del rótulo de la demo. Abrir enlaces HTML a las páginas nuevas y comprobar navegación en móvil, foco, contraste y teclado. [Home](../src/components/Home.astro) · [Contactos](../src/components/AppContacts.astro) |
| **P1** | La búsqueda exploratoria `site:blobi.dev Blobi messenger` no devolvió la home en la muestra consultada. | Indexación y canonical seleccionado por Google quedan sin confirmar. Medir con Inspección de URL y el informe de indexación de Search Console. [Operador site:](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) |

### Reproducción de la auditoría HTTP

```sh
curl -sS -D - -o /dev/null https://blobi.dev/es
curl -sS -D - -o /dev/null https://www.blobi.dev/
curl -sS -D - -o /dev/null https://blobi.dev/es/index.html
curl -fsS https://blobi.dev/robots.txt
curl -sS -D - -o /dev/null https://blobi.dev/sitemap.xml
curl -fsS https://blobi.dev/ | sed 's/></>\n</g' | rg '<html|<title|<meta|<link rel="(canonical|alternate)"|application/ld\+json'
curl -fsS https://blobi.dev/es/invitacion/ | sed 's/></>\n</g' | rg '<title|name="(robots|referrer)"'
```

## Rendimiento y accesibilidad

Lighthouse **13.6.0** y Chrome Headless **158.0.8127.88** en Linux. Tres navegaciones frías consecutivas por combinación, limitación simulada de Lighthouse, móvil de 412 × 823 y escritorio de 1350 × 940. La tabla muestra medianas, con el intervalo observado en rendimiento móvil.

| URL y perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| /, móvil | 84 (73–91) | 96 | 100 | 100 | 2,18 s | 0,000 | 538 ms |
| /es/, móvil | 85 (80–99) | 96 | 100 | 100 | 0,95 s | 0,000 | 598 ms |
| /, escritorio | 100 | 96 | 100 | 100 | 0,45 s | 0,010 | 0 ms |
| /es/, escritorio | 100 | 96 | 100 | 100 | 0,46 s | 0,022 | 0 ms |

- **Móvil:** TBT alto y variable. En las primeras ejecuciones, el LCP fue el fondo de la ventana de contactos en EN y el lead de texto en ES. Bricolage Grotesque transfirió unos 132 kB, y los dos TTF Selawik unos 89 kB combinados, de unos 332 kB totales. Los CSS de Home y SiteLayout aparecen entre los recursos de bloqueo. Examinar primero tareas largas y fuentes antes de atribuir el resultado a un script concreto o tocar la composición.
- **Prueba de navegador a 320 CSS px:** ambas portadas conservaron el ancho del viewport sin desbordamiento horizontal. El primer Tab enfocó el enlace de salto y el navegador reconoció la preferencia de movimiento reducido emulada. Los dos formularios estaban habilitados en ambas portadas. La prueba cubrió carga y foco inicial.
- **Accesibilidad:** `heading-order` y `color-contrast` fallaron en las 12 ejecuciones. El pie da 4,38:1 para el texto de marca y 4,03:1 para el aviso y estado, frente al mínimo de 4,5:1 en esos tamaños. El score SEO automatizado cubre una muestra de comprobaciones de página. La auditoría HTTP verifica aparte el sitemap, duplicados y redirecciones.
- **Core Web Vitals de campo:** PageSpeed Insights API respondió `429 RESOURCE_EXHAUSTED` por cuota en ambos perfiles. CrUX por URL/origen e INP de campo quedan sin confirmar. No se puede emitir un veredicto sobre el p75 de LCP, INP y CLS a partir de estas navegaciones de laboratorio. [Web Vitals](https://web.dev/articles/vitals)

Repetir por URL con `URL=https://blobi.dev/` o `URL=https://blobi.dev/es/`. Omitir `--preset=desktop` para móvil y cambiar el nombre del artefacto por ejecución.

```sh
npx --yes lighthouse@13.6.0 "$URL" --preset=desktop \
  --only-categories=performance,accessibility,best-practices,seo \
  --chrome-flags="--headless" --output=json --output-path=/tmp/blobi-lighthouse.json
```

## Qué búsquedas merece trabajar Blobi

| Búsqueda | Intención y evidencia observable | Potencial para Blobi |
|---|---|---|
| **MSN Messenger alternative** | Encontrar una experiencia comparable o recuperar el servicio clásico. Escargot y CrossTalk satisfacen la segunda intención y MiXiN conecta redes de recuperación desde el navegador. [Escargot](https://escargot.chat/about/) · [CrossTalk](https://crosstalk.im/faq) · [MiXiN](https://mixin.fyi/) | **Alto relativo.** La demo permite enseñar presencia, contactos y ventanas propias. Una landing con límites claros puede captar a quien busca un proyecto nuevo inspirado en esa experiencia. |
| **Modern MSN Messenger** | La muestra mezcla servicios de recuperación y proyectos nuevos. El anuncio de Messenger Classic muestra que también existe interés por reinterpretaciones web y móviles. [Presentación del autor de Messenger Classic](https://wink.messengergeek.com/t/messenger-classic-a-modern-msn-messenger-revival-web-mobile/29720) | **Medio-alto como variante.** Trabajarla en la misma landing, con lenguaje como *a modern messenger inspired by MSN Messenger*. |
| **Privacy-focused messenger** | Descubrimiento y comparación de herramientas utilizables, con preguntas sobre cifrado, identidad y retención. SimpleX y Threema exponen modelos de privacidad concretos. [SimpleX](https://simplex.chat/) · [Threema](https://threema.com/en/products/private) | **Bajo como landing comercial hoy.** Una página de transparencia sobre el sitio y el estado del cliente da evidencia útil sin adjudicarle garantías de producto. |
| **Discord alternative** | Sustituir servidores y canales, voz, moderación y gestión de comunidad. La muestra contiene comparativas y comunidades. Stoat anuncia servidores, canales y voz. Element compite desde el ecosistema Matrix. [Stoat](https://stoat.chat/) · [Element](https://element.io/compare) | **Bajo y pospuesto.** La intención principal excede el prototipo. Una futura comparativa limitada a chat personal solo tiene sentido con funciones y versiones contrastables. |
| **XMPP desktop client** | Descubrir, comparar e instalar clientes por sistema operativo. El directorio oficial incluye Dino, Gajim y Monal. [XMPP Getting Started](https://xmpp.org/getting-started/) | **Medio ahora como guía, alto relativo tras una release.** Explicar el ecosistema y el papel del prototipo. Reservar la landing transaccional y su CTA de descarga hasta contar con paquetes públicos comprobados. |
| **Federated messaging** | Entender el concepto, elegir protocolo o cliente, y explorar interoperabilidad. XMPP y Matrix proporcionan introducciones y guías. [XMPP](https://xmpp.org/getting-started/) · [Matrix](https://matrix.org/docs/) | **Medio-alto como artículo.** Explicar servidor, cliente y federación con ejemplos. La federación por sí sola no garantiza cifrado de extremo a extremo, anonimato ni compatibilidad entre protocolos. |
| **Messenger without phone number** | Abrir una cuenta y chatear sin entregar teléfono. Conviven resultados de registro sin número y de ocultación del número. Threema describe alta sin número y Signal distingue alta de visibilidad para contactos. [Threema](https://threema.com/en/products/private) · [Signal](https://support.signal.org/hc/en-us/articles/6712070553754-Phone-Number-Privacy-and-Usernames) | **Demanda cualitativa y encaje de producto pendiente.** Puede aparecer como FAQ educativa. Aplazar la landing hasta probar el flujo completo de un proveedor compatible y documentar sus requisitos. |
| **Private messaging for Linux** | Encontrar software instalable, evaluar dependencias, seguridad y soporte. La muestra se dispersa entre apps de escritorio y mensajería LAN. Dino y Gajim son referencias concretas para XMPP. [Dino](https://dino.im/) · [Gajim](https://gajim.org/) | **Medio condicionado.** Una sección de la guía XMPP cubre parte de la intención hoy. Crear landing específica cuando existan binarios o paquetes públicos con instrucciones y límites de seguridad verificados. |

La muestra permite priorizar intenciones y formatos. No aporta volumen, dificultad cuantitativa ni previsión de visitas. Para validar tracción tras publicar, usar impresiones y clics de búsqueda por clúster, URL, idioma y país en Search Console. La exploración en ES encontró señales análogas para «alternativa a MSN Messenger» y «cliente XMPP de escritorio». Escargot y el anuncio de ImpactoMSN ilustran el interés por recuperación y Gajim publica instalación en español. «Mensajería federada» devolvió documentación más dispersa. Validar el rendimiento por país tras indexar las páginas, manteniendo ES genérico mientras exista una oferta común. [ImpactoMSN](https://wink.messengergeek.com/t/30523) · [Gajim en español](https://gajim.org/es/download/)

## Decisión editorial

Conservar la home como entrada de marca y la maqueta actual como evidencia. Dar una URL propia a la intención MSN y otra a la explicación de federación/XMPP. Enlazar ambas con la demo, el registro público de estado y la página de privacidad cuando exista. Escribir respuestas directas que se puedan citar y acompañarlas de fecha, alcance del prototipo y fuentes primarias. Mantener el mismo estándar para buscadores y motores de respuesta. [Google y funciones de IA](https://developers.google.com/search/docs/appearance/ai-features) · [Acceso de OAI-SearchBot](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)

El [plan de implementación](./SEO-IMPLEMENTATION-PLAN.md) empaqueta las correcciones, contenidos y pruebas para Luna.
