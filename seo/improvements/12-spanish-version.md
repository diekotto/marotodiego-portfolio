# 12 — Versión en español (evaluar)

**Estado:** a evaluar · **Tipo:** contenido · **Impacto:** incierto, coste de mantenimiento alto

## Problema

La web está solo en inglés. Es lo correcto para el mercado global, pero deja fuera las búsquedas en español (España y Latinoamérica), donde la competencia es mucho menor: "arquitecto cloud freelance", "consultor DevOps freelance", "migración Jenkins a GitHub Actions".

## Mejora propuesta

No traducir toda la web de entrada. Duplicar el contenido duplica el mantenimiento, y cada cambio en `lib/content.ts` habría que hacerlo dos veces.

Enfoque gradual:

1. Primero, los casos en inglés ([08](08-case-study-pages.md)) y la medición ([06](06-search-console.md), [07](07-analytics.md)).
2. Si los datos muestran interés hispanohablante (visitas, consultas o contactos desde España o Latinoamérica), traducir **solo los casos** a `/es/work/<slug>`, con `hreflang` entre versiones.
3. La home en español solo si lo anterior funciona.

Implementación técnica cuando toque: `alternates.languages` en `generateMetadata`, `<html lang>` por ruta y entradas `hreflang` en el sitemap.

## Criterio de decisión

Revisar a los 3 meses de tener Search Console y analítica: si más del 15–20 % del tráfico o de los contactos viene de países hispanohablantes, adelante.
