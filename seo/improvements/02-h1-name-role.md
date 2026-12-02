# 02 — h1 con nombre y rol

**Estado:** hecho (pendiente de desplegar) · **Tipo:** on-page · **Impacto:** medio

## Problema

El `<h1>` era el titular comercial: "I design, secure and automate cloud platforms." No incluía ni el nombre ni "freelance", ni el rol que la gente busca ("Cloud & DevOps Architect"). Después del `<title>`, el `h1` es la señal on-page más fuerte sobre de qué trata la página.

## Mejora

En `components/hero.tsx` se intercambian las etiquetas sin cambiar el aspecto:

- `<h1>`: "Diego Maroto / Freelance Cloud & DevOps Architect" (la línea pequeña en mono).
- El titular grande pasa a ser un `<p>` con los mismos estilos.

La jerarquía queda así: `h1` dice quién eres y qué ofreces, los `h2` son las secciones y los `h3` los elementos.

## Verificación

`grep -o '<h1[^>]*>.*</h1>' out/index.html` debe mostrar el nombre y el rol.
