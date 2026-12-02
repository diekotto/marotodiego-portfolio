# 03 — Datos estructurados JSON-LD

**Estado:** hecho (pendiente de desplegar) · **Tipo:** on-page · **Impacto:** medio

## Problema

Solo había un nodo `Person` básico (nombre, puesto, email, localidad, perfiles). Para buscadores y respuestas de IA (Google AI Overviews, ChatGPT, Perplexity), eso describe un CV, no un **servicio contratable**: faltaban el área de servicio, los servicios, los idiomas y las formas de pago.

## Mejora

`@graph` en `app/layout.tsx` con dos nodos enlazados por `@id`:

- **`Person`**: añade `knowsLanguage` (es, en) y `knowsAbout` (AWS, Azure, Kubernetes, Terraform, GitHub Actions, CI/CD, platform engineering, cloud security).
- **`ProfessionalService`**: `areaServed: Worldwide`, `currenciesAccepted`, `paymentAccepted`, imagen y un `OfferCatalog` generado desde `services` en `lib/content.ts`. Si cambian los servicios en la web, el JSON-LD se actualiza solo.

## Verificación

- [Rich Results Test](https://search.google.com/test/rich-results) y [Schema Markup Validator](https://validator.schema.org/) sobre `https://www.marotodiego.com` tras desplegar.
- Mantener coherencia: si cambian las formas de pago o los idiomas en `lib/content.ts`, revisar también este bloque.
