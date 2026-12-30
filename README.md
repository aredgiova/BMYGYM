# BMYGYM

Sitio de presentación de BMYGYM como creador e integrador de entornos de longevidad a medida para residencias, superyates, hospitality y aviación privada. Combina sus propios Signature Concepts con productos premium seleccionados de fabricantes especializados y se dirige tanto a clientes particulares como a colaboradores profesionales.

La revisión del 8 de diciembre de 2026 conserva la identidad exclusiva, discreta, internacional y arquitectónica del sitio: incorpora la dirección profesional al footer, una propuesta Founder y la infraestructura del Journal. El inglés sigue siendo el idioma principal; la interfaz, los contenidos, las páginas informativas y los formularios están disponibles en siete idiomas, en este orden: EN · DE · ES · FR · RU · IT · AR. La versión árabe usa lectura de derecha a izquierda y fuentes árabes locales. El Private Longevity Blueprint se presenta como un servicio profesional independiente y remunerado, con tres etapas de desarrollo conceptual; su ejecución posterior requiere un acuerdo separado. AERO ONE conserva la selección visual aprobada y se identifica como un concepto en desarrollo, sin certificación ni disponibilidad comercial, sujeto a los requisitos aeronáuticos aplicables.

Private Commissions, BMYGYM Retreats y las solicitudes de consulta privada tienen recorridos de contacto separados. Las nuevas páginas de Retreats y consulta permiten solicitar información o coordinación de una reserva; no publican fechas, disponibilidad, precios ni confirmaciones automáticas de reserva.

El código se mantiene en [aredgiova/BMYGYM](https://github.com/aredgiova/BMYGYM), con `main` como rama de publicación. El historial de Git y el estado del despliegue permiten identificar qué revisión está publicada. El correo local permanece sin configurar y las pruebas automatizadas no comprueban entregas reales. Las instrucciones de despliegue de este documento describen la configuración que debe comprobarse al publicar; no acreditan por sí solas el estado actual del hosting. Los cambios, pendientes y comprobaciones se documentan en [Ajustes de transparencia](docs/ajustes-transparencia-2026-12-08.md); el alcance del árabe, en [Implementación árabe](docs/arabic-implementation-2026-11-18.md).

## Desarrollo local

Requiere Node.js 22.x y npm. Desde la raíz del proyecto:

```powershell
npm install
Copy-Item .env.example .env.local
```

En `.env.local`, establecer `SITE_URL=http://localhost:3000` y mantener `ENABLE_INDEXING=false`. Después:

```powershell
npm run dev
```

Abrir [localhost:3000](http://localhost:3000). El sitio puede visualizarse sin credenciales de correo; en ese caso, el formulario comunica que el envío no está disponible y ofrece el contacto directo.

| Comando             | Uso                                                                      |
| ------------------- | ------------------------------------------------------------------------ |
| `npm install`       | Instalar las dependencias del proyecto                                   |
| `npm run dev`       | Iniciar el servidor de desarrollo                                        |
| `npm run lint`      | Comprobar las reglas de ESLint, sin advertencias permitidas              |
| `npm run typecheck` | Generar tipos de rutas y comprobar TypeScript                            |
| `npm test`          | Ejecutar las pruebas de consultas, reservas, API, correo simulado, localización, publicación editorial, sitemap y datos estructurados |
| `npm run build`     | Crear la compilación de producción                                       |
| `npm start`         | Servir una compilación de producción ya creada                           |

En integración continua, usar `npm ci` con el archivo de bloqueo versionado. Las pruebas automatizadas no envían correos reales. La compilación, revisión visual y prueba real de entrega deben verificarse por separado; esta documentación no acredita su aprobación.

## Arquitectura

- Next.js con App Router y ejecución Node.js; React para la interfaz.
- TypeScript con `strict: true` y alias `@/` para `src/`.
- Tailwind CSS y estilos globales para el sistema visual y la adaptación a distintos tamaños de pantalla.
- Componentes de servidor por defecto, con componentes de cliente para navegación móvil, selector de idioma, presentación de bienvenida, consentimiento de analítica y formularios.
- Páginas bajo `src/app/[locale]/`; `src/proxy.ts` sirve el inglés en URLs sin prefijo. Los otros idiomas usan `/de`, `/es`, `/fr`, `/ru`, `/it` y `/ar`, sin cambiar automáticamente el idioma del visitante.
- Diccionarios tipados `src/i18n/{idioma}-home.json`, `{idioma}-common.json`, `{idioma}-booking.json` y `{idioma}-editorial.json`. `dictionaries.ts` carga el contenido principal; `common.ts` proporciona mensajes de API; `booking.ts` proporciona los textos de solicitudes de Retreats y consultas privadas; `editorial.ts` carga Founder y Journal; `config.ts` define idiomas y rutas.
- `src/config/business.ts` centraliza la identidad pública y los perfiles personales de LinkedIn y XING. `structured-data.ts` enlaza las entidades y las páginas por identificadores estables. `src/content/founder.ts` controla la aprobación de Founder y `src/content/journal.ts` conserva los artículos y sus estados por idioma.
- Sharp para la optimización de imágenes. Las imágenes conceptuales se entregan desde `public/images/`; Bodoni Moda y Manrope se sirven localmente desde `public/fonts/`.
- La API de Resend se invoca con `fetch` del servidor; las claves y la configuración de correo permanecen privadas.

Las dependencias de aplicación se limitan a Next.js, React, React DOM y Sharp. TypeScript, ESLint, Tailwind y PostCSS cubren desarrollo, validación y estilos. Esta fase no necesita PostgreSQL, Prisma, autenticación ni un servidor independiente: las consultas se envían por correo y no se guardan en una base de datos de la aplicación.

```text
src/app/[locale]/        Inicio, páginas informativas y metadatos por idioma
src/app/api/             Endpoints de salud y consultas
src/proxy.ts             Resolución de las URLs sin prefijo al inglés
src/components/          Navegación, pie, composición legal y elementos compartidos
src/features/home/       Secciones de la página principal
src/features/enquiry/    Sección y formulario de consulta
src/features/booking/    Páginas y solicitudes de Retreats y consultas privadas
src/features/editorial/  Founder, índice Journal, artículos y metadatos editoriales
src/content/             Control de aprobación Founder y colección editorial Journal
src/config/              Configuración pública del sitio e indexación
src/i18n/                Diccionarios, tipos, idioma y enlaces localizados
src/services/            Integración privada con el proveedor de correo
src/validations/         Validación de las consultas
public/images/           Imágenes optimizadas del proyecto
public/fonts/            Fuentes locales y licencias
tests/                   Pruebas de validación, API, correo simulado e idiomas
docs/                    Guías de configuración, recursos y publicación
```

## Rutas

| Ruta                   | Contenido                                                             |
| ---------------------- | --------------------------------------------------------------------- |
| `/`                    | Inicio, filosofía, entornos, Blueprint, proceso, conceptos y consulta |
| `/de`, `/es`, `/fr`, `/ru`, `/it`, `/ar` | La misma experiencia en alemán, español, francés, ruso, italiano y árabe |
| `/retreats`             | BMYGYM Retreats y solicitud de información o reserva                  |
| `/architectural-partnerships` | Colaboración con AKP Architekten Kauschke + Partner, enlazada desde `/#architectural-partnership` |
| `/private-consultation` | Solicitud de consulta privada, pendiente de coordinación             |
| `/founder`              | Propuesta factual sobre Bojana Pesic, pendiente de aprobación y con `noindex` |
| `/journal`              | Índice editorial; estado vacío hasta disponer de artículos aprobados |
| `/journal/[slug]`       | Artículo con traducción publicada; las versiones no publicadas devuelven 404 |
| `/legal`               | Aviso legal y datos profesionales de Bojana Pesic                     |
| `/privacy`             | Política de privacidad y tratamiento de consultas                    |
| `/cookies`             | Política de cookies y funcionamiento actual                          |
| `/accessibility`       | Declaración de accesibilidad y canal de contacto                     |
| `GET /api/health`      | Estado básico del servidor; no comprueba la entrega de correo         |
| `POST /api/v1/contact` | Validación de la consulta y envío mediante Resend                     |

Las páginas auxiliares tienen equivalentes en los otros seis idiomas, por ejemplo `/de/privacy`, `/ru/legal`, `/es/retreats`, `/ar/private-consultation`, `/es/founder` o `/it/journal`. Las URLs públicas del inglés permanecen sin `/en`; este segmento se usa para resolver las rutas internas. La navegación ofrece los siete idiomas y conserva la página, la consulta y el ancla al cambiar de idioma. En un artículo, una traducción ausente o en borrador conduce al índice Journal del idioma elegido.

Next.js también genera `robots.txt` y `sitemap.xml` según la configuración del sitio. Los metadatos incluyen idioma, URL canónica y alternativas lingüísticas. Con indexación habilitada, el sitemap incorpora inicio, Architectural Partnerships, Retreats, consultas privadas y Journal en los siete idiomas. Founder solo se incorpora tras su aprobación y cada artículo, únicamente en sus traducciones publicadas. Las cuatro páginas legales permanecen excluidas de indexación en sus metadatos. Las previews conservan el sitemap vacío y `noindex`.

## Founder y publicación editorial

Founder incorpora la introducción y las cinco titulaciones facilitadas por Bojana, sus perfiles de LinkedIn y XING y el retrato existente. `founderContentApproved = false` mantiene las siete páginas accesibles para revisión, con `noindex` y fuera del sitemap. La aprobación de textos y fotografía por la titular debe preceder al cambio de ese indicador.

El Journal está preparado para artículos reales en `src/content/journal.ts`; su colección está vacía intencionalmente. No hay CMS, programación automática ni artículos de muestra publicados. La cadencia mensual depende de recibir material, imágenes, traducciones y aprobación editorial.

Cada artículo declara identificador, slug, categoría, autora, fecha de publicación, imagen local y traducciones con título, descripción, texto alternativo y cuerpo. El artículo y cada traducción tienen estado `draft` o `published`. El filtro de publicación exige datos completos, fecha válida, imagen y al menos un párrafo; solo las traducciones publicadas aparecen en las rutas, el índice, las alternativas lingüísticas y el sitemap. Las plantillas muestran autoría enlazada a Founder, fechas y contenido visible, y generan metadatos sociales y JSON-LD `Article` coherentes con esos datos. El proceso de publicación y sus límites se detallan en [Ajustes de transparencia](docs/ajustes-transparencia-2026-12-08.md).

## Variables de entorno

| Variable             | Configuración                                                                                                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`           | URL pública del entorno. En desarrollo: `http://localhost:3000`. Se utiliza para el origen permitido del formulario y las URLs del sitio. |
| `ENABLE_INDEXING`    | `false` durante la revisión. Cambiar a `true` únicamente al aprobar producción; desarrollo y las previews de Vercel siguen excluidos.     |
| `GOOGLE_SITE_VERIFICATION` | Token opcional de verificación HTML facilitado por Google Search Console. Vacío hasta disponer del token real; añadirlo no acredita por sí solo la verificación de propiedad. |
| `RESEND_API_KEY`     | Clave privada del servicio de envío.                                                                                                      |
| `ENQUIRY_FROM_EMAIL` | Dirección remitente de un dominio verificado en Resend.                                                                                   |
| `ENQUIRY_TO_EMAIL`   | Bandeja que recibe las consultas; por defecto, `hello@bmygym.com`.                                                                        |

Guardar valores locales en `.env.local` y los de producción en las variables del proveedor de hosting. No usar el prefijo `NEXT_PUBLIC_` para credenciales ni incluir secretos en Git. Reiniciar el servidor después de cambiar la configuración.

El formulario de Private Commissions requiere nombre completo, correo electrónico, categoría, ubicación, fase y descripción breve del proyecto, además de confirmar la lectura de la política de privacidad. Empresa u organización y plazo previsto son opcionales; no solicita presupuesto. Las categorías son residencia privada, hospitalidad de lujo, superyate, aviación privada y colaboración profesional. Las fases son concepto, planificación, desarrollo, reforma y otra.

Los formularios independientes de Retreats y consulta privada requieren nombre, correo electrónico, mensaje y confirmación de lectura de la política de privacidad; las fechas o el plazo preferidos son opcionales. La API distingue los tres tipos de solicitud y los identifica en el correo enviado al negocio. Una solicitud de reserva no confirma una fecha ni una plaza.

Todos los formularios validan en el idioma elegido y utilizan errores accesibles con foco en el primer campo que requiere corrección. La primera capa de privacidad identifica a Bojana Pesic/BMYGYM, la finalidad de responder a la solicitud y el correo para ejercer derechos, junto al enlace a la política y su reconocimiento de lectura. La API valida de nuevo los datos y el origen, limita el cuerpo a 40 KiB y utiliza un campo trampa contra automatización básica. La respuesta de éxito requiere aceptación por el proveedor; la recepción efectiva se comprueba en la bandeja y en Resend. El entorno local actual no dispone de configuración de correo y las pruebas usan respuestas simuladas, sin envíos reales. El contrato, los mensajes y la configuración completa están en [Configuración de consultas](docs/contact-setup.md).

## Consentimiento, bienvenida y medición

El aviso permite aceptar Google Analytics o continuar solo con preferencias esenciales, y guarda la elección durante 180 días en `localStorage` con la clave `bmygym.cookie-consent.v2`. Cookie Settings, en el pie de página, permite cambiar o retirar el consentimiento. La presentación de bienvenida conserva su composición y recuerda su cierre durante 180 días mediante `bmygym.welcome.v1`.

La integración de la etiqueta de Google `GTM-T82N642P` incluye el cargador asíncrono `https://www.googletagmanager.com/gtm.js?id=GTM-T82N642P` en el `<head>` del HTML inicial. La biblioteca se descarga al abrir una página de producción, antes de elegir en el aviso de cookies. Esa descarga contacta con Google y le comunica la información técnica normal de la petición, como la dirección IP; no debe describirse como ausencia de contacto con Google antes del consentimiento. Solo se incluye cuando `isIndexingEnabled=true`: requiere `ENABLE_INDEXING=true`, ejecución de producción y, en Vercel, entorno Production. Se omite por completo en desarrollo y en previews de Vercel.

El destino publicado de Analytics es `G-QNCNFY1QBB`. Antes del cargador se inicializan `dataLayer` y `gtag`, se establece el consentimiento denegado y se activa `ga-disable-G-QNCNFY1QBB`. La medición de ese destino y sus cookies permanecen deshabilitadas hasta aceptar expresamente la analítica; el consentimiento publicitario continúa denegado. Los parámetros globales de privacidad, ubicación y referencia se fijan mediante `gtag('set', …)`, incluido `send_page_view: false`, y se conserva una sola inicialización `gtag('js', new Date())`. La configuración heredada de `G-5ZH4R52182`, que cargaba una segunda etiqueta, permanece retirada. El bloqueo `ga-disable` corresponde a ese destino concreto: añadir destinos o etiquetas al contenedor requiere revisar su consentimiento y repetir las pruebas.

El sitio envía una visita manual al aceptar la analítica y al volver a aceptarla tras revocar. La medición mejorada del contenedor gestiona los cambios del historial mientras la analítica está permitida. Los eventos propios de contacto y solicitudes confirmadas se dirigen expresamente a `G-QNCNFY1QBB`, omiten query y fragmento en la URL y no incluyen nombres, correos ni contenido de formularios. Los eventos automáticos, sus URLs y sus referencias dependen de la configuración de medición mejorada en Google; los parámetros globales del sitio no garantizan que estos eventos omitan query o fragmento. La revocación activa `ga-disable-G-QNCNFY1QBB`, deniega el consentimiento analítico, retira los listeners propios y elimina las cookies de Analytics accesibles para el sitio.

La compilación, ESLint y las 48 pruebas automatizadas pasaron. La prueba local con la biblioteca real de Google confirmó una carga inicial del contenedor, sin colección ni cookies analíticas antes de aceptar o al rechazar; una visita al aceptar, por navegación, al volver atrás y al reaceptar; bloqueo y borrado de cookies tras revocar; y un evento propio `generate_lead` dirigido al destino correcto. Las peticiones de colección se interceptaron para no enviar visitas de ensayo a producción. Las pruebas adicionales confirmaron una visita al aceptar antes de terminar una descarga lenta, y una visita con el mismo valor `_ga` tanto al recargar como al cambiar de español a francés, sin errores JavaScript. La compilación de preview omite el cargador y el bloque de inicialización de consentimiento y conserva `noindex`. La presencia del cargador en el HTML no acredita por sí sola que el aviso del instalador de Google se haya resuelto: falta comprobar esa interfaz en la cuenta.

Como historial, el diagnóstico público de la versión anterior —que descargaba la biblioteca únicamente después de aceptar— observó una petición real `page_view` al destino `G-QNCNFY1QBB` con HTTP 204. Esto acreditó aquella transmisión, no la recepción visible en los informes de la cuenta. El alcance, la evidencia y la [referencia oficial de `ga-disable`](https://developers.google.com/tag-platform/security/guides/privacy#turn_off_google_analytics) se detallan en [Consentimiento de cookies](docs/cookie-notice.md).

El soporte del token `GOOGLE_SITE_VERIFICATION` está preparado, pero esta revisión no verifica la propiedad en Search Console ni confirma la indexación o la recepción de eventos en la cuenta de Analytics. El comportamiento del aviso se documenta en [Consentimiento de cookies](docs/cookie-notice.md); las comprobaciones locales, en [Validación](docs/validation.md).

La [revisión SEO del 24 de noviembre de 2026](docs/seo-search-console.md) conserva el diagnóstico inicial de bloqueo de indexación. La [revisión pública del 8 de diciembre](docs/revision-legal-identidad-2026-12-08.md) registra un estado posterior: robots sin bloqueo global y sitemap publicado con 21 URLs comerciales. Esto no acredita la indexación efectiva ni los permisos de la titular en Search Console.

El código local actual incorpora un grafo compartido con `Organization`, `Person`, `PostalAddress`, `ContactPoint` y `WebSite`, enlazado a los datos específicos de cada `WebPage`, `ProfilePage`, `CollectionPage` y futuro `Article` publicado. Los enlaces de LinkedIn y XING se declaran en `Person.sameAs` sin parámetros de seguimiento. Los datos estructurados no acreditan por sí solos una presencia en Google Maps ni resultados enriquecidos.

## Preparar la publicación

1. Comprobar la conexión del repositorio [aredgiova/BMYGYM](https://github.com/aredgiova/BMYGYM) con el hosting y la rama configurada para producción. El workflow incluido comprueba lint, TypeScript, pruebas y compilación en cada push a `main` y en los pull requests.
2. Si el destino es Vercel, revisar la configuración existente o configurar un proyecto de revisión con estos valores:

   | Opción | Valor |
   | --- | --- |
   | Framework Preset | Next.js |
   | Root Directory | Raíz del repositorio (`.`) |
   | Node.js Version | 22.x |
   | Install Command | `npm ci` |
   | Build Command | `npm run build` |
   | Output Directory | Valor predeterminado de Next.js |
   | Production Branch | `main` |

3. Configurar las variables por entorno. `SITE_URL` define el dominio canónico; la API también admite el origen exacto de `VERCEL_URL` cuando Vercel identifica el entorno como preview. Para otros hosts de revisión, usar su origen concreto en `SITE_URL`.
4. Revisar la preview en escritorio y móvil en los siete idiomas. Verificar navegación, selector, bienvenida, consentimiento, los tres formularios, footer, Founder, Journal, páginas auxiliares y estados de error. Las pruebas simuladas no acreditan una entrega real de correo.
5. Completar la [lista de publicación](docs/launch-checklist.md), verificar el dominio y sus redirecciones, y obtener la aprobación final antes de publicar esta revisión.

Una conexión de hosting puede desplegar automáticamente al actualizar su rama configurada; comprobar este comportamiento antes de subir cambios. Mantener `ENABLE_INDEXING=false` en entornos de revisión. No se necesita `vercel.json` ni un servidor adicional para esta arquitectura.

## Contenido pendiente de aprobación

Las cuatro páginas legales conservan los textos facilitados por BMYGYM, la titular Bojana Pesic y la dirección profesional de Avda. Primado Reig 129, Entlo. D, 46020 Valencia, España. Esta dirección aparece también en el footer junto a las consultas privadas y la atención con cita. No se presenta como un gimnasio o showroom abierto al público. La revisión de diciembre amplía la primera capa de privacidad de los formularios y retira frases obsoletas de las siete políticas de cookies. Las consultas se envían mediante Resend cuando está configurado y no se guardan en una base de datos de la aplicación. Faltan el NIF real, la validación de los tratamientos y proveedores efectivos y la aprobación editorial final de BMYGYM antes de publicar.

Se conservan ORVÉA, LUMERA, AERO ONE y las selecciones visuales aprobadas. Founder espera la aprobación final y Journal espera el primer artículo real. La experiencia inmersiva y Private Longevity Circle siguen pendientes de una fase específica. Programas, precios, Stripe, Linktree y Come With a Friend mantienen su aplazamiento; no se ha creado un recorrido de pago o membresía. Los materiales y accesos necesarios para cerrar la revisión figuran en [Revisión de identidad y privacidad](docs/revision-legal-identidad-2026-12-08.md).

Las imágenes son visualizaciones conceptuales, sin afirmaciones de instalaciones realizadas, productos fabricados o certificación aeronáutica. Su procedencia, tamaños y licencias tipográficas están en el [manifiesto de recursos](docs/asset-manifest.md).
