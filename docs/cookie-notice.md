# Aviso de cookies y consentimiento

## Configuración vigente — 8 de diciembre de 2026

El aviso ofrece dos elecciones con el mismo estilo: preferencias esenciales o permitir Google Analytics. La elección se guarda en `bmygym.cookie-consent.v2` con `{version: 2, dismissedAt, analytics}` durante 180 días. El registro antiguo de cierre no cuenta como consentimiento. La preferencia se sincroniza entre pestañas; si el almacenamiento está bloqueado, dura únicamente en memoria durante la página. Escape equivale a continuar solo con preferencias esenciales.

La etiqueta solicitada `GTM-T82N642P` se incluye como script asíncrono en el `<head>` del HTML inicial mediante `https://www.googletagmanager.com/gtm.js?id=GTM-T82N642P`. La biblioteca se descarga al abrir una página cuando `isIndexingEnabled` identifica producción aprobada; se omite por completo en desarrollo y en previews. La descarga ocurre antes de elegir en el aviso y contacta con Google, que recibe la información técnica normal de esa petición, como la dirección IP. Esta configuración no equivale al modo básico anterior, que bloqueaba cualquier carga de Google antes del consentimiento.

El contenedor publicado tiene como destino de Analytics `G-QNCNFY1QBB`. Antes de cargar la biblioteca se inicializan `dataLayer` y `gtag`, se fija el consentimiento denegado y se activa `ga-disable-G-QNCNFY1QBB`. La medición de ese destino y sus cookies permanecen deshabilitadas hasta aceptar expresamente la analítica. Se conserva una sola inicialización `gtag('js', new Date())`; el `gtag('config', …)` heredado para `G-5ZH4R52182`, que provocaba la carga de una segunda etiqueta, permanece retirado. El bloqueo `ga-disable` corresponde a ese destino concreto: añadir destinos o etiquetas al contenedor requiere revisar su consentimiento y repetir las pruebas con su biblioteca publicada.

Antes de inicializar la biblioteca, `gtag('set', …)` establece los parámetros globales de privacidad, la URL sin query ni fragmento, una referencia vacía y `send_page_view: false`. El consentimiento publicitario permanece denegado. El sitio emite una visita manual al aceptar la analítica y al volver a aceptarla después de revocar. La medición mejorada ya configurada en el contenedor gestiona las navegaciones mediante historial mientras la analítica está permitida; el sitio no añade visitas manuales a esos cambios de historial.

Los eventos propios de clic y solicitud se envían expresamente a `G-QNCNFY1QBB`. Incluyen `private_commission_click`, `contact_email_click`, `retreat_reservation_click`, `retreats_click`, `private_consultation_click` y `generate_lead`, este último únicamente tras respuesta satisfactoria de la API con `form_name` limitado a `private_commission`, `retreat` o `private_consultation`. Estos eventos propios no contienen nombres, correos ni contenido del formulario y usan URLs sin query ni fragmento. Los eventos automáticos de medición mejorada, sus URLs y sus referencias los gobierna la configuración de Google: sus parámetros de evento pueden prevalecer sobre los valores globales del sitio. No se afirma que todas las mediciones automáticas estén sometidas a esa misma limpieza de URLs.

Cookie Settings permite cambiar la decisión. La revocación activa `ga-disable-G-QNCNFY1QBB`, actualiza el consentimiento a `analytics_storage: denied`, retira los listeners de eventos propios y elimina las cookies `_ga`/`_ga_*` accesibles para el dominio. No borra mediciones que ya se hubieran recibido. El aviso y la política están adaptados a EN, DE, ES, FR, RU, IT y AR. La introducción usa por separado `bmygym.welcome.v1`, con la fecha de cierre durante 180 días.

La compilación, ESLint y las 48 pruebas automatizadas pasaron. La prueba local de producción ejecutó la biblioteca real de Google conservada en `artifacts/google-tag-live-container.js` e interceptó las peticiones de colección con HTTP 204 para no enviar visitas de ensayo a producción. Confirmó una carga del contenedor al abrir la página, sin colección ni cookies analíticas antes de aceptar o al rechazar; exactamente una visita al aceptar, por navegación, al volver atrás y al reaceptar; destino único `G-QNCNFY1QBB`, sin cargador heredado; bloqueo de colección y borrado de cookies tras revocar; un evento propio `generate_lead`; y ningún error JavaScript. La evidencia de esta secuencia se conserva en `artifacts/google-tag-destination-qa.json`. La medición automática del historial conserva query en determinadas URLs y referencias, conforme al límite descrito arriba.

La revisión detectó que el estado de consentimiento aún no leído durante la hidratación podía borrar una cookie `_ga` válida. El componente de medición ahora espera a que la preferencia esté resuelta antes de actuar; mientras tanto, el bloqueo del HEAD permanece activo. Tras corregirlo, se repitió satisfactoriamente la prueba amplia. Las pruebas adicionales de `artifacts/google-tag-head-edge-qa.json` confirmaron exactamente una visita al aceptar antes de terminar la descarga lenta de la biblioteca, y una visita con el mismo valor `_ga` tanto al recargar con consentimiento guardado como al cambiar de español a francés, sin errores JavaScript. La compilación con `ENABLE_INDEXING=false` y `VERCEL_ENV=preview`, servida en `http://127.0.0.1:3129/fr/founder`, mostró cero cargadores de Google, ningún bloque de inicialización de consentimiento y `noindex` activo. No se ha confirmado que el aviso del instalador de Google haya desaparecido; esa comprobación requiere observar el resultado en la cuenta.

Referencias: [instalación actual de Google](https://developers.google.com/tag-platform/gtagjs), [desactivar Analytics con `ga-disable`](https://developers.google.com/tag-platform/security/guides/privacy#turn_off_google_analytics), [comparación de modos de consentimiento](https://developers.google.com/tag-platform/security/concepts/consent-mode), [visitas automáticas y manuales](https://developers.google.com/analytics/devguides/collection/ga4/views), [precedencia de parámetros](https://developers.google.com/tag-platform/gtagjs/reference), [evento generate_lead](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead).

## Corrección del destino de Analytics — historial

La versión anterior descargaba la biblioteca únicamente después de aceptar, siguiendo el [modo básico de consentimiento](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic). El diagnóstico del sitio público obtuvo HTTP 200 para el contenedor, identificó su destino `G-QNCNFY1QBB` y observó una petición real `page_view` a `g/collect` con respuesta HTTP 204. La biblioteca pública consultada se conserva localmente en `artifacts/google-tag-live-container.js`. Esa evidencia confirma la transmisión observada en aquella versión, no la detección en la interfaz de instalación ni la recepción visible en los informes de la cuenta. El acceso de navegador a la cuenta no estuvo disponible.

## Comprobación previa del cambio de etiqueta — historial

Antes del diagnóstico con Google real, build y ESLint fueron correctos. La prueba de navegador usó medición de producción habilitada y todas las solicitudes externas interceptadas: ninguna carga antes de consentimiento ni al rechazar; una sola etiqueta asíncrona `GTM-T82N642P` en el HEAD al aceptar; una sola inicialización; navegación y conversiones propias conservadas; retirada de consentimiento y borrado de cookies GA comprobados; reaceptar no volvía a insertar la biblioteca. Esa prueba no envió eventos a Google ni comprobó la configuración interna del contenedor, por lo que no acreditaba la entrega al destino correcto ni descartaba duplicados generados por la biblioteca real. Evidencia local: `artifacts/google-tag-production-enabled-report.json`.

## Historial anterior

El contenido siguiente documenta la versión informativa anterior del 28 de octubre y queda sustituido por la configuración vigente descrita arriba.

Implementación local del 28 de octubre de 2026. La solución propia y ligera informa del estado actual de BMYGYM: sin analítica, publicidad ni seguimiento opcional. No incorpora CMP, servicios externos ni nuevas dependencias. Cerrar el aviso recuerda su cierre y no otorga consentimiento a seguimiento.

## Contrato de experiencia

- Aviso no modal, fijo en la parte inferior, con título, explicación, enlace a la política del idioma actual y botón “Entendido” en español. No bloquea la página ni encierra el foco.
- Disponible en inglés, alemán, francés, español y ruso. El pie conserva el enlace a la política y ofrece “Cookie Settings” —“Configuración de cookies” en español— para reabrir el aviso.
- La primera aparición no mueve el foco. Al reabrir desde el pie, el título recibe foco; cerrar con el botón o con Escape dentro del aviso devuelve el foco al control de reapertura o, en el cierre inicial, al contenido principal.
- La página reserva el espacio inferior ocupado por el aviso. La composición se apila en pantallas estrechas y admite desplazamiento vertical si falta altura. Utiliza los colores y la tipografía existentes.
- Sin JavaScript, la política sigue disponible mediante su enlace normal; el aviso interactivo requiere JavaScript.

## Almacenamiento y mantenimiento

`src/components/privacy/cookie-notice.tsx` contiene el proveedor y el botón de reapertura; los estilos están en los bloques de cookies de `src/app/globals.css`. El texto del aviso está en `cookieNotice` de los cinco diccionarios `src/i18n/*-common.json`; el pie y la política deben describir el mismo comportamiento.

El cierre escribe en `localStorage` la clave `bmygym.cookie-notice.v1` con el registro `{ "version": 1, "dismissedAt": <milisegundos Unix> }`. Es una única clave por origen, compartida entre los cinco idiomas. No se crean cookies de la aplicación ni datos en `sessionStorage` para este aviso.

La preferencia es válida durante menos de 180 días desde el cierre. Al volver, los registros vencidos, malformados, con otra versión o con fechas inválidas o futuras se eliminan y el aviso reaparece. El borrado del almacenamiento también lo restaura. Los eventos de almacenamiento sincronizan el estado entre pestañas. Si el navegador bloquea el almacenamiento o agota la cuota, el cierre funciona en memoria para la página actual y no persiste tras recargar.

Mantener sincronizadas clave, versión y validación si se cambia el contrato; actualizar también los cinco textos y la política. Repetir las comprobaciones de vigencia, cambio de idioma, teclado, pestañas y fallos de almacenamiento. Si se incorporan servicios opcionales, se necesitan controles para aceptar, rechazar y modificar preferencias antes de cargar esos servicios, además de actualizar la política. Este aviso informativo no cubre esa futura función.

## Evidencia local

ESLint, TypeScript, la compilación y las 22 pruebas Node existentes pasaron. La compilación se ejecutó con `CIRCLE_NODE_TOTAL=2` para usar un worker por el límite de memoria de esta máquina, sin modificar la configuración del repositorio. El recorrido de navegador contra `http://127.0.0.1:3104` cubrió cinco idiomas y cuatro anchos (320, 375, 768 y 1440 px), interacción, recarga, vigencia, registros inválidos, pestañas y fallos de almacenamiento. La política también se comprobó sin JavaScript. No se observaron errores JavaScript, cookies ni peticiones externas. El contraste del texto del aviso se midió en 5,14:1.

La revisión independiente cerró sin hallazgos materiales:

| Criterio del revisor | Resultado | Hallazgos |
| --- | --- | --- |
| THESIS | PASS | Ninguno |
| OWN-WORLD | PASS | Ninguno |
| STORY | PASS | Ninguno |
| FIRST VIEWPORT | PASS | Ninguno |
| FORM | PASS | Ninguno |

Recorrido: `artifacts/cookie-qa-2026-10-28.cjs`. Informe: `artifacts/cookies-2026-10-28/report.json`; capturas en el mismo directorio. Las evidencias son locales y `artifacts/` no se versiona. Véanse [Validación](validation.md) y la [lista de publicación](launch-checklist.md). La subida al repositorio se acredita por el historial de Git; el despliegue, el hosting definitivo y el cumplimiento legal no quedan acreditados por estas comprobaciones locales.
