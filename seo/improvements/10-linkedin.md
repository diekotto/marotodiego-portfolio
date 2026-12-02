# 10 — LinkedIn: perfil y Service Page

**Estado:** pendiente · **Tipo:** canal · **Impacto:** alto a corto plazo

## Problema

LinkedIn es el canal con más probabilidad de traer clientes B2B a corto plazo, y el CV exportado de LinkedIn muestra que el perfil no está alineado con el posicionamiento de la web:

- Titular "AWS Architect", sin "freelance" ni disponibilidad.
- "Top Skills" (Business Strategy, AI, Prompt Engineering) que no reflejan lo que se vende (plataformas cloud, CI/CD, seguridad).
- El resumen no menciona la modalidad freelance, el trabajo remoto para cualquier país ni la facturación UE.
- Sin Service Page: no aparece en las búsquedas de servicios ni recibe peticiones de presupuesto.

## Mejora

1. **Titular** alineado con la web, por ejemplo:
   `Freelance Cloud & DevOps Architect · AWS · Azure · Kubernetes · CI/CD & platform security · Remote, worldwide`
2. **About**: reutilizar el resumen y los servicios de la web (`lib/content.ts`), terminando con modalidad, idiomas, facturación y el enlace.
3. **Top Skills**: AWS, Terraform, Kubernetes, GitHub Actions, Cloud Security.
4. **Service Page** de LinkedIn ("Open to → Providing services"): servicios de Cloud Consulting, DevOps, IT Consulting y Cybersecurity, con remoto activado. Habilita las peticiones de presupuesto entrantes.
5. **Featured**: la web, AI Pull Review y, cuando existan, los casos de [08](08-case-study-pages.md).
6. **Website**: `https://www.marotodiego.com/?utm_source=linkedin&utm_medium=profile`.
7. **Ritmo de publicación**: un post por semana o cada dos semanas, derivado de los casos y posts técnicos ([11](11-devto-canonical.md)).

## Verificación

- Visitas desde `utm_source=linkedin` en la analítica ([07](07-analytics.md)).
- Peticiones recibidas a través de la Service Page.
