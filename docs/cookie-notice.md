# Aviso de cookies y consentimiento

## Configuración vigente — 8 de diciembre de 2026

El aviso ofrece dos elecciones con el mismo estilo: preferencias esenciales o permitir Google Analytics. La elección se guarda en `bmygym.cookie-consent.v2` con `{version: 2, dismissedAt, analytics}` durante 180 días. El registro antiguo de cierre no cuenta como consentimiento. La preferencia se sincroniza entre pestañas; si el almacenamiento está bloqueado, dura únicamente en memoria durante la página. Escape equivale a continuar solo con preferencias esenciales.

La etiqueta solicitada `GTM-T82N642P` se inserta como script asíncrono en el `<head>` mediante `https://www.googletagmanager.com/gtm.js?id=GTM-T82N642P`, tras aceptar y cuando `isIndexingEnabled` identifica producción aprobada; nunca en desarrollo ni en previews. Sustituye al cargador directo anterior, conserva una sola inicialización `dataLayer` / `gtag('js', new Date())` y mantiene la configuración compatible del destino existente `G-5ZH4R52182`. Se deshabilitan funciones publicitarias. Se miden `private_commission_click`, `contact_email_click` y `generate_lead`, este último únicamente tras respuesta satisfactoria de la API con `form_name` limitado a `private_commission`, `retreat` o `private_consultation`. No se añaden al evento datos personales ni contenido del formulario. Las URLs propias de eventos omiten query y fragmento.

Cookie Settings permite cambiar la decisión. La revocación activa `ga-disable-G-5ZH4R52182`, actualiza el consentimiento, retira los listeners de eventos propios y elimina las cookies `_ga`/`_ga_*` accesibles para el dominio. No borra mediciones que ya se hubieran recibido. El aviso y la política están adaptados a EN, DE, ES, FR, RU e IT. La introducción usa por separado `bmygym.welcome.v1`, con la fecha de cierre durante 180 días.

El comportamiento anterior se documenta en [Validación](validation.md). La configuración interna de la nueva etiqueta, sus destinos, la recepción de eventos y la medición mejorada deben revisarse en Tag Assistant y en la cuenta de Google antes del lanzamiento. Una sola biblioteca en el sitio no descarta que el contenedor configure eventos duplicados. Referencias: [instalación actual de Google](https://developers.google.com/tag-platform/gtagjs), [consentimiento básico de Google](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic), [evento generate_lead](https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead).

Comprobación local del cambio de etiqueta: build y ESLint correctos. Prueba de navegador con medición de producción habilitada y todas las solicitudes externas interceptadas: ninguna carga antes de consentimiento ni al rechazar; una sola etiqueta asíncrona `GTM-T82N642P` en el HEAD al aceptar; una sola inicialización; navegación y conversiones propias conservadas; retirada de consentimiento y borrado de cookies GA comprobados; reaceptar no vuelve a insertar la biblioteca. No se enviaron eventos a Google ni se comprobó la configuración interna del contenedor. Evidencia local: `artifacts/google-tag-production-enabled-report.json`.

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
