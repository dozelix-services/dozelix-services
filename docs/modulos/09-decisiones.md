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

## ADR-09 — Estandarización de pruebas ISO/IEC 29119-3 (2026-09-12)

**Contexto:** la documentación de pruebas era implícita (suites Vitest sin plan, sin casos ni resúmenes). Se pidió estandarizar bajo "ISO/IEC 829", norma ya obsoleta.

**Decisión:** adoptar la norma **vigente** `ISO/IEC/IEEE 29119-3:2021` (Test documentation), guardando alias de los 8 documentos **IEEE 829-2008**. La documentación de testing vive en `docs/testing/` (paralela a 4+1, sin mezclar). Los logs reales se generan en CI (`pnpm test:ci` → junit/json/coverage) y **no se versionan**; incidentes en `07-incidentes.md` (híbrido ligero, 1 persona dev+QA).

**Consecuencia:** 8 documentos + trazabilidad con `REQ-001..010` y `E1-E4`; regla de mantenimiento en `docs/README.md` (todo PR que toque `src/` actualiza casos/trazabilidad). Se rechazó Playwright/E2E por hardware N4100 y solo-1-rol.
