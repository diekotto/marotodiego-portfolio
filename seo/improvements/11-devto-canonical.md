# 11 — Cross-posting en dev.to con canonical

**Estado:** pendiente (depende de [08](08-case-study-pages.md)) · **Tipo:** canal · **Impacto:** medio

## Problema

El blog vive en dev.to. El contenido técnico trae visitas a dev.to, pero la autoridad SEO se queda en dev.to y no en el dominio propio. Si publicamos el mismo texto en la web y en dev.to sin marcar cuál es el original, Google puede elegir dev.to como canónico y la web pierde ese posicionamiento.

## Mejora

1. **El original vive en la web** (`/work/<slug>` o, más adelante, `/notes/<slug>`).
2. En dev.to, publicar la copia con `canonical_url` en el front matter:

   ```yaml
   ---
   title: Migrating 2,000+ repositories from Bitbucket to GitHub
   canonical_url: https://www.marotodiego.com/work/github-migration
   tags: devops, github, cicd, migration
   ---
   ```

   dev.to muestra "Originally published at..." y le indica a Google cuál es el original.

3. Al final de cada post de dev.to, una línea con la llamada a contactar y el enlace con UTMs (`utm_source=devto`).
4. Revisar los posts antiguos de dev.to: los que traten de los temas prioritarios pueden enlazar a la web desde el final.

## Verificación

- En Search Console, la URL de la web aparece como canónica para las consultas del tema.
- Visitas desde `utm_source=devto` en la analítica.
