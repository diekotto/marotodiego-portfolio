# 04 — Imágenes generadas y caché del sitemap

**Estado** · La imagen de la home y el icono ya responden como PNG en producción. El cambio de caché y la imagen del caso están pendientes de desplegar.

Next exporta las imágenes sociales generadas y `apple-icon` como PNG sin extensión. [`scripts/release.sh`](../../scripts/release.sh) sube esos archivos con `Content-Type: image/png`. Reserva el caché `immutable` para los recursos de `_next/static` y vuelve a subir `robots.txt` y `sitemap.xml` con el tipo correcto y `no-cache`, incluso si S3 omitiría una actualización que solo cambia los metadatos.

En el primer despliegue tras este cambio, pasar `CLOUDFRONT_DISTRIBUTION_ID` para invalidar el contenido anterior del CDN. Las cachés de cliente y las tarjetas guardadas por plataformas externas pueden requerir su propia revalidación.

```bash
curl -fsSI https://www.marotodiego.com/robots.txt
curl -fsSI https://www.marotodiego.com/sitemap.xml
curl -fsSI https://www.marotodiego.com/work/github-migration/opengraph-image
```
