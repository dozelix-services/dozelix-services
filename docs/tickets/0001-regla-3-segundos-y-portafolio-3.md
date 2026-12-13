# 0001 — Regla de 3 segundos + portafolio de 3 destacados

Pedido de Samuel (2026-12-13).

## Regla de 3 segundos (< 3 s para cargar, saber qué hace la web y acceder al servicio)

Diagnóstico medido antes del cambio:

- Red de producción sana: TTFB ~0,5 s, HTML gzip 16.937 B (curl, `www.dozelix.cl`).
- El subtítulo del hero se tipeaba con `TypeWriter` (2 chars/40 ms): la frase
  que explica el servicio tardaba **3,48 s** en completarse, sin contar hidratación.
- El banner de cookies aparecía a los **800 ms** y en móvil tapa la navegación
  inferior donde vive el contacto.
- La navbar no tenía CTA directo al servicio; `HeroDecor` (decorativo) se
  renderizaba también en móvil.

Criterios de aceptación:

- [x] El subtítulo del hero es texto completo en SSR, visible en el primer paint.
- [x] El H1 dice qué se vende en la primera lectura ("Páginas web y tiendas
      online…") y el subtítulo baja a ~22 palabras escaneables.
- [x] El banner de cookies aparece recién a los 3.000 ms.
- [x] Navbar con CTA persistente "Agendar asesoría" → `/contacto` (≥sm).
- [x] Hero móvil más compacto (`py-8`) y decoración solo en `lg+`.

## Portafolio: exactamente 3 proyectos, ni uno más ni uno menos

Los más destacados, en este orden:

1. `huachi-sport`
2. `flotador`
3. `dozelix-services`

`easml-framework` quedó fuera del portafolio.

Criterios de aceptación:

- [x] `proyectos.length === 3`, slugs exactos en orden 1-2-3, todos `featured`.
- [x] Test de aceptación en `src/data/__tests__/portfolio.test.ts` que fija
      largo, slugs, orden y destacados; `ProjectGrid` muestra los 3 títulos.
- [x] Grilla en 3 columnas en `lg` (los tres con igual tratamiento destacado).

Seam de verificación: `pnpm typecheck && pnpm lint && pnpm test:run`.
