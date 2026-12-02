# 06 — Search Console y Bing Webmaster

**Estado:** pendiente · **Tipo:** medición · **Impacto:** alto (sin esto no hay visibilidad)

## Problema

No hay ninguna herramienta de buscadores conectada. No sabemos:

- si la página está indexada, ni con qué URL canónica;
- con qué búsquedas aparece, cuántas impresiones tiene ni su CTR;
- si el sitemap se procesa o hay errores de rastreo.

Sin estos datos no se puede evaluar si el contenido nuevo ([08](08-case-study-pages.md)) funciona.

## Mejora

1. **Google Search Console**: propiedad de tipo _dominio_ (`marotodiego.com`), que cubre apex y `www`. Verificación con un registro TXT en Route53, gestionado en Terraform:

   ```hcl
   resource "aws_route53_record" "google_site_verification" {
     zone_id = data.aws_route53_zone.portfolio.zone_id
     name    = data.aws_route53_zone.portfolio.name
     type    = "TXT"
     ttl     = 300
     records = ["google-site-verification=<token>"]
   }
   ```

   Si ya existe un TXT en el apex (SPF del correo, por ejemplo), hay que **añadirlo al mismo registro**: Route53 solo admite un registro TXT por nombre.

2. Enviar `https://www.marotodiego.com/sitemap.xml`.
3. **Bing Webmaster Tools**: importar desde Search Console (un clic). Bing alimenta también a DuckDuckGo y a parte de las respuestas de ChatGPT y Copilot.

## Verificación

- Inspección de URL en Search Console: "URL is on Google" y canonical elegido por Google = `https://www.marotodiego.com/`.
- Informe de sitemaps: estado "Success".
