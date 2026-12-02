# 04 — Content-type de imágenes generadas

**Estado:** hecho (pendiente de desplegar) · **Tipo:** técnica · **Impacto:** alto (previsualizaciones sociales)

## Problema

Next exporta `opengraph-image` y `apple-icon` como PNG **sin extensión** y en rutas que no cambian entre builds. `aws s3 sync` deduce el `Content-Type` por la extensión, así que los subía como `binary/octet-stream` y con `Cache-Control: max-age=31536000, immutable`.

- Algunos crawlers sociales rechazan una imagen OG que no se sirve como `image/*`.
- Con `immutable` en una ruta que no cambia, al rediseñar la imagen las cachés pueden seguir sirviendo la antigua durante meses.

## Mejora

`scripts/release.sh`: después de los `sync`, vuelve a subir ambos ficheros con:

```bash
aws s3 cp "out/$img" "${BUCKET}${img}" \
  --content-type image/png --cache-control "max-age=0,no-cache,no-store,must-revalidate"
```

El script falla si alguno de los dos no existe en `out/`. `scripts/serve.mjs` también los sirve como `image/png` para que el preview local se comporte igual.

## Verificación

```bash
curl -sI https://www.marotodiego.com/opengraph-image | grep -i -E 'content-type|cache-control'
```

Debe devolver `image/png` y `no-cache`.
