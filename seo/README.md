# Estrategia SEO y visibilidad

Objetivo: captar clientes freelance (remoto, cualquier país) para trabajos de Cloud & DevOps. La web es el destino; los canales llevan tráfico hacia ella.

## Punto de partida

- Web de una sola página, en inglés, exportada como estático (S3 + CloudFront).
- Sin analítica ni Search Console: hoy no sabemos cuántas visitas hay ni de dónde vienen.
- Hasta diciembre de 2026 el dominio canónico apuntaba al apex, que devuelve 403 en cualquier ruta salvo `/`. Previsualizaciones sociales y sitemap rotos (corregido, ver [01](improvements/01-canonical-www.md)).

## Expectativas realistas

- Las búsquedas genéricas ("freelance AWS architect", "DevOps consultant") las dominan Toptal, Upwork, Malt y LinkedIn. Una web personal no va a competir ahí.
- El SEO tarda de 6 a 12 meses en dar resultados. Sirve como base a largo plazo, no como fuente de clientes el próximo mes.
- Para resultados a corto plazo: LinkedIn, plataformas freelance y contactos directos.

## Tesis

**Long-tail con intención de compra y con pruebas reales.** Quien busca "migrate 2000 repositories Bitbucket to GitHub" o "secure LLM gateway for banks" tiene el problema hoy y presupuesto para resolverlo. Ahí tenemos casos reales del CV que casi nadie más puede enseñar.

Temas prioritarios (en orden):

1. Migración Bitbucket → GitHub y Jenkins → GitHub Actions a gran escala (más de 2.000 repos).
2. Gateway seguro de IA/LLMs para empresas reguladas (banca): control de acceso, auditoría, protección de datos.
3. Gestión de secretos e identidades de máquina en CI/CD y GitOps.
4. Plataformas AWS/Azure para entornos regulados (landing zones, Kubernetes, GitOps).
5. Seguridad de la cadena de suministro de contenedores.

## Canales

| Canal                        | Plazo    | Rol                                                      |
| ---------------------------- | -------- | -------------------------------------------------------- |
| Páginas de casos en la web   | Largo    | Posicionar long-tail y convertir visitas en contactos    |
| dev.to (con `canonical_url`) | Medio    | Distribución y autoridad hacia el dominio                |
| LinkedIn (perfil + Services) | Corto    | Contactos directos, RFPs, distribución de contenido      |
| Plataformas freelance        | Corto    | Malt (UE/España), Contra, Toptal, Braintrust (pago USDC) |
| GitHub / open source         | Continuo | Backlinks y credibilidad técnica                         |
| Anuncios de pago             | —        | Descartado por ahora (CPC alto, intención difusa)        |

## Flujo de contenido

Un caso → página en la web → post en dev.to con `canonical_url` a la web → post en LinkedIn enlazando a la página. Un mismo texto, tres canales, y el posicionamiento se acumula en `www.marotodiego.com`.

## Medición

- Search Console + Bing Webmaster: consultas, impresiones, indexación.
- Analítica sin cookies (sin banner RGPD): visitas, origen, clics en "Start a project".
- UTMs en cada enlace publicado.
- KPI real: emails recibidos por mes y de qué canal vienen.

## Mejoras

Cada mejora tiene su fichero en [`improvements/`](improvements/) con el problema, la mejora y el estado.

| #   | Mejora                                                                                 | Tipo      | Estado    |
| --- | -------------------------------------------------------------------------------------- | --------- | --------- |
| 01  | [Origen canónico en www](improvements/01-canonical-www.md)                             | Técnica   | Hecho     |
| 02  | [h1 con nombre y rol](improvements/02-h1-name-role.md)                                 | On-page   | Hecho     |
| 03  | [Datos estructurados JSON-LD](improvements/03-structured-data.md)                      | On-page   | Hecho     |
| 04  | [Content-type de imágenes generadas](improvements/04-generated-images-content-type.md) | Técnica   | Hecho     |
| 05  | [Redirect del apex que conserve la ruta](improvements/05-apex-redirect-path.md)        | Infra     | Pendiente |
| 06  | [Search Console y Bing Webmaster](improvements/06-search-console.md)                   | Medición  | Pendiente |
| 07  | [Analítica sin cookies y UTMs](improvements/07-analytics.md)                           | Medición  | Pendiente |
| 08  | [Páginas de casos (multi-página)](improvements/08-case-study-pages.md)                 | Contenido | Pendiente |
| 09  | [Backlinks desde propiedades propias](improvements/09-owned-backlinks.md)              | Off-page  | Pendiente |
| 10  | [LinkedIn: perfil y Service Page](improvements/10-linkedin.md)                         | Canal     | Pendiente |
| 11  | [Cross-posting en dev.to con canonical](improvements/11-devto-canonical.md)            | Canal     | Pendiente |
| 12  | [Versión en español (evaluar)](improvements/12-spanish-version.md)                     | Contenido | A evaluar |

## Orden recomendado

1. Desplegar 01–04 y validar la tarjeta en el Post Inspector de LinkedIn.
2. 06 + 07: medir antes de empezar la campaña.
3. 09 + 10: tareas rápidas que se hacen en una tarde.
4. 08 con el primer caso (migración a GitHub), luego 11 para distribuirlo.
5. 05 y 12 cuando lo anterior esté en marcha.
