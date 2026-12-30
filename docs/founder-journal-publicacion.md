# Founder y Journal — preparación editorial

Actualización del 30 de diciembre de 2026. Las páginas mantienen la tipografía, la paleta y las proporciones del sitio.

## Founder: propuesta pendiente de aprobación

La página tiene URL propia (`/founder`, `/de/founder`, `/es/founder`, `/fr/founder`, `/ru/founder`, `/it/founder`, `/ar/founder`) y contenido HTML generado en servidor.

En `src/i18n/*-editorial.json`, la introducción y el apartado de formación recogen los textos facilitados por Bojana Pesic en inglés y sus traducciones. Las cinco titulaciones incluyen los diplomas universitarios en Psicología y Administración de Empresas y las cualificaciones de entrenadora de fitness con licencias A y B, entrenadora personal y asesora nutricional.

Se conservan «Trayectoria profesional y empresarial», las tres secciones siguientes y el retrato `public/images/bojana-pesic.jpeg`. La introducción enlaza con las consultas privadas, LinkedIn y XING, en ese orden. Los perfiles se gestionan en `src/config/business.ts`.

`founderContentApproved` en `src/content/founder.ts` permanece en `false`. La página puede revisarse mediante su URL, pero emite `noindex` y queda fuera del sitemap. Cambiarlo a `true` solo después de aprobar texto, traducciones y fotografía. La indexación de producción también requiere el ajuste global `ENABLE_INDEXING=true`.

## Journal: estructura preparada, sin artículos ficticios

La portada `/journal` existe en los siete idiomas. Presenta las ocho líneas editoriales del brief y un estado vacío hasta que se reciba el primer artículo. No se ha publicado contenido de relleno. Su contenido introductorio es revisable en los mismos diccionarios.

Los artículos se gestionan en `src/content/journal.ts` mediante una colección tipada. La publicación sigue este proceso:

1. La autora proporciona texto, título y descripción SEO, categoría, fotografía autorizada y texto alternativo. Confirmar fecha de publicación y, si corresponde, fecha de actualización.
2. Añadir un registro con `id` y `slug` únicos, estables y en minúsculas. El slug usa letras latinas sin tildes, números y guiones. Mantener `status: "draft"` mientras esté en preparación. La autora está fijada como Bojana Pesic y enlazada a Founder.
3. Incorporar cada versión a `translations` con su propio `status: "draft" | "published"`, `title`, `description`, `imageAlt` y `body`. El cuerpo admite párrafos y encabezados de segundo nivel, como texto, sin HTML arbitrario. No copiar una traducción inglesa en una URL de otro idioma.
4. Guardar la fotografía en `public/images/`, declarar su ruta y dimensiones reales. La descripción alternativa debe corresponder a esa fotografía en cada idioma.
5. Tras aprobación editorial, establecer `status: "published"` en el artículo y en cada traducción aprobada. Usar fechas reales en formato `YYYY-MM-DD`. Las fechas imposibles, futuras o anteriores a la publicación, los slugs/identificadores repetidos y el contenido incompleto se excluyen.
6. Ejecutar `npm run test`, `npm run typecheck`, `npm run lint` y `npm run build`; revisar visualmente los idiomas publicados y desplegar por el procedimiento habitual.

No hay CMS, envío automático de contenidos ni publicación programada. Cada incorporación o retirada requiere actualizar el repositorio y desplegar. El compromiso de al menos un artículo mensual es un proceso editorial de la autora; no se ha creado una automatización sin instrucción expresa. La validación de fechas utiliza la fecha UTC y no sustituye una programación de publicación.

Cada artículo publicado obtiene URL individual `/journal/{slug}`, metadatos SEO, URL canónica, fecha y autora visibles, imagen con texto alternativo, JSON-LD `Article` y entrada en sitemap. `hreflang` incluye únicamente traducciones realmente publicadas. Una versión inexistente o en borrador devuelve 404; el selector de idiomas lleva a la portada Journal del idioma cuando no existe su traducción, sin ofrecer enlaces rotos.

El índice y el cuerpo de los artículos se generan en servidor, sin depender de JavaScript del navegador para su lectura. Las mismas plantillas respetan la dirección RTL del documento árabe.

## Pendiente de la autora

- Aprobar o sustituir los cinco apartados de Founder y su fotografía; revisar las siete traducciones.
- Ampliar la trayectoria profesional si desea incluir hitos verificables.
- Entregar el primer artículo, imagen, derechos de uso, textos alternativos, fecha y traducciones aprobadas.
- Actualizar su perfil XING si procede: actualmente el perfil público usa «Co-Founder» y el brief solicita «Founder & Creative Director».

Las pruebas automatizadas de publicación utilizan fixtures aisladas dentro de `tests/`; nunca entran en la colección pública.
