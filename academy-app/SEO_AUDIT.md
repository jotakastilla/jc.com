# Auditoría SEO — Local Reset Academy
Fecha: 30/12/2026 (España). Base: `main` 25f7021. Trabajo en rama `seo/academy-audit`; no autoriza merge ni producción.

## Resumen ejecutivo
Search Console (datos facilitados, corte 25/12): 8 indexadas, 10 descubiertas sin indexar, 5 rastreadas sin indexar, 4 noindex; 2 clics web. No se dispone de las URLs individuales; 19 exclusiones no equivalen a 19 errores. El subdominio no necesita migración. La portada es la landing pública del webinar; la ruta /webinar es el reproductor tras el registro, no una landing indexable. No existe una landing independiente de IA en el árbol de Next; el programa aún no está cerrado. No crear duplicados ni inventar oferta.

## Evidencia HTTP y código
- GET anónimo de robots.txt: 200, Allow: /, sitemap del dominio correcto. Sitemap: 200, contiene 17 URLs (6 páginas y 11 guías). Las 17 responden 200; ninguna muestra X-Robots-Tag noindex. No hay un bloqueo general de rastreo.
- Portada: 200, canonical oficial, un H1, HTML útil (aprox. 881 palabras visibles, incluyendo navegación y catálogo). Título SEO de curso incoherente con webinar de captación; corregido previamente en rama. El HTML con UA Googlebot móvil coincide en los puntos observados con la petición anónima (no es la prueba oficial de Google).
- P1, confirmado: las 11 guías del sitemap son index/follow pero solo ofrecen aprox. 43–59 palabras visibles en HTML inicial. `lessonBySlug` marca las guías completas como no preview y `FreeAccess` no renderiza su contenido sin sesión. La aspiración del sitemap (guías públicas completas) no coincide con lo servido. Es una causa plausible fuerte de bajo valor de rastreo, no una atribución verificada de las exclusiones de GSC. Mostrar un extracto útil de artículos existentes y conservar el registro para el resto. No desbloquear el webinar. Añadir CTA contextual al registro.
- P1, confirmado: /areas carece de metadata propia y canonical; /validador-idea-podcast repite el nombre de marca y no tiene canonical. Las rutas públicas /rutas, /empresas, /curso-podcast-madrid y /estudio-podcast-madrid sí tienen canonical propia. /areas es hub de guías.
- P1, confirmado: /iniciar-sesion, /recuperar-acceso, /actualizar-contrasena, /pago-confirmado son 200 sin noindex, título genérico de portada. /directos es una página provisional sin sesiones anunciadas, también indexable accidentalmente. Añadir noindex sin modificar sus acciones. /registro, /perfil, /dashboard, /premium y /webinar ya tienen noindex y deben conservarlo.
- P1, confirmado: una URL inexistente de /contenidos y otra de /masterclass devuelven 200 (soft 404). Usar notFound() de Next; probar estado en preview.
- P1, confirmado: los 7 módulos de masterclass tienen 112–136 palabras visibles, título repetitivo orientado a curso de podcast Madrid, referencia antigua a octubre y no están en sitemap. Mantener acceso a las fichas y enlaces existentes; noindex/follow para evitar competir como landings independientes.
- P1, riesgo real: competencia entre /curso-podcast-madrid y /estudio-podcast-madrid de Academy y los equivalentes de www.localreset.com, con contenido principal respectivamente aprox. 1292 y 1043 palabras frente a 272 y 165 de Academy. Priorizar Local Reset para búsqueda de estudio y formación presencial local; no cambiar canonical, redirecciones ni retirar esas dos URLs sin conocer sus impresiones/posiciones individuales en GSC.
- P0, revisión privada: la captación y bloqueo de acceso son mecanismos de interfaz cliente; no constituyen una autorización de servidor. Se ha identificado que los datos de contenidos destinados a usuarios registrados pueden estar presentes en recursos cliente o payload de Next. Remediación de acceso y revisión de políticas de datos requieren una intervención separada y pruebas de regresión; el detalle se comunica al propietario en privado. No añadir enlaces de reproducción en páginas públicas ni publicar información sensible en este informe.
- Formulario: el componente actual inserta registro en Supabase y conserva consentimiento obligatorio de acceso, consentimiento de novedades opcional e interés. El píxel es opt-in y se limita al host de producción y a eventos explícitos. No se verifica extremo a extremo Brevo, sus automatizaciones, almacenamiento de UTMs, ni políticas RLS con solo código. No enviar registros falsos en producción. No modificar componentes de captación, Stripe, auth, Supabase ni pixel en esta fase.
- Datos estructurados: EducationalOrganization global, LearningResource en portada y Course/FAQPage en curso presencial. No generar marcado de cursos futuros. Mantener datos veraces; comprobar Rich Results y validez en preview.
- Canonical y sitemap dependen originalmente de NEXT_PUBLIC_APP_URL; dominio actual correcto en HTTP. Separados del valor operativo en rama como prevención. Vercel añade noindex a previews/despliegues únicos por defecto; no equivale a verificar una preview concreta ni un alias personalizado. No bloquear rastreo de toda producción. Referencia: https://vercel.com/docs/deployments/environments
- Rendimiento: hero Image de Next con priority y sizes; catálogo usa Image con tamaños; /areas incluye vídeo autoplay. No hay medición Lighthouse/CrUX móvil disponible aún; no afirmar LCP, INP o CLS. Probar antes del lanzamiento. No optimizar assets a ciegas.

## Enlazado y conversión
La portada enlaza a /areas, catálogo y formulario. /areas enlaza a las guías y al validador; las guías deben enlazar de vuelta al webinar y biblioteca, por área. Varias páginas presentan enlaces a fragmentos de una portada antigua; corregir solo los destinos identificados para no dejar navegación rota.
Localreset.com redirige a www.localreset.com (301 para robots). La portada de Local Reset ya enlaza tanto al dominio Academy como a /webinar, que no es el punto de captación para tráfico nuevo; sustituir este último destino por https://academy.localreset.com/#inscripcion cuando se identifique el repo de producción del estudio. La landing local de curso podcast enlaza al módulo idea-y-concepto y la de locución a una guía Academy. Vocolia.com (portada 200, canonical propia, index/follow) no muestra enlace a Academy en HTML inicial. Proponer un enlace contextual desde contenidos de voz/producción, sin interceptar el flujo de compra. No modificar ninguna de las dos webs sin verificar el repositorio y probar la rama.
Prioridad de contenidos: posicionar portada para formación en audio/vídeo/IA y webinar gratuito; guías reales para búsquedas informacionales. La guía ia-para-podcast existe (extracto breve; noindex): enriquecer con el webinar real antes de indexar. No publicar cursos ni videos futuros como disponibles.

## Plan de pruebas y aprobación
1. Crear preview en rama; obtener su URL y comprobar estado/headers, noindex, canonicals, sitemap, HTTP real de rutas inexistentes y HTML visible. Comparar misma rama y dominio de producción.
2. Probar en móvil y escritorio los enlaces internos, formularios con datos controlados y entorno de prueba, consentimientos separados, éxito/errores, acceso tras registro, Meta en host autorizado, sincronización Brevo y UTMs. No hacer compras ni enviar campañas de prueba a contactos reales. Comprobar que no hay datos privados en HTML/RSC/bundles; separar reparación de control de acceso.
3. Search Console: propietario debe exportar CSV de URLs para cada motivo, listado indexado, rendimiento páginas/consultas 90 días, sitemap e inspección de portada, /areas y guías principales (canonical seleccionado, última rastreada, render y prueba en directo).
4. No mezclar ni desplegar sin aceptación expresa y sin pruebas. Monitorizar después impresiones/clics orgánicos por URL, altas de webinar y eventual conversión comercial; no prometer indexación.

## Inventario Academy
| URL / ruta | HTTP | Robots (meta) | Canonical | Palabras visibles aprox. |
|---|---:|---|---|---:|
| `/` | 200 | sin directiva | sí | 881 |
| `/areas` | 200 | sin directiva | no | 328 |
| `/rutas` | 200 | sin directiva | sí | 137 |
| `/empresas` | 200 | sin directiva | sí | 116 |
| `/curso-podcast-madrid` | 200 | sin directiva | sí | 272 |
| `/estudio-podcast-madrid` | 200 | sin directiva | sí | 165 |
| `/contenidos/empezar-podcast-con-movil` | 200 | index, follow | sí | 55 |
| `/contenidos/primer-episodio-podcast` | 200 | index, follow | sí | 59 |
| `/contenidos/duracion-ideal-podcast` | 200 | index, follow | sí | 49 |
| `/contenidos/podcast-con-video-o-solo-audio` | 200 | index, follow | sí | 48 |
| `/contenidos/publicar-podcast-spotify` | 200 | index, follow | sí | 56 |
| `/contenidos/nombre-podcast-y-descripcion` | 200 | index, follow | sí | 53 |
| `/contenidos/tu-podcast-no-va-a-petarlo` | 200 | index, follow | sí | 58 |
| `/contenidos/editar-audio` | 200 | index, follow | sí | 50 |
| `/contenidos/microfonos` | 200 | index, follow | sí | 43 |
| `/contenidos/tecnico-de-podcast` | 200 | index, follow | sí | 44 |
| `/contenidos/como-hacer-podcast-desde-cero` | 200 | index, follow | sí | 52 |
| `/webinar` | 200 | noindex, nofollow | no | 37 |
| `/registro` | 200 | noindex, follow | no | 76 |
| `/iniciar-sesion` | 200 | sin directiva | no | 71 |
| `/perfil` | 200 | noindex, nofollow | no | 41 |
| `/premium` | 200 | noindex, follow | no | 330 |
| `/dashboard` | 200 | noindex, nofollow | no | 75 |
| `/directos` | 200 | sin directiva | no | 89 |
| `/pago-confirmado` | 200 | sin directiva | no | 83 |
| `/recuperar-acceso` | 200 | sin directiva | no | 60 |
| `/actualizar-contrasena` | 200 | sin directiva | no | 38 |
| `/validador-idea-podcast` | 200 | sin directiva | no | 67 |
| `/contenidos/ia-para-podcast` | 200 | noindex, follow | sí | 46 |
| `/contenidos/no-existe-auditoria` | 200 | sin directiva | no | 17 |
| `/masterclass/idea-y-concepto` | 200 | sin directiva | sí | 129 |
| `/masterclass/no-existe-auditoria` | 200 | sin directiva | no | 11 |
| `/masterclass/formato` | 200 | sin directiva | sí | 124 |
| `/masterclass/preparacion-y-guion` | 200 | sin directiva | sí | 112 |
| `/masterclass/microfonos-y-audio` | 200 | sin directiva | sí | 136 |
| `/masterclass/camaras-y-video` | 200 | sin directiva | sí | 120 |
| `/masterclass/grabacion` | 200 | sin directiva | sí | 125 |
| `/masterclass/edicion-y-publicacion` | 200 | sin directiva | sí | 120 |

Las otras rutas dinámicas de contenido presentes en código (además de las 12 probadas arriba):
- `/contenidos/trabajar-audio-sin-agobios` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/voz-natural-en-microfono` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/efectos-sin-liarla` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/arreglar-rebote-habitacion` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/grabar-audio-y-locucion` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/limpiar-audio` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/grabar-video` — fuera del sitemap, noindex según generateMetadata.
- `/contenidos/iluminacion-basica` — fuera del sitemap, noindex según generateMetadata.

API (no visitar con operaciones de escritura): /api/checkout, /api/jony-chat, /api/podcast-idea. Rutas metadata: /robots.txt, /sitemap.xml, /opengraph-image. El árbol de producción contiene también /masterclass/[slug]. El directorio histórico academy/ no es la raíz de Next; no se puede atribuir a producción sin verificar proyecto.

## Inventario Local Reset (122 URLs declaradas en sitemap público)
Se ha comprobado HTTP/metadata de la portada y las tres landings prioritarias. El inventario del código fuente, las restantes respuestas HTTP y la jerarquía interna aún requieren acceso al repositorio de Local Reset.

- `/`
- `/podcast-para-bodas`
- `/set-podcast-boda`
- `/regalos-originales-para-novios`
- `/sorpresa-para-novios-boda`
- `/sorpresas-para-invitados-boda`
- `/ideas-sorpresa-para-novios-boda`
- `/precio-set-podcast-boda`
- `/podcast-boda-en-finca`
- `/podcast-invitados-boda`
- `/video-mensajes-para-novios`
- `/ideas-preguntas-juegos-boda`
- `/como-funciona-podcast-boda`
- `/podcast-boda-madrid`
- `/condiciones`
- `/contenido-listo-para-publicar`
- `/despues-de-grabar`
- `/oferta-creadores`
- `/servicio-editorial`
- `/grabacion-en-tu-ciudad`
- `/grabacion-en-tu-ciudad/sevilla`
- `/grabacion-en-tu-ciudad/cadiz`
- `/grabacion-en-tu-ciudad/zaragoza`
- `/grabacion-en-tu-ciudad/bilbao`
- `/grabacion-en-tu-ciudad/valencia`
- `/estudio-podcast-madrid`
- `/estudio-podcast-sevilla`
- `/sevilla`
- `/cadiz`
- `/huelva`
- `/cordoba`
- `/videopodcast-sevilla`
- `/podcast-corporativo-sevilla`
- `/reels-empresas-sevilla`
- `/productora-podcast-sevilla`
- `/contenido-linkedin-empresas`
- `/branded-podcast-andalucia`
- `/videopodcast-madrid`
- `/grabacion-podcast-madrid`
- `/productora-podcast-madrid`
- `/podcast-production-madrid`
- `/curso-podcast-madrid`
- `/grabacion-reels-madrid`
- `/edicion-podcast-madrid`
- `/diseno-sonoro`
- `/alquiler-estudio-podcast-madrid`
- `/precio-grabar-podcast-madrid`
- `/podcast-para-empresas-madrid`
- `/podcast-para-empresas`
- `/podcast-para-linkedin`
- `/podcast-universidades`
- `/podcast-para-agencias`
- `/eventos`
- `/formacion-locucion-madrid`
- `/formacion-edicion-podcast-madrid`
- `/formacion-herramientas-sonido-madrid`
- `/produccion-video-madrid`
- `/content-day-madrid`
- `/reels-para-empresas-madrid`
- `/eventos-en-directo-madrid`
- `/montaje-equipos-audio-madrid`
- `/herramientas-audio-video-ia`
- `/labs`
- `/rayo-clipper/descarga`
- `/blog/crear-un-podcast-por-donde-empiezo`
- `/blog`
- `/blog/grabacion-podcast-madrid-guia`
- `/blog/equipo-grabacion-podcast`
- `/blog/como-hacer-videopodcast-profesional`
- `/blog/grabar-reels-madrid-sesion`
- `/blog/diseno-sonoro-podcast`
- `/viralia`
- `/feed.xml`
- `/viralia/viralia-2026-12-13-08-00`
- `/viralia/viralia-2026-12-03-11-30`
- `/viralia/viralia-2026-10-10-08-00`
- `/viralia/viralia-2026-10-02-04-30`
- `/viralia/viralia-2026-10-01-06-30`
- `/viralia/viralia-2026-10-01-06-00`
- `/viralia/viralia-2026-09-28-08-00`
- `/viralia/viralia-2026-09-27-06-30`
- `/viralia/viralia-2026-09-21-08-00`
- `/viralia/viralia-2026-09-17-11-19`
- `/viralia/viralia-2026-09-16-05-30`
- `/viralia/viralia-2026-09-05-05-30`
- `/viralia/viralia-2026-08-31-06-01`
- `/viralia/viralia-2026-08-29-07-31`
- `/viralia/viralia-2026-08-28-09-00`
- `/viralia/viralia-2026-08-27-15-36`
- `/viralia/viralia-2026-08-27-11-17`
- `/viralia/viralia-2026-08-26-17-46`
- `/viralia/viralia-2026-08-26-17-43`
- `/viralia/viralia-2026-08-26-09-37`
- `/viralia/viralia-2026-08-25-11-47`
- `/viralia/viralia-2026-08-24-18-07`
- `/viralia/viralia-2026-08-24-15-27`
- `/viralia/viralia-2026-08-24-15-15`
- `/viralia/viralia-2026-08-24-12-58`
- `/viralia/viralia-2026-08-24-12-57`
- `/viralia/viralia-2026-05-25-16-14`
- `/viralia/viralia-2026-05-25-16-11`
- `/viralia/viralia-2026-05-25-16-08`
- `/viralia/viralia-2026-05-25-16-02`
- `/viralia/viralia-2026-05-25-15-57`
- `/viralia/viralia-2026-05-25-15-55`
- `/viralia/viralia-2026-05-25-15-44`
- `/viralia/viralia-2026-05-25-15-42`
- `/viralia/viralia-2026-05-25-15-36`
- `/viralia/viralia-2026-05-25-15-31`
- `/viralia/viralia-2026-05-25-15-07`
- `/viralia/viralia-2026-05-25-14-56`
- `/viralia/viralia-2026-05-25-13-38`
- `/viralia/viralia-2026-05-25-13-33`
- `/viralia/viralia-2026-05-25-12-55`
- `/viralia/viralia-2026-05-25-12-38`
- `/viralia/viralia-2026-05-25-12-30`
- `/viralia/viralia-2026-05-25-12-23`
- `/viralia/viralia-2026-05-25-12-06`
- `/viralia/viralia-2026-05-22-21-24`
- `/viralia/viralia-2026-05-22-21-06`
- `/viralia/viralia-2026-05-22-17-21`
- `/viralia/viralia-2026-05-22-17-20`

## Correcciones preparadas y pruebas locales (30/12)
- Metadatos de portada y biblioteca; canonical del validador; FAQ de IA con enlaces a guías existentes. Se preservan diseño/CSS, formulario, pixel, checkout, y componentes de permisos.
- Extractos de hasta tres secciones de las 11 guías gratuitas: entre aprox. 151 y 268 palabras visibles en HTML (antes: 43–59). El resto y los pasos prácticos conservan la puerta de registro existente. Esto mejora contenido rastreable sin quitar la captación; no es una corrección de los controles de autorización.
- Noindex en acceso/recuperación/pago, sesiones sin programación y módulos informativos antiguos. Corrección de 404 y destinos de navegación obsoletos. No se eliminan rutas.
- Protección extra con X-Robots-Tag únicamente cuando VERCEL_ENV=preview. El dominio público mantiene indexación normal.
- `npm ci` y `npm run build` OK usando Next.js 16.1.1; TypeScript y 52 páginas generadas. Comprobación HTTP de la compilación local: 17 URLs del sitemap 200 e indexables, canonical presentes, 11 rutas noindex, dos URLs inexistentes 404 y campos de captación presentes. Compilación con VERCEL_ENV=preview: cabecera X-Robots-Tag noindex, nofollow confirmada. Script GET-only repetible en `scripts/seo-smoke.mjs`: ejecutado con resultado OK.
- Limitaciones: se descargó el código real sin todos los binarios públicos; no se ha verificado el diseño en navegador ni los Core Web Vitals. La prueba E2E del formulario con backend ficticio se intentó, pero el entorno no dispone de Chromium ejecutable y no pudo descargarse. No se ha registrado a nadie en Supabase ni Brevo de producción. Revisar formulario real, sincronización Brevo, UTMs, consentimiento publicitario, acceso y permisos antes del merge. El estado de la preview remota deberá verificarse sobre el commit final.
