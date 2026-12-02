# 08 — Página de oferta y caso de migración

**Estado** · Página disponible en el repo. Pendiente de revisar el contenido y publicar.

La primera página combina el caso de más de 2.000 repositorios y una evaluación para equipos con una migración prevista. El usuario puede leer el caso, ver los entregables y enviar un correo con el alcance, el plazo y la restricción principal. La home enlaza al caso desde **Selected work**.

La versión inicial usa hechos que ya figuran en el portfolio. Para ampliarla, confirmar la responsabilidad concreta de Diego, la edición de Bitbucket y GitHub, las restricciones que afectaron a la entrega y los resultados que se puedan acreditar. Publicar métricas o detalles de cliente solo cuando estén comprobados y se puedan compartir. La extensión viene determinada por lo que un comprador necesita entender.

[`/work/github-migration`](../../app/work/github-migration/page.tsx) define su canonical, título y descripción. Tiene una imagen social propia y una entrada en el sitemap. El [punto 05](05-apex-redirect-path.md) documenta cómo verificar que la ruta funcione al entrar directamente por CloudFront.

Tras el despliegue, comprobar que Google puede inspeccionar la URL e identificar las consultas que generan impresiones. Las [conversaciones cualificadas](07-analytics.md) guían la decisión de ampliar la página o desarrollar los siguientes casos de banca, identidades y plataforma.
