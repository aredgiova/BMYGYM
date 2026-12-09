# Revisión de identidad, privacidad y tareas anteriores — 8 de diciembre de 2026

Esta revisión contrasta el listado recibido, el código existente, los documentos del proyecto, correos de Bojana y la web publicada. El criterio es conservar la identidad exclusiva, discreta, internacional y arquitectónica de BMYGYM y hacer verificables su titular, ubicación y actividad. Una revisión técnica de contenido no certifica el cumplimiento jurídico ni sustituye la validación de los datos empresariales por la titular.

## Fuentes y alcance

Se leyeron los mensajes pertinentes de Gmail mediante el conector, sin enviar mensajes ni modificar los perfiles externos. Se consultó el correo consolidado del 6 de diciembre y las instrucciones de octubre y noviembre que afectan a la versión actual. No se dispone de un conector de WhatsApp; su historial no se ha revisado y no se presume que coincida con los correos.

Antecedentes técnicos relevantes: las instrucciones de octubre establecieron la identidad visual y los documentos legales; las de noviembre definieron conceptos, imágenes, vídeo silencioso, idiomas y formularios. La revisión de diciembre añade transparencia empresarial, Founder y la infraestructura de Journal. La evidencia detallada de correspondencia se conserva únicamente en archivos locales excluidos de Git; este informe público omite direcciones personales, enlaces de buzón, asuntos e identificadores de mensajes.

La petición actual de página Founder amplía la instrucción anterior de mantener únicamente una presentación breve. La petición actual de Journal adelanta su infraestructura, pero la autora conserva la preparación y aprobación de textos e imágenes. Los aplazamientos explícitos de pagos y membresía siguen vigentes mientras no exista una instrucción posterior que los cambie.

## Documentos legales e identidad

Las siete versiones contienen Legal Notice, Privacy Policy, Cookie Policy y Accessibility Statement. Los cuatro documentos se renderizan como HTML, comparten estructura y navegación, e identifican a Bojana Pesic y BMYGYM con la misma dirección y correo. El árabe conserva los datos latinos dentro de aisladores bidireccionales. No se encontró NIF en el código, documentos del proyecto ni en la búsqueda relevante de correo. La dirección suministrada es profesional; no se debe describir como gimnasio, showroom o establecimiento abierto sin cita.

| Elemento | Estado | Acción |
| --- | --- | --- |
| Titular | Presente y coherente | Bojana Pesic, bajo el nombre comercial BMYGYM. Confirmar con la titular que esta es su identificación legal completa. |
| Dirección | Presente en los legales | Avda. Primado Reig 129, Entlo. D, 46020 Valencia, España. La incorporación al footer es el ajuste actual. |
| Correo | Presente y coherente | `hello@bmygym.com`; conservar enlace `mailto:`. |
| NIF | Información pendiente | Solicitar a la titular el NIF que corresponda e incorporarlo al aviso legal en las siete versiones, sin inventarlo ni publicar un marcador provisional. |
| Datos registrales o profesionales | Aplicabilidad por validar | Confirmar si la actividad concreta requiere inscripción, autorización o identificación profesional. La formación en psicología no acredita por sí sola que el sitio preste una profesión sanitaria regulada. |
| Textos sobre conceptos | Presentes | Se conservan las advertencias de visualización conceptual y de ausencia de certificación/disponibilidad de AERO ONE. |

El artículo 10 de la LSSI incluye nombre, domicilio, contacto e identificación fiscal del prestador, además de datos registrales o profesionales cuando correspondan. El NIF constituye por tanto un dato pendiente material para cerrar esta revisión, dada la actividad empresarial en España descrita por la titular. [BOE, Ley 34/2002, artículo 10](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10).

## Privacidad, formularios y correo

La política existente identifica responsable, tipos de datos, fines, bases jurídicas, proveedores, transferencias, conservación y derechos. Describe los tres formularios, menciona Resend y aclara que no existe una base de datos de consultas en la aplicación. El código valida los datos en el cliente y en el servidor, limita el cuerpo a 40 KiB, exige el origen permitido y utiliza un campo trampa. El servicio de envío evita registrar credenciales y contenido personal; la aceptación por Resend no acredita entrega a la bandeja de destino.

Revisión pendiente de la operación real:

- Concretar los plazos o criterios de conservación de consultas y correos, quién accede a ellos y cómo se suprimen.
- Confirmar los proveedores realmente contratados de hosting, correo y analítica, sus contratos de tratamiento, localizaciones y garantías de transferencias. No afirmar que existe una garantía contractual concreta sin comprobarla.
- Vincular cada finalidad con la base jurídica efectivamente utilizada. La política enumera varias; el reconocimiento de lectura del formulario no debe confundirse con consentimiento de marketing.
- Comprobar en la cuenta real Resend el remitente, destinatario, dominio y entrega final. No se enviaron consultas ni correos durante esta revisión.
- Revisar la protección distribuida contra abuso del hosting. El código de formulario no implementa un límite distribuido por sí solo.

Se amplió la primera capa de los formularios: junto al enlace a privacidad, se identifican Bojana Pesic/BMYGYM, la finalidad de responder a la solicitud y la posibilidad de ejercer derechos por correo. En la versión previa solo figuraban el reconocimiento de lectura y la finalidad. `FormPrivacySummary` se incorpora en ambos componentes de formulario con traducciones `dataNotice` en los siete idiomas. El artículo 11 de la LOPDGDD permite información por capas e identifica esos datos mínimos. [BOE, Ley Orgánica 3/2018, artículo 11](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a1-3).

El resumen conserva la política existente y el reconocimiento de lectura. No añade bases jurídicas, destinatarios ni garantías no comprobados. La revisión jurídica y la comprobación de la operación real continúan pendientes.

## Cookies y analítica

El código existente ofrece dos acciones con la misma clase visual: solo preferencias esenciales o permitir analítica. Google Analytics `G-5ZH4R52182` se inserta únicamente tras aceptación y cuando la configuración habilita la producción. Rechazar o pulsar Escape no concede consentimiento. La preferencia se guarda 180 días, sincroniza pestañas y puede reabrirse desde el footer. La retirada desactiva mediciones posteriores y elimina las cookies `_ga` y `_ga_*` accesibles desde el sitio; no borra datos ya recibidos por Google.

Las siete políticas describen ese comportamiento, pero conservaban dos frases del documento original que trataban la analítica como una posible incorporación futura. Se suprimieron el primer párrafo de «Uso de cookies» y el párrafo condicional sobre proporcionar controles futuros dentro de «Preferencias». Se conserva la explicación específica ya existente de Google Analytics, el rechazo y la retirada. La fecha se actualizó al 8 de diciembre de 2026 en los siete idiomas sin atribuir una validación jurídica nueva.

Se corrigió una inconsistencia técnica en `src/components/privacy/analytics.tsx`: los clics a Retreats y Private Consultation reconocían seis prefijos, pero no `ar`. Ambos patrones ahora incluyen árabe. Una comprobación directa de los patrones reconoce 32 variantes (rutas con y sin barra final, siete idiomas y ruta inglesa principal) y rechaza un prefijo ajeno. Se preservan los controles de consentimiento.

Pendiente de completar con evidencia del entorno y la cuenta: inventario de cookies realmente instaladas, proveedor, finalidad, duración y transferencias. Los 180 días de la elección local **no son la duración acreditada de las cookies de Analytics**. No se debe copiar una duración predeterminada del proveedor sin contrastarla con su configuración. Conviene comprobar en navegador la ausencia de solicitudes de analítica antes del consentimiento, la aceptación, el rechazo, la retirada y una sesión posterior.

La guía AEPD exige información clara sobre finalidades y terceros, conservación, consentimiento previo cuando procede, rechazo accesible y retirada. La existencia de botones por sí sola no acredita la configuración real de todos los servicios. [AEPD, Guía sobre el uso de las cookies, mayo de 2024](https://www.aepd.es/guias/guia-cookies.pdf).

## Estado público e historial de Search Console

Comprobación pública realizada el 8 de diciembre de 2026, aproximadamente a las 19:03–19:10 de Bogotá, mediante solicitudes de lectura al dominio; no se modificaron hosting ni DNS.

| Comprobación | Resultado actual |
| --- | --- |
| Dominio `https://www.bmygym.com/` | HTTP 200, servido por Vercel. |
| Robots | `Allow: /`, `Disallow: /api/` y declaración del sitemap. No existe bloqueo global en el archivo publicado. |
| Sitemap | 21 URLs: inicio, Retreats y Private Consultation por siete idiomas; alternativas de los siete idiomas más `x-default`. |
| Páginas comerciales | 21/21 responden HTTP 200 con `index, follow`, título, descripción, canonical e idioma HTML. |
| Documentos legales | 28/28 responden HTTP 200 con título, descripción y canonical; `noindex, nofollow`, conforme al criterio previo del proyecto. |
| Árabe | Las siete páginas comprobadas tienen `lang="ar" dir="rtl"`; los otros idiomas declaran `ltr`. |
| JSON-LD previo | Presente en las portadas; las páginas de servicios publicadas no lo incluían. La ampliación forma parte del trabajo actual. |

La evidencia histórica de Search Console incluye verificación, impresiones y avisos de exclusión o redirección. No sustituye la comprobación actual de propietarios, permisos, URLs afectadas ni del informe de rendimiento autenticado. Los identificadores y enlaces privados de esa evidencia quedan fuera del repositorio público.

Pendiente: acceso autenticado a la propiedad correcta, listado de propietarios y permisos, sitemap enviado/procesado, URLs afectadas y prueba de inspección. No se debe recrear la propiedad, cambiar DNS ni eliminar redirecciones correctas basándose únicamente en estos avisos. La disponibilidad pública y `index, follow` no garantizan inclusión en el índice.

`docs/seo-search-console.md` conserva su historial anterior y no se modificó en esta revisión. Su diagnóstico inicial, y otros checklists que aún hablan de cinco/seis idiomas o ausencia de analítica, no representan necesariamente el estado actual; la evidencia fechada y el código tienen prioridad para evitar duplicar tareas.

## Perfiles profesionales y Google Business Profile

Se verificó públicamente [Bojana Pesic en XING](https://www.xing.com/profile/Bojana_Pesic): el perfil identifica a Bojana, BMYGYM y Valencia. Es una referencia válida para la entidad `Person`. Su encabezado dice «Co-Founder», mientras la instrucción actual indica «Founder & Creative Director»; la titular deberá armonizar ese dato. No se trasladaron al sitio fechas, empleos, universidades ni titulaciones extraídos de XING: la página Founder espera el material aprobado.

No se encontraron URLs confirmadas de LinkedIn, Instagram o Google Business Profile en el código/documentación ni en la búsqueda pertinente de correo. No se inventan usuarios o enlaces de búsqueda como `sameAs`. Solicitar los enlaces públicos canónicos a la titular; los perfiles personales de la fundadora corresponden a `Person` y los de la marca a `Organization`. Los mercados de servicio efectivos también requieren confirmación; intención internacional e idiomas disponibles no prueban presencia comercial en países concretos.

Google Business Profile/Maps requiere la cuenta de la titular y comprobar elegibilidad de la ubicación antes de crear o verificar un perfil. Deben contrastarse la señalización y la presencia de personal propio con las [directrices oficiales de Google Business Profile](https://support.google.com/business/answer/3038177?hl=es).

Debe confirmarse con Bojana/proveedor la operación real, señalización y presencia propia antes de prometer un marcador público. No se creó ni modificó un perfil ni se afirmó que Maps estuviera verificado. Falta el enlace público de cualquier perfil existente para evitar duplicados.

## Clasificación de tareas anteriores

| Bloque | Estado con la evidencia disponible | Qué queda |
| --- | --- | --- |
| Hero, filosofía, Private Clients / Professional Partners, Blueprint remunerado y Private Commissions | Completados en el código; verificación histórica en `brief-verification-2026-11-11.md` | Conservar. La entrega real de correo se trata por separado. |
| Nombres ORVÉA / LUMERA y European Craftsmanship | Completados; confirmados por correo de 18 noviembre y `refinements-validation-2026-11-18.md` | No repetir ni volver a nombres genéricos. |
| Imagen LAND adicional | Incorporación documentada en el manifiesto y componentes existentes | Conservar ambas referencias y su carácter conceptual. |
| AERO ONE original y visualización adicional aprobada | Completados según manifiesto y cierre del informe de refinamientos | No usar la imagen anterior descartada el 18 noviembre; conservar advertencia de desarrollo/certificación. |
| Retreats: experiencia personal, tres leyendas, siete imágenes, Yacht 2027 | Completados según informe de refinamientos | Sin reservas automáticas de yates. |
| Italiano y árabe | Completados; siete idiomas en código y 49 rutas públicas comprobadas | Revisar los nuevos textos y composición RTL en la vista previa actual. |
| Vídeo del hero | Completado y documentado en `hero-film-validation-2026-11-24.md` | Conservar integración silenciosa, controles y reducción de movimiento. |
| Cookies y analítica tras elección | Implementadas; frases condicionales obsoletas retiradas y clics AR corregidos en esta revisión | Completar inventario/configuración real y comprobar comportamiento publicado. |
| Primera capa de privacidad de formularios | Completada localmente en esta revisión en siete idiomas | Validación jurídica y operativa de los tratamientos. |
| Footer con dirección y nueva estructura | Implementación de la revisión actual | Revisión visual de escritorio/móvil e integración en todas las páginas. |
| Founder | Preparación técnica de la revisión actual | Textos y fotografías finales de la titular; aprobación antes de indexar una biografía completa. |
| Journal | Preparación técnica de la revisión actual | Primer artículo, imágenes, traducciones y aprobación. La cadencia mensual depende de contenido real; no hay artículos inventados. |
| JSON-LD | Base Organization/WebSite existente; ampliación en esta revisión | Confirmar perfiles restantes y mercados; validar la salida final. |
| NIF y cierre legal | Requiere información/validación | NIF real y revisión de operación/proveedores por la titular. |
| Search Console | Verificación histórica y rastreo público acreditados parcialmente | Propiedad de Bojana, permisos, procesamiento sitemap e inspección autenticada. |
| Google Business Profile/Maps | Pendiente de acceso y elegibilidad | Cuenta correcta, perfil existente, datos operativos de oficina y proceso de verificación Google. |
| Notificaciones de formulario y eventos GA | Pendiente de verificación externa | Entrega real de correo y recepción de eventos en las cuentas. |
| Programas/precios, Stripe, Linktree y Come With a Friend | Aplazados expresamente | Información final y confirmación posterior de la titular; no activar por interpretar el listado de diciembre como aprobación. |
| AURÉLIA, recorrido virtual y Private Longevity Circle | Desarrollo futuro/no publicado | Decisión y material específicos; no se amplía el alcance actual. |
| Instrucciones WhatsApp | No verificadas | Facilitar los mensajes relevantes o un canal conectado; no se atribuye una revisión completa. |

## Material necesario para cerrar los pendientes

1. NIF e identificación legal completa que debe constar públicamente; confirmación de datos profesionales aplicables.
2. Textos y fotografías aprobados para Founder y el primer artículo de Journal, con traducciones/editorial final.
3. URLs oficiales de LinkedIn, Instagram y perfil Google existente; mercados de prestación reales.
4. Acceso delegado de la cuenta correcta a Search Console y Google Business Profile, con confirmación de que la titular conserva la propiedad.
5. Información del proveedor de oficina sobre señalización, atención y presencia de personal propio para verificar elegibilidad de Maps.
6. Configuración real de conservación, proveedores, transferencias y cookies; recepción de correo/Analytics verificable en sus cuentas.
7. Mensajes de WhatsApp no disponibles en esta sesión y, cuando proceda, programas/precios/enlaces de pago definitivos.

Las correcciones visuales y técnicas realizables no dependen de inventar estos datos. El usuario autorizó publicar los ajustes en `main` el 8 de diciembre de 2026. Esa autorización no sustituye la aprobación editorial específica de Founder ni activa los servicios externos y contenidos aplazados indicados arriba.
