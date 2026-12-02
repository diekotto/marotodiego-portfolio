# 05 — Redirect del apex que conserve la ruta

**Estado:** pendiente · **Tipo:** infra · **Impacto:** bajo–medio

## Problema

El apex (`marotodiego.com`) se resuelve con un API Gateway MOCK (`terraform/portfolio.tf`) que solo define el método en el recurso raíz y responde con un `Location` fijo:

```hcl
"method.response.header.Location" = "'https://www.${var.domain_name}'"
```

- `https://marotodiego.com/` → 301 a `https://www.marotodiego.com` ✔
- `https://marotodiego.com/<cualquier-ruta>` → **403** ✘

Tras [01](01-canonical-www.md) la web ya no genera enlaces al apex, pero cualquier enlace externo antiguo o escrito a mano (`marotodiego.com/sitemap.xml`, futuras `/work/...`) termina en un error. Además, el redirect pierde la ruta y la query, así que los UTMs ([07](07-analytics.md)) se perderían si alguien enlaza al apex.

## Mejora

Sustituir el API Gateway por una redirección que conserve ruta y query. Opciones, de más simple a más compleja:

1. **CloudFront Function en una distribución para el apex** (recomendada): un `viewer-request` de pocas líneas que devuelve `301` a `https://www.marotodiego.com${uri}${querystring}`. Sin API Gateway, sin integraciones MOCK y con coste prácticamente nulo.
2. **Bucket S3 con `redirect_all_requests_to`** detrás de CloudFront (necesario para HTTPS). Conserva la ruta, pero añade un bucket más.
3. Mantener API Gateway y añadir un recurso `{proxy+}` con mapeo del path. Funciona, pero sigue siendo la opción más rebuscada.

Así se eliminan además varios recursos de Terraform (rest api, methods, integration, deployment, stage, domain).

## Verificación

```bash
curl -sI https://marotodiego.com/sitemap.xml?utm_source=test | grep -i location
# → https://www.marotodiego.com/sitemap.xml?utm_source=test
```
