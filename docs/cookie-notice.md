# Aviso de cookies y consentimiento

## Configuración vigente — 8 de diciembre de 2026

El aviso ofrece dos elecciones con el mismo estilo: preferencias esenciales o permitir Google Analytics. La elección se guarda en `bmygym.cookie-consent.v2` con `{version: 2, dismissedAt, analytics}` durante 180 días. El registro antiguo de cierre no cuenta como consentimiento. La preferencia se sincroniza entre pestañas; si el almacenamiento está bloqueado, dura únicamente en memoria durante la página. Escape equivale a continuar solo con preferencias esenciales.

La etiqueta solicitada `GTM-T82N642P` se inserta como script asíncrono en el `<head>` mediante `https://www.googletagmanager.com/gtm.js?id=GTM-T82N642P`, tras aceptar y cuando `isIndexingEnabled` identifica producción aprobada; nunca en desarrollo ni en previews. El contenedor publicado tiene como destino de Analytics `G-QNCNFY1QBB`. Se conserva una sola inicialización `dataLayer` / `gtag('js', new Date())` y se retira el `gtag('config', …)` heredado para `G-5ZH4R52182`, que provocaba la carga de una segunda etiqueta.

Antes de inicializar la biblioteca, `gtag('set', …)` establece los parámetros globales de privacidad, la URL sin query ni fragmento y una referencia vacía. El consentimiento publicitario permanece denegado. La medición mejorada ya configurada en el contenedor gestiona las visitas iniciales y las navegaciones mediante historial; se retiran los `page_view` manuales correspondientes para evitar duplicados. Solo se emite un `page_view` manual cuando el visitante vuelve a aceptar tras revocar, con la biblioteca ya inicializada.

Los eventos propios de clic y solicitud se envían expresamente a `G-QNCNFY1QBB`. Incluyen `private_commission_click`, `contact_email_click`, `retreat_reservation_click`, `retreats_click`, `private_consultation_click` y `generate_lead`, este último únicamente tras respuesta satisfactoria de la API con `form_name` limitado a `private_commission`, `retreat` o `private_consultation`. Estos eventos propios no contienen nombres, correos ni contenido del formulario y usan URLs sin query ni fragmento. Los eventos automáticos de medición mejorada, sus URLs y sus referencias los gobierna la configuración de Google: sus parámetros de evento pueden prevalecer sobre los valores globales del sitio. No se afirma que todas las mediciones automáticas estén sometidas a esa misma limpieza de URLs.

Cookie Settings permite cambiar la decisión. La revocación activa `ga-disable-G-QNCNFY1QBB`, actualiza el consentimiento a `analytics_storage: denied`, retira los listeners de eventos propios y elimina las cookies `_ga`/`_ga_*` accesibles para el dominio. No borra mediciones que ya se hubieran recibido. El aviso y la política están adaptados a EN, DE, ES, FR, RU, IT y AR. La introducción usa por separado `bmygym.welcome.v1`, con la fecha de cierre durante 180 días.

El diagnóstico del sitio público obtuvo HTTP 200 para el contenedor, identificó su destino `G-QNCNFY1QBB` y observó una petición real `page_view` a `g/collect` con respuesta HTTP 204. La biblioteca pública consultada se conserva localmente en `artifacts/google-tag-live-container.js`. Esa evidencia confirma la transmisión observada, no la detección en la interfaz de instalación ni la recepción visible en los informes de la cuenta. El acceso de navegador a la cuenta no estuvo disponible.

La corrección pasó build y ESLint. La prueba contra una compilación local de producción ejecutó esa biblioteca real descargada de Google e interceptó las peticiones de colección con respuesta HTTP 204 para no enviar visitas de ensayo a producción. Confirmó ausencia de solicitudes a Google antes de aceptar y al rechazar; una sola biblioteca del contenedor, sin el cargador heredado; exactamente una visita inicial, una por navegación y una al volver atrás; todas las mediciones dirigidas a `G-QNCNFY1QBB`; ausencia de colección tras revocar y borrado de cookies analíticas; una visita al volver a aceptar sin cargar otra biblioteca; y ningún error JavaScript. El informe `artifacts/google-tag-destination-qa.json` conserva las peticiones y comprobaciones. También muestra que la medición automática del historial conserva query en determinadas URLs y referencias, conforme al límite descrito arriba.

Referencias: [instalación actual de Google](https://developers.google.com/tag-platform/gtagjs), [consentimiento básico](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [visitas automáticas y manuales](https://developers.google.com/analytics/devguides/collection/ga4/views), [precedencia de parámetros](https://developers.google.com/tag-platform/gtagjs/reference), [evento generate_lead](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead).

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
