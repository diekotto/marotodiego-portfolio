# 09 — Backlinks desde propiedades propias

**Estado:** pendiente · **Tipo:** off-page · **Impacto:** medio, coste casi nulo

## Problema

El dominio tiene muy pocos enlaces entrantes, aunque hay varias propiedades con autoridad que controlamos directamente y que no enlazan (o no de forma consistente) a `www.marotodiego.com`. Los enlaces desde dominios de alta autoridad (github.com, linkedin.com, dev.to) ayudan a que Google descubra y confíe en el dominio, y además traen visitas reales.

## Mejora

Revisar y completar, siempre con `https://www.marotodiego.com` (nunca el apex, ver [05](05-apex-redirect-path.md)):

- [ ] **Perfil de GitHub**: campo "Website" y un README de perfil (`diekotto/diekotto`) con una línea de disponibilidad freelance y el enlace.
- [ ] **README de cada repo propio** (ai-pull-review, code-digest-action, sonar-scanner-analysis, repository-dispatch, redlock-k8s-laboratory): una sección "Author" con el enlace. También el campo "Website" del repo.
- [ ] **GitHub Marketplace**: publicar AI Pull Review y las demás Actions con enlace al autor.
- [ ] **npm** (`@diekotto/code-digest`): campos `homepage` y `author.url` en `package.json`.
- [ ] **LinkedIn**: campo "Website" del perfil (ver [10](10-linkedin.md)).
- [ ] **dev.to**: campo "Website URL" del perfil.
- [ ] **Ready Tensor**: enlace en la página del proyecto o el perfil, si lo permite.
- [ ] **Perfiles en plataformas** (Malt, Contra, Braintrust...): enlace a la web donde se permita.

## Verificación

Search Console → Links → Top linking sites: deberían aparecer github.com, dev.to, linkedin.com y npmjs.com en unas semanas.
