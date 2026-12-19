# 0006 — Marca personal (Samuel) en reemplazo de la voz de empresa

Pedido de Samuel (2026-12-18): «de momento soy solo yo, como startup; la
página debe representarme a mí como marca personal». La versión de empresa
queda congelada en el tag `empresa-2026-12-18` (sobre `main` @ `c3913ff`,
subido a `origin`, sin rama extra).

## Decisiones (Samuel, 2026-12-18)

- **Ruta**: vuelve `/sobre-mi` («Sobre mí»); `/empresa` redirige ahí
  (permanente, en `next.config.ts`, única fuente de redirects).
- **Nombre visible**: solo «Samuel» (sin apellido). Dozelix services sigue
  siendo la marca comercial.
- **Voz**: primera persona singular en todo el sitio («creo», «entrego»,
  «respondo»), incluidos legales. Nada de plural de empresa ni «la empresa».

## Alcance

- `src/app/sobre-mi/page.tsx` reemplaza a `empresa/page.tsx` (misma
  estructura y mapa); nav escritorio/móvil, footer y sitemap apuntan a
  `/sobre-mi`.
- `src/data/site.ts` (bio, descripción, keywords), hero, FAQ (+ JSON-LD
  espejo en home), servicios, contacto, portafolio, gracias, banner de
  cookies, privacidad y términos en singular; OG deja de decir «tienda».
- `docs/identidad-marca.md` (sección Voz de marca) y `AGENTS.md` del
  proyecto quedan alineados; el registro histórico de
  `docs/diseno-anti-slop.md` no se reescribe.

## Criterios de aceptación

- [x] `grep` sin plural de empresa en copy visible de `src/`:
      `creamos|trabajamos|entregamos|respondemos|nuestr|cuéntanos` (fuera
      de tests del honeypot `empresa` del formulario, que no es copy).
- [x] `/empresa` → `/sobre-mi` permanente; `/sobre-mi` es la canónica.
- [x] `pnpm typecheck`, `pnpm lint` y `pnpm test:run` en verde.

Seam de verificación: barrido `grep` anterior + `pnpm test:run` +
revisión visual de `/sobre-mi` en claro/oscuro.
