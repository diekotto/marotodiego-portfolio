# 07 — Analítica sin cookies y UTMs

**Estado:** pendiente (falta elegir herramienta) · **Tipo:** medición · **Impacto:** alto

## Problema

La web no mide nada. Si lanzamos una campaña (LinkedIn, dev.to, plataformas) no sabremos qué canal trae visitas ni cuál trae contactos. Tampoco cuántos visitantes llegan a pulsar "Start a project".

Restricción: una herramienta con cookies o datos personales obliga a poner un banner de consentimiento (RGPD/ePrivacy), que estropea la experiencia y el diseño.

## Mejora

1. **Analítica sin cookies**, un único script ligero. Opciones:

   - **GoatCounter**: open source y gratis para uso personal; también se puede autoalojar.
   - **Cloudflare Web Analytics**: gratis, pero añade la dependencia de Cloudflare.
   - **Plausible**: de pago, con el panel más completo.

   Criterios: sin cookies, script de menos de 5 KB, con eventos personalizados.

2. **Evento de conversión** en los enlaces `mailto:` ("Start a project", "Hire me", email de contacto). Es el KPI real.

3. **UTMs** en todo lo que publiquemos:

   ```
   https://www.marotodiego.com/?utm_source=linkedin&utm_medium=post&utm_campaign=github-migration
   ```

   Convención: `utm_source` = plataforma, `utm_medium` = post/profile/listing, `utm_campaign` = tema o caso.

4. **Opcional**: un `subject` distinto en el `mailto` según la sección, para saber desde dónde contacta la gente aunque bloquee la analítica.

## Verificación

- El panel muestra visitas por fuente con UTMs.
- Pulsar "Start a project" registra el evento.
- No se crea ninguna cookie (DevTools → Application → Cookies, vacío).
