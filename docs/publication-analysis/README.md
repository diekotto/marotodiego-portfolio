# Análisis de la primera validación externa del portfolio

Fecha: 2026-12-04. Estado: diagnóstico inicial, pendiente de correcciones y repetición. Relacionado con [PR #21](https://github.com/diekotto/marotodiego-portfolio/pull/21) (merge: 2026-12-02 11:34:38 UTC) y [PR #22](https://github.com/diekotto/marotodiego-portfolio/pull/22).

## Objetivo y fuentes

Evaluar la publicación real del export estático y la utilidad del verificador como primera tarea desatendida en Orca, sin credenciales AWS/GitHub para la ejecución. El verificador complementa [check-export.mjs](../../scripts/check-export.mjs): comprueba el resultado publicado, no sustituye la validación del build.

- [Plan de cambio de DNS y comprobaciones manuales](../../seo/improvements/05-apex-redirect-path.md).
- [Contrato de publicación y caché](../../scripts/release.sh).
- [Configuración CloudFront](../../terraform/portfolio.tf) y [función de rutas](../../terraform/portfolio-routes.js.tftpl).
- [Verificador externo](../../scripts/check-publication.mjs).
- [Informe original del sandbox](2026-12-04-sandbox.md).
- [Resultados y evidencias de Termux](2026-12-04-termux.md).

## Resumen ejecutivo

| Ejecución | Resultado original | PASS | FAIL | WARN | SKIP | Peticiones | Duración |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sandbox, 09:13 UTC | INCOMPLETE (2) | 0 | 13 | 0 | 0 | 14/40 | 34.939 s |
| Android/Termux, 09:33 UTC | FAIL (1) | 100 | 10 | 4 | 3 | 27/40 | 49.875 s |

La prueba desde Termux demuestra que las rutas principales, la redirección del apex, la conservación de UTMs, la nueva página de migración, el sitemap y robots funcionan desde el punto de observación utilizado. No equivale a una certificación global del despliegue.

Clasificación de los diez fallos originales de Termux:
- **4 falsos positivos del verificador:** canonical y og:url de la raíz, con y sin UTMs.
- **2 incumplimientos confirmados de cabeceras:** MIME y caché de la imagen social de la home (un mismo recurso; no necesariamente dos causas independientes).
- **4 errores de transporte sin causa determinada:** timeouts consecutivos; no demuestran indisponibilidad general ni incumplimientos de contenido.
- Las 4 advertencias son adicionales y las 3 omisiones dependen de respuestas incompletas.

No recalcular un resultado PASS ni descartar los fallos de transporte: hace falta una nueva ejecución.

## 1. Redirecciones y publicación del PR #21 — correcto

Todos los casos de redirección pasan, incluyendo HEAD y GET, HTTP a HTTPS, apex a www, barra final, .html y parámetros con valores repetidos, vacíos y codificados. Los redirects del apex son generados por CloudFront Functions, según X-Cache. El orden de nombres de parámetros cambia sin pérdida de valores; no es un defecto.

La página de migración responde 200, con canonical correcto aun cuando la petición tiene UTMs. Las dos páginas figuran en sitemap.xml; robots.txt apunta al sitemap y no bloquea el crawling según el contrato actual. La imagen social del caso tiene firma PNG, dimensiones 1200×630 y cabeceras correctas. HTML, robots y sitemap tienen las directivas de caché esperadas.

## 2. Canonical de la home — falso positivo

El HTML observado contiene `https://www.marotodiego.com`; el script esperaba `https://www.marotodiego.com/`. Ambas formas representan la misma URL raíz HTTPS. El sitemap usa la segunda.

Propuesta: comparar URLs absolutas normalizadas con `new URL(actual).href === new URL(expected).href`, conservando las validaciones de HTTPS, host, ausencia de credenciales, query y fragmento, unicidad del canonical y ruta exacta. No aceptar variantes con barra final en páginas no raíz ni canonical relativos. Probar ambos formatos de raíz, URLs incorrectas, duplicados y consultas de campaña.

No requiere cambio de Next.js ni de infraestructura. Pendiente de implementar en el verificador.

## 3. Imagen social de la home — incumplimiento confirmado

| Cabecera / evidencia | Home | Caso de migración |
| --- | --- | --- |
| Content-Type | binary/octet-stream | image/png |
| Cache-Control | max-age=31536000, immutable | max-age=0,no-cache,no-store,must-revalidate |
| X-Cache | Hit from cloudfront | Miss from cloudfront |
| Age | 170737 s | no informado |
| PNG/IHDR y dimensiones | Válidos; 1200×630 | Válidos; 1200×630 |

El cuerpo de la imagen de home es PNG, pero su respuesta pública no cumple el contrato del release para las imágenes generadas sin extensión. Esto puede perjudicar consumidores de metadatos sociales; no se ha probado LinkedIn ni otros crawlers reales.

**Hipótesis principal (no confirmada):** copia antigua en la caché de CloudFront. Age=170737 s son 47 h 25 min 37 s; respecto al momento de observación sitúa aproximadamente la antigüedad de la respuesta en el 2 de diciembre sobre las 10:08 UTC, anterior al merge. Age no acredita la hora exacta de inserción en ese POP ni el estado de S3. El segundo GET sin query recibió las mismas cabeceras y Age=170741 antes de expirar.

La política de caché de CloudFront utiliza `query_string_behavior = "none"`, por lo que cambiar la query de la imagen no fuerza una nueva clave de caché. El script de release reenvía las imágenes generadas con `--content-type image/png` y la política estable de no-cache; la invalidación es condicional a CLOUDFRONT_DISTRIBUTION_ID.

### Diagnóstico de solo lectura (ejecución humana autorizada)

```bash
aws s3api head-object \
  --bucket md-eu-west-1-portfolio \
  --key opengraph-image \
  --query '{ContentType:ContentType,CacheControl:CacheControl,LastModified:LastModified}'
```

- Si S3 tiene image/png y no-cache: una invalidación específica de /opengraph-image es una posible corrección, previa autorización.
- Si S3 conserva metadatos incorrectos: corregir el objeto con el proceso de release aprobado y después invalidar si procede.
- Si persiste: revisar cache policy y respuestas desde más de una ubicación.

No se han consultado S3 ni AWS desde este análisis ni se ha autorizado o realizado ninguna invalidación. Verificar de nuevo el MIME, Cache-Control, firma PNG y dimensiones tras cualquier corrección.

## 4. Cuatro timeouts consecutivos — diagnóstico pendiente

| Recurso | ms | Evidencia |
| --- | ---: | --- |
| /opengraph-image | 8038 | Cabeceras recibidas, cuerpo no completado |
| /work/github-migration/opengraph-image | 8009 | Sin cabeceras |
| /_next/static/media/26d4368bf94c0ec4-s.p.woff2 | 8006 | Sin cabeceras |
| /work/publication-check-nonexistent-8c37f1 | 8006 | Sin cabeceras |

La secuencia puede deberse a red móvil, reutilización de conexiones de Node/Undici, CDN u otra causa. No hay evidencia suficiente para elegir. No se conoce el estado HTTP de la ruta inexistente ni se pudo validar el recurso estático.

Repetir de forma independiente desde Termux, sin cambiar el despliegue:

```bash
for path in \
  /opengraph-image \
  /work/github-migration/opengraph-image \
  /_next/static/media/26d4368bf94c0ec4-s.p.woff2 \
  /work/publication-check-nonexistent-8c37f1
do
  printf '\n%s\n' "$path"
  curl -sS --max-time 15 -o /dev/null -D - \
    -w 'http=%{http_code} total=%{time_total}s\n' \
    "https://www.marotodiego.com$path"
  printf 'curl exit=%s\n' "$?"
done
```

Comparar ejecución con curl y Node desde la misma conexión, y si es necesario desde otro acceso. Una ruta inexistente debe devolver un estado de error adecuado (un 403 de un origen S3 privado puede ser esperable, según el contrato); un falso 200 no es aceptable. El asset de Next debería responder 200 y mantener immutable.

## 5. Sandbox — limitación del entorno

El informe original registra EAI_AGAIN en 13 comprobaciones y finalización por SIGTERM tras 34.939 s, con código 2 e informe parcial. Las pruebas independientes de resolución DNS también fallaron para dominios externos ajenos al portfolio. No es evidencia de fallo de producción.

El verificador contabilizó múltiples fallos por una misma causa. Sería deseable diagnosticar conectividad al inicio y representar los errores de transporte como observaciones incompletas, no como regresiones de publicación.

## 6. Cabeceras de seguridad — mejoras independientes

| Cabecera ausente | Prioridad propuesta | Observación |
| --- | --- | --- |
| Strict-Transport-Security | Alta | Evaluar alcance, duración y HTTPS de subdominios antes de aplicarlo |
| X-Content-Type-Options | Alta | Corregir primero MIME de recursos existentes |
| Referrer-Policy | Media | Evaluar requisitos de privacidad y medición |
| Content-Security-Policy | Media | Probar compatibilidad de scripts y estilos de Next; considerar report-only primero |

El informe también registra X-Frame-Options ausente, sin advertencia contractual específica. Se pueden gestionar con una CloudFront Response Headers Policy en un PR independiente. No convertir estas advertencias en fallos obligatorios sin acordar antes el contrato.

## 7. Backlog propuesto para el verificador

| Prioridad | Cambio | Criterio de aceptación |
| --- | --- | --- |
| P0 | Normalizar canonical y og:url | Root con/sin barra pasa; host, esquema, ruta no raíz y query incorrectos fallan |
| P0 | Separar fallos de contrato de transporte | Registrar timeout/DNS/TLS/conexión como causa de ejecución incompleta cuando impidan validar; conservar fallos confirmados en el informe |
| P1 | Preflight de conectividad acotado | Informe útil y exit 2 si el entorno no puede acceder a ambos destinos; no asumir que DNS correcto garantiza HTTPS |
| P1 | Circuit breaker tras varios timeouts consecutivos | Evitar peticiones redundantes; registrar omisiones y motivo; no marcar PASS |
| P1 | Un reintento como máximo para errores transitorios | Contabilizar dentro de max-requests y deadline; no reintentar incumplimientos semánticos |
| P2 | Agrupar por aplicación, infraestructura y entorno | Facilitar diagnóstico de Orca y comparación de informes |
| P2 | Pruebas automatizadas con HTTP simulado | Cubrir canonical, pérdida de UTMs, MIME/caché, timeouts, límites, interrupción e informes |

Mantener límites globales, lista de destinos, GET/HEAD, ausencia de credenciales, ejecución secuencial y prohibición de remediación automática. Definir explícitamente precedencia de estados cuando coincidan incumplimientos confirmados e incompletitud (por ejemplo, exit 2 con contador de FAIL conservado); no perder evidencia.

## 8. Primera tarea desatendida en Orca

Ejecutar una vez, leer el informe, distinguir hechos de hipótesis y detenerse:

```bash
node scripts/check-publication.mjs \
  --report-dir ./reports/publication \
  --timeout-ms 8000 \
  --deadline-ms 90000 \
  --max-requests 40
```

Exit 0: resumir resultado y advertencias. Exit 1: informar de incumplimientos y evidencias. Exit 2: explicar por qué la ejecución quedó incompleta. Sin reintentos externos, delegación a otros agentes, modificaciones del repositorio, comandos de remediación, Terraform, despliegues o invalidaciones. Entregar la ruta del informe. Los informes rutinarios se mantienen locales; estos dos resultados iniciales son una excepción deliberada de documentación.

El objetivo posterior es comparar resultados históricos y, más adelante, separar el diagnóstico del agente que propone cambios, con aprobación humana.

## Estado al cerrar este análisis

- [x] Ejecución externa desde Android.
- [x] Identificación de falsos positivos e incumplimientos observados.
- [x] Evidencias y diagnóstico documentados en el PR #22.
- [ ] Corregir el verificador y probarlo.
- [ ] Repetir los cuatro GET con curl y/o Node.
- [ ] Verificar metadatos del objeto en S3 con permisos autorizados.
- [ ] Remediar el problema de la imagen social si se confirma la causa.
- [ ] Repetir validación completa.

Esta ampliación del PR es exclusivamente documental. No modifica el script, package.json, CI/CD, Terraform, AWS ni main. No contiene una nueva ejecución contra producción. La configuración de seguridad y las correcciones quedan fuera del alcance.
