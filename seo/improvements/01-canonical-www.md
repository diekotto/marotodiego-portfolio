# 01 — Origen canónico en www

**Estado** · Verificado en producción.

El dominio canónico es `https://www.marotodiego.com`. Se define como `siteUrl` en [`lib/content.ts`](../../lib/content.ts). Las páginas declaran su URL canónica y social en sus metadatos. `robots.txt` y `sitemap.xml` usan el mismo origen.

Al desplegar una página, comprobar que el canonical apunta a la propia URL en `www`, que se incluye en el sitemap y que la imagen declarada en `og:image` devuelve `200` con `Content-Type: image/png`. El [Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/) permite comprobar su previsualización.

El [punto 05](05-apex-redirect-path.md) cubre los enlaces antiguos al dominio sin `www` y la conservación de sus parámetros.
