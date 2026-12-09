# Ajustes de transparencia e identidad — 8 de diciembre de 2026

La revisión conserva la estética exclusiva, discreta, internacional y arquitectónica de BMYGYM. Los cambios locales hacen visibles la identidad profesional, la dirección y las consultas; preparan Founder y Journal; y enlazan esos datos con los metadatos del sitio. Se mantienen la composición principal, la paleta, las familias tipográficas, el vídeo y las imágenes conceptuales aprobadas.

El usuario autorizó publicar estos ajustes en la rama `main` de `aredgiova/BMYGYM` el 8 de diciembre de 2026. Este informe recoge la verificación anterior al push; el historial de Git y los estados de CI/despliegue acreditan la publicación posterior. Las comprobaciones locales no describen por sí solas la versión en producción. La evidencia pública y los pendientes se resumen en [Revisión de identidad, privacidad y tareas anteriores](revision-legal-identidad-2026-12-08.md), sin enlaces privados de correo. El cambio previo de `docs/seo-search-console.md` queda fuera de esta publicación.

## Estado del trabajo

**Implementado** significa presente en el código local; **Pendiente** requiere material o aprobación; **Por verificar** requiere evidencia de una cuenta, entorno u operación real; **Información requerida** identifica un dato que aún no consta. Ninguna de estas etiquetas acredita por sí sola aprobación editorial, conformidad jurídica o publicación.

| Bloque | Estado | Resultado y siguiente condición |
| --- | --- | --- |
| Identidad visual | Implementado | Se conserva el sistema de `DESIGN.md`. Las nuevas páginas amplían la composición editorial y documentan sus escalas; no se sustituyen la paleta ni las familias tipográficas. |
| Footer | Implementado | Dirección profesional y consultas privadas en dos columnas desde 768px y apiladas en móvil. Mantiene marca, lema, LAND · SEA · AIR, enlaces legales y ajustes de cookies; añade acceso a Founder y Journal. |
| Dirección y contacto | Implementado | `src/config/business.ts` centraliza BMYGYM, `hello@bmygym.com` y Avda. Primado Reig 129, Entlo. D, 46020 Valencia, España. Se indica atención con cita; no se presenta la oficina como gimnasio o showroom. |
| Founder en siete idiomas | Implementado | URLs `/founder`, `/de/founder`, `/es/founder`, `/fr/founder`, `/ru/founder`, `/it/founder` y `/ar/founder`, con metadatos y enlace desde el footer y la presentación de la fundadora. |
| Texto y fotografía de Founder | Pendiente | La propuesta utiliza los hechos del brief y el retrato existente `/images/bojana-pesic.jpeg`. Faltan aprobación final de Bojana y cualquier material que ella quiera sustituir o ampliar. `founderContentApproved = false` mantiene `noindex` y exclusión del sitemap. |
| Journal en siete idiomas | Implementado | Índice y plantillas de artículo; contenido gestionado en código con estados `draft` / `published` por artículo y por traducción. La colección real está vacía: no se publican artículos inventados. |
| Primer artículo y cadencia mensual | Pendiente | Requiere texto, imágenes con autorización, traducciones y aprobación. No hay CMS ni programación automática; una fecha en el contenido no programa una publicación. |
| Metadatos y sitemap | Implementado | Canonical, alternativas lingüísticas y metadatos sociales para las nuevas rutas. Founder depende de aprobación; los artículos dependen de publicación por idioma. Las previews mantienen la indexación deshabilitada. |
| Datos estructurados | Implementado | Grafo compartido `Organization`, `Person`, `PostalAddress`, `ContactPoint` y `WebSite`; nodos de página enlazados y `Article` preparado exclusivamente para artículos publicados. |
| Perfiles y mercados | Información requerida | XING es el único `sameAs` confirmado y corresponde a Bojana como `Person`. Faltan URLs oficiales de otros perfiles y confirmación de mercados de servicio; no se inventan presencia territorial ni cuentas. |
| Primera capa de privacidad | Implementado | Los tres recorridos de consulta identifican responsable, finalidad de respuesta y canal para ejercer derechos en siete idiomas, junto a la política y su reconocimiento de lectura. |
| Política de cookies y medición AR | Implementado | Se retiran frases que situaban Analytics en un futuro hipotético; fecha de las siete políticas actualizada a 8 de diciembre. Los eventos de clic de Retreats y consulta privada reconocen también el prefijo árabe. |
| NIF y datos legales aplicables | Información requerida | Falta el NIF real y la confirmación de identificación legal completa y datos registrales o profesionales aplicables. No se añade un marcador ficticio. |
| Tratamientos y proveedores | Por verificar | Concretar conservación, accesos, supresión, contratos, localizaciones, transferencias y bases jurídicas con la operación real. La revisión técnica no cierra esa validación. |
| Cookies y recepción de Analytics | Por verificar | Completar inventario real de cookies y comprobar consentimiento, rechazo, retirada y recepción de eventos en el entorno publicado y en la cuenta correspondiente. Los 180 días de la elección local no acreditan la duración de cookies de Google. |
| Entrega de formularios | Por verificar | Las pruebas usan el proveedor simulado. Confirmar remitente, dominio, destinatario y llegada efectiva a la bandeja con Resend configurado; la aceptación de la API no demuestra entrega final. |
| Search Console | Por verificar | Hay evidencia histórica de verificación e impresiones y un rastreo público posterior. Faltan permisos actuales de Bojana, procesamiento del sitemap y URLs afectadas en la propiedad autenticada. |
| Google Business Profile / Maps | Por verificar | Requiere cuenta, enlace de cualquier perfil existente y elegibilidad real de la oficina. El acceso a una sala con cita no acredita señalización y presencia propia exigidas por Google. No se creó ni verificó un perfil. |
| Mensajes de WhatsApp | Información requerida | No se revisó ese historial. Facilitar únicamente los mensajes pertinentes para contrastar posibles instrucciones adicionales. |
| Programas, precios, Stripe, Linktree y Come With a Friend | Pendiente | Se conserva el aplazamiento explícito anterior; faltan material definitivo e instrucción posterior para activarlos. |
| AURÉLIA, recorrido virtual y Private Longevity Circle | Pendiente | Desarrollo futuro sujeto a decisión y material específico; no se activa por esta revisión. |
| Publicación de esta revisión | Autorizada | El usuario solicitó publicar en `main`. Comprobar el commit remoto y los estados de CI/despliegue; se mantiene pendiente la aprobación editorial específica de Founder. |

## Founder: propuesta y control de aprobación

La página reúne la presentación de Bojana, su formación indicada en Psicología y Administración de Empresas, trayectoria, filosofía de diseño, visión de BMYGYM y orientación internacional. No incorpora fechas, universidades, empleos, titulaciones adicionales ni proyectos realizados extraídos de perfiles públicos. La fotografía procede del sitio existente.

`src/content/founder.ts` contiene `founderContentApproved = false`. Con ese valor las páginas pueden revisarse, pero sus metadatos conservan `noindex` y el sitemap no las anuncia. Activar la indexación general de producción no anula esta condición. La titular debe aprobar los textos y la fotografía en los idiomas publicados antes de cambiarla. `noindex` no convierte la página en privada: si se publica la revisión, la URL será accesible y estará enlazada desde el sitio.

El perfil XING confirmado se enlaza a la entidad de Bojana. La revisión de fuentes detectó que su encabezado dice «Co-Founder», mientras la instrucción actual utiliza «Founder & Creative Director»; la titular deberá armonizar ese dato externo. No se modificó el perfil.

## Journal: funcionamiento y publicación de contenido real

`src/content/journal.ts` define una colección tipada vacía. Las categorías preparadas abarcan longevidad de lujo, bienestar arquitectónico, psicología y bienestar, superyates, aviación privada, entornos residenciales, hospitality y artesanía europea. Son líneas editoriales; no representan publicaciones existentes.

Cada artículo declara `id`, `slug`, estado global, categoría, autora, `publishedAt`, imagen local y traducciones. `updatedAt` es opcional y no puede preceder a la fecha de publicación. Cada traducción declara su propio estado, título, descripción, texto alternativo y bloques de texto. Las validaciones exigen una fecha real, slug válido, imagen con dimensiones positivas, texto no vacío y al menos un párrafo. No hay sustitución silenciosa por un artículo en otro idioma.

Para publicar un artículo:

1. Obtener el texto, la autoría, la imagen y su permiso de uso; preparar título, descripción, alternativa de imagen y traducciones aprobadas. Comprobar que el archivo de imagen existe y que los hechos están respaldados.
2. Incorporar el contenido real a `journalArticles` y mantener `draft` en el artículo o en las traducciones que sigan en revisión. No usar datos de prueba como material editorial.
3. Revisar la vista previa, enlaces, fecha, imagen, versión móvil y RTL cuando corresponda. Poner `published` únicamente en el artículo y las traducciones aprobadas, con la fecha de publicación efectiva.
4. Ejecutar las comprobaciones del proyecto y revisar las rutas, metadatos y sitemap antes del despliegue autorizado. Una traducción que permanece en `draft` no aparece en el índice ni en las alternativas del artículo.

Las páginas de artículo muestran autora enlazada a Founder, fecha de publicación, fecha de actualización si difiere, imagen y cuerpo. El selector conserva el artículo en idiomas publicados y conduce al índice Journal cuando la traducción falta o sigue en borrador. Las rutas no publicadas devuelven 404. Los registros de prueba permanecen en `tests/` y no forman parte de la colección publicada.

No existe un panel CMS ni un temporizador editorial. La señal `changeFrequency: monthly` del sitemap es una indicación para rastreadores, no una tarea programada. La publicación mensual depende de material real y del proceso editorial anterior; no se crearon automatizaciones.

## Identidad enlazada y alcance SEO

La identidad pública se genera una vez en el layout del idioma, con identificadores estables para organización, fundadora y sitio. La dirección y el punto de contacto forman parte de la organización. Cada página declara su URL e idioma y se enlaza al sitio y al editor; Founder utiliza `ProfilePage` y Journal `CollectionPage`. Un artículo publicado vincula `Article`, `WebPage`, autora, editor, Journal, fechas e imagen. La serialización escapa `<` antes de insertar JSON-LD en HTML.

El sitemap local, con indexación de producción habilitada, incluye inicio, Retreats, consulta privada y Journal por siete idiomas: 28 URLs en el estado actual, sin Founder ni artículos. Al aprobar Founder se añaden sus siete URLs; cada artículo aporta únicamente las traducciones publicadas. Sin indexación habilitada, el sitemap permanece vacío. Esta lógica local no debe confundirse con el sitemap público de 21 URLs observado antes de desplegar esta revisión.

Los datos estructurados reflejan contenido visible y datos suministrados. No acreditan elegibilidad de Maps, inclusión en el índice, autoridad profesional ni resultados enriquecidos. Las comprobaciones de cuentas y los datos empresariales pendientes se detallan en la revisión de fuentes enlazada al inicio.

## Verificación y límites

| Comprobación | Evidencia disponible |
| --- | --- |
| Compilación de producción | `npm run build` completado: 70 páginas estáticas generadas y ruta dinámica de artículo preparada. |
| Lint y TypeScript | `npm run lint` pasó en la ejecución final; `npm run typecheck` pasó en la revisión de implementación. |
| Pruebas automatizadas | `npm test`: 48 pruebas aprobadas, incluidas las comprobaciones de estados y traducciones de Journal. Sin envíos reales de correo. |
| Rutas y composición local | 63 rutas comprobadas y 18 composiciones de pantalla, sin errores de ejecución ni desbordamiento horizontal detectados. Informe: `artifacts/transparency-2026-12-08/report.json`. |
| Revisión del sistema visual | Una pasada del detector produjo seis avisos orientativos sobre escalas fluidas editoriales aún no recogidas en `DESIGN.md`; las escalas intencionales se documentaron conservando fuentes y colores. La inspección visual validó su uso como títulos de página. |
| Validación de Schema.org | Grafo de identidad y Founder: cero errores y cero advertencias en Schema Markup Validator. Un artículo de prueba junto al grafo de identidad obtuvo también cero errores y cero advertencias; ese artículo solo sirve para validar la plantilla y no está en la colección editorial. |
| Footer tras ajustar la escala auxiliar | Confirmación final en compilación de producción local: cuatro capturas EN/AR, escritorio/móvil, etiquetas a 14px y sin recortes. El revisor independiente emitió `disposition: ship`, sin defectos materiales pendientes. Evidencia: `artifacts/transparency-2026-12-08/final-capture-report.json`. |
| Producción y servicios externos | Las pruebas descritas se realizaron antes del push autorizado. No se enviaron formularios ni se modificaron cuentas de Google, DNS o perfiles profesionales. |

Las comprobaciones técnicas cubren la implementación, no la aprobación de traducciones, la operación del negocio ni la validación jurídica. El cierre requiere el material y los accesos enumerados en la matriz, además de la aprobación de la vista previa por BMYGYM.

Veredicto visual final, `disposition: ship`:

| Hallazgo | Estado | Evidencia |
| --- | --- | --- |
| Etiquetas del footer | Resuelto | Las cuatro recapturas muestran etiquetas mayores y legibles, sin recortes ni alteración del equilibrio. |
| Regresiones del ajuste | Ninguna | Columnas desktop, apilado móvil y orden RTL conservados. |

La referencia vigente de `PRODUCT.md` se actualizó a siete idiomas; sus anotaciones históricas de octubre conservan el alcance de entonces. La vista previa final se sirve localmente en `http://127.0.0.1:3129`, con indexación deshabilitada.
