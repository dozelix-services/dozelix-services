# Trazabilidad de Pruebas (Traceability Matrix)

---
id: TRACE-MATRIX-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4)
version: 1.0.0
estado: vigente
autor: dozelix
fecha: 2026-09-12
---

> Mapea **requisito → caso de prueba → suite Vitest → cobertura**. Requisitos de negocio: E1-E4 (`docs/modulos/02-escenarios.md:35`). Requisitos técnicos de calidad: REQ-001…REQ-010 (creados aquí al no existir un backlog formal).

## Requisitos de negocio (reutilizados E1-E4)

| Req | Escenario | Cobertura (TC) |
|---|---|---|
| E1 | Móvil frío → booking | TC-001, TC-002, TC-017, TC-018 |
| E2 | Desktop comparativo | TC-003, TC-004 |
| E3 | Retorno dudoso | TC-006 |
| E4 | Consentimiento | TC-007, TC-008, TC-009 |

## Requisitos técnicos (creados REQ-001…010)

| Req | Requisito | Cobertura (TC) |
|---|---|---|
| REQ-001 | Build y rutas de producción servibles | TC-004 |
| REQ-002 | Accesibilidad (teclado, skip link) | TC-005 |
| REQ-003 | Utilidad `cn()` correcta | TC-010 |
| REQ-004 | Alternancia y persistencia de tema | TC-011 |
| REQ-005 | Contenido de servicios consistente | TC-012 |
| REQ-006 | Contenido de portafolio consistente | TC-013 |
| REQ-007 | Middleware/seguridad (CSP) | TC-014 |
| REQ-008 | SEO (OG image, sitemap, robots) | TC-015 |
| REQ-009 | Rendimiento sin regresión | TC-016 |
| REQ-010 | Componentes de layout/UI correctos | TC-019 |

## Matriz TC ↔ Suite

| TC | Nivel | Suites Vitest (archivo → nº tests) | Estado |
|---|---|---|---|
| TC-001 | integración | `src/components/ui/__tests__/CalEmbed.test.tsx` (5) · `src/app/__tests__/ContactoClient.test.tsx` (3) · `src/components/sections/__tests__/Hero.test.tsx` (1) | OK |
| TC-002 | unit | `src/app/__tests__/pages.test.tsx` (6) · `src/data/__tests__/site.test.ts` (4) | OK |
| TC-003 | integración | `src/components/layout/__tests__/Navbar.test.tsx` (3) · `src/data/__tests__/services.test.ts` (3) · `src/data/__tests__/portfolio.test.ts` (7) | OK |
| TC-004 | sistema | `src/app/__tests__/pages.test.tsx` (6) + `pnpm build` CI | OK |
| TC-005 | sistema | `src/components/ui/__tests__/SkipLink.test.tsx` (1) · `Navbar.test.tsx` (3) · lint `jsx-a11y` | OK |
| TC-006 | integración | `src/components/sections/__tests__/FAQ.test.tsx` (1) · `pages.test.tsx` (6) | OK |
| TC-007 | integración | `src/components/ui/__tests__/CookieBanner.test.tsx` (7) | OK |
| TC-008 | integración | `src/components/analytics/__tests__/Analytics.test.tsx` (6) · `src/lib/__tests__/analytics.test.ts` (6) | OK |
| TC-009 | unit | `src/lib/__tests__/consent.test.ts` (5) | OK |
| TC-010 | unit | `src/lib/__tests__/utils.test.ts` (8) | OK |
| TC-011 | unit | `src/components/layout/__tests__/Navbar.test.tsx` (3) renderiza `ThemeToggle` (`Navbar.tsx:49`); `src/lib/theme.ts` | OK |
| TC-012 | unit | `src/data/__tests__/services.test.ts` (3) | OK |
| TC-013 | unit | `src/data/__tests__/portfolio.test.ts` (7) | OK |
| TC-014 | sistema | `src/app/__tests__/middleware.test.ts` (3) | OK |
| TC-015 | sistema | `src/app/__tests__/opengraph-image.test.tsx` (3) · `pages.test.tsx` (6) | OK |
| TC-016 | sistema | Manual Lighthouse (`CHANGELOG.md:37`) | OK |
| TC-017 | integración | `src/components/layout/__tests__/StickyMobileCTA.test.tsx` (2) · `MobileBottomNav.test.tsx` (2) | OK |
| TC-018 | unit | `src/components/ui/__tests__/TypeWriter.test.tsx` (4) · `Button.test.tsx` (5) | OK |
| TC-019 | unit | `src/components/layout/__tests__/Footer.test.tsx` (1) · `Card.test.tsx` (4) · `CTA.test.tsx` (1) | OK |

> `ThemeToggle` no tiene suite propia; se cubre indirectamente vía `Navbar.test.tsx` (render en `Navbar.tsx:49`), reflejado en la cobertura de `theme.ts` (54% stmts) y del propio toggle (70% stmts).

## Cierre de cobertura de casos

| Suites | 24/24 (100%) |
|---|---|
| Tests | 91/91 |
| Sistema manual | TC-004, TC-005, TC-014, TC-015, TC-016 ✔ |

## Regla de mantenimiento

Tras cualquier PR que toque `src/`: re-ejecutar `pnpm test:run`, verificar la suite modificada sigue trazada aquí y actualizar cobertura del caso afectado (regla `docs/README.md:35`).