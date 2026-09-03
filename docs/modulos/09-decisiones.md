# 09 — Decisiones (ADR ligero)

> Dueño: por qué se eligió cada camino. Formato: contexto → decisión → consecuencia.

## ADR-01 — HeroDecor en vez de HeroCalCard (2026-09)

Mock browser genérico (`tudominio.cl`) en lugar de mini-calendario con disponibilidad. Motivo: sin backend no hay dato real de huecos; un calendario falso daña confianza. Consecuencia: falta el 2º punto de conversión mid-page (pendiente en [08](08-checklist.md)).

## ADR-02 — Claro/oscuro idénticos en estructura (2026-09)

Sin clases `dark:` estructurales; el color lo aportan los tokens. Transición animada 450ms. Consecuencia: menos código, QA único de layout.

## ADR-03 — Contraste en texto, no en fondos (2026-09)

Fondos en valores claros originales; legibilidad vía colores de texto (`green-700` + `dark:text-*-400`). Se revirtieron opacidades oscuras en fondos. Consecuencia: tokens de color intactos.

## ADR-04 — Sin logo D en Navbar (2026-09)

Solo marca tipográfica, siempre visible (antes oculta en móvil). Consecuencia: test de Navbar actualizado.

## ADR-05 — `_disabled/` y `ProjectCardCompact` eliminados (2026-09)

Código muerto (0 imports). Consecuencia: limpieza de ignores en ESLint/Vitest.

## ADR-06 — `IconBox` unificado (2026-09)

Un solo contenedor de icono para 7 usos. Consecuencia: cambios de estilo en un lugar.

## ADR-07 — Sticky CTA con offset medido (2026-09)

`--sticky-cta-bottom` desde la nav real en vez de `bottom-16` fijo. Consecuencia: sin solapes en iPhones con notch; requiere JS (fallback 64px).

## ADR-08 — Depuración de huérfanos (2026-09)

Eliminados `StickyMobileCTALink` (solo lo usaba su test, fallback nunca activado) y la lógica de consentimiento duplicada: `CookieBanner` y `Analytics` ahora usan `lib/consent.ts` (antes cada uno redefinía `STORAGE_KEY` + lectura). Consecuencia: una sola fuente para `dozelix:consent`.
