# 08 — Páginas de casos (multi-página)

**Estado:** pendiente (faltan los detalles publicables de cada caso) · **Tipo:** contenido · **Impacto:** el más alto a medio plazo

## Problema

La web es una sola URL. Todo el contenido compite por la misma página y no hay forma de posicionar temas concretos. "Selected work" resume cada caso en dos líneas: suficiente para convencer a quien ya está en la web, pero insuficiente para que Google la muestre a quien busca ese problema.

Las búsquedas long-tail con intención de compra ("bitbucket to github migration consultant", "jenkins to github actions migration at scale", "enterprise LLM gateway audit logging") necesitan una página dedicada que responda a esa búsqueda.

## Mejora

Estructura estática con una página por caso:

```
app/work/[slug]/page.tsx     # generateStaticParams + generateMetadata por caso
lib/cases.ts                 # contenido de cada caso (o content/cases/*.md)
```

- Cada caso con su `title`, `description`, canonical, imagen OG propia (`opengraph-image.tsx` por ruta) y JSON-LD `Article`.
- La sección "Selected work" de la home enlaza a cada caso.
- `sitemap.ts` genera una entrada por caso con su `lastModified` real (no `new Date()`).

Estructura de cada caso, de 800 a 1.500 palabras:

1. **Contexto**: sector, tamaño y restricciones (regulación, plazos), anonimizado.
2. **Problema**: en los términos en que lo buscaría el cliente.
3. **Enfoque**: decisiones técnicas y por qué se descartaron alternativas.
4. **Resultado**: cifras (repos, tiempos, incidentes) y lo que mejoró.
5. **Qué me llevaría a tu caso**: una llamada a contactar específica.

Orden de casos:

1. Migración de más de 2.000 repos Bitbucket → GitHub y Jenkins → GitHub Actions.
2. Gateway seguro de IA para empleados de banca.
3. Gestión de secretos y credenciales temporales en CI/CD.

## Datos necesarios por caso

Duración, tamaño del equipo, problemas reales que surgieron, cifras publicables y si se puede mencionar el sector y el país.

## Verificación

- Cada caso indexado en Search Console ([06](06-search-console.md)) con su propio canonical.
- Impresiones para consultas relacionadas con el tema a los 2–3 meses.
