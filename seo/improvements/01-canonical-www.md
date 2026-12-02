# 01 — Origen canónico en www

**Estado:** hecho (pendiente de desplegar) · **Tipo:** técnica · **Impacto:** crítico

## Problema

Toda la web declaraba `https://marotodiego.com` (apex) como origen: `metadataBase`, `canonical`, `og:url`, `og:image`, el `Sitemap:` de `robots.txt` y las URLs del `sitemap.xml`.

El apex se sirve con un API Gateway MOCK que solo redirige `/` → `https://www.marotodiego.com` y devuelve **403 en cualquier otra ruta**. Comprobado en producción:

```
https://marotodiego.com/                 → 301 a www
https://marotodiego.com/opengraph-image  → 403
https://marotodiego.com/sitemap.xml      → 403
```

Consecuencias:

- **Previsualizaciones sociales rotas**: LinkedIn, Slack, X o WhatsApp no podían descargar la imagen OG.
- **Sitemap inaccesible** para los buscadores.
- **Señales contradictorias**: el canonical apuntaba a una URL que redirige a otra.

## Mejora

Origen canónico único en `lib/content.ts`:

```ts
export const siteUrl = 'https://www.marotodiego.com';
```

Lo consumen `app/layout.tsx` (metadata y JSON-LD), `app/robots.ts` y `app/sitemap.ts`. Ninguna URL generada apunta ya al apex.

## Verificación

- `out/index.html`: `canonical`, `og:url` y `og:image` en `www`.
- `out/robots.txt` y `out/sitemap.xml` en `www`.
- Tras desplegar: pasar la URL por el [Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/) para forzar que vuelva a leer la tarjeta.

Relacionado: [05](05-apex-redirect-path.md) para que los enlaces antiguos al apex dejen de dar 403.
