# 03 — Especificación de Casos de Prueba (Test Case Specification)

---
id: TEST-CASE-SPEC-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.3)
version: 1.0.0
estado: vigente
autor: dozelix
fecha: 2026-09-12
---

> Diseño por **comportamiento de usuario y riesgo** (no 1:1 por suite). Cada TC traza a una o más suites Vitest (ver [trazabilidad](trazabilidad.md)). Plantilla reutilizable en [plantillas/caso.tpl.md](plantillas/caso.tpl.md).

## Matriz de casos

| TC | Requisito | Nivel | Tipo | Comportamiento cubierto | Suite(s) responsable(s) |
|---|---|---|---|---|---|
| TC-001 | E1 | integración | funcional | Conversión móvil: CTA → popup Cal → `/gracias` | `CalEmbed.test.tsx`, `ContactoClient.test.tsx`, `Hero.test.tsx` |
| TC-002 | E1 | unit | funcional | Landing `/` renderiza Hero + Servicios + FAQ + CTA | `pages.test.tsx`, `site.test.ts` |
| TC-003 | E2 | integración | funcional | Flujo comparativo: `/servicios` → `/portafolio` → `/contacto` | `Navbar.test.tsx`, `pages.test.tsx`, `services.test.ts`, `portfolio.test.ts` |
| TC-004 | REQ-001 | sistema | funcional | Build de producción OK y rutas prerenderizadas | `pages.test.tsx`, `pnpm build` (CI) |
| TC-005 | REQ-002 | sistema | accesibilidad | Navegación por teclado y `SkipLink` visible | `SkipLink.test.tsx`, `Navbar.test.tsx`, lint `jsx-a11y` |
| TC-006 | E3 | integración | funcional | Retorno dudoso: FAQ → sobre mí → contacto | `FAQ.test.tsx`, `pages.test.tsx` |
| TC-007 | E4 | integración | funcional | Banner de cookies, delay 800ms y decisión | `CookieBanner.test.tsx` |
| TC-008 | E4 | integración | funcional | Plausible solo con consentimiento analytics | `Analytics.test.tsx`, `analytics.test.ts` |
| TC-009 | E4 | unit | funcional | `readConsent`/`writeConsent` + evento `dozelix:consent` | `consent.test.ts` |
| TC-010 | REQ-003 | unit | funcional | `cn()` combina clases sin conflicto | `utils.test.ts` |
| TC-011 | REQ-004 | unit | funcional | Alternancia claro/oscuro + persistencia tema | `ThemeToggle.test.tsx`, `theme.ts` |
| TC-012 | REQ-005 | unit | datos | 6 servicios con invariantes (título, icono, CTA) | `services.test.ts` |
| TC-013 | REQ-006 | unit | datos | Invariantes de proyectos del portafolio | `portfolio.test.ts` |
| TC-014 | REQ-007 | sistema | seguridad | CSP estricto + redirecciones `middleware` | `middleware.test.ts` |
| TC-015 | REQ-008 | sistema | SEO | OG image generada + sitemap/robots | `opengraph-image.test.tsx`, `pages.test.tsx` |
| TC-016 | REQ-009 | sistema | rendimiento | CLS/LCP sin regresión vs línea base | Manual Lighthouse (no CI) |
| TC-017 | E1 | integración | funcional | CTA sticky móvil y bottom nav no se solapan | `StickyMobileCTA.test.tsx`, `MobileBottomNav.test.tsx` |
| TC-018 | E1 | unit | funcional | Typing animación + Botón con variantes | `TypeWriter.test.tsx`, `Button.test.tsx` |
| TC-019 | REQ-010 | unit | funcional | Footer RSC + tarjeta/carta de servicio | `Footer.test.tsx`, `Card.test.tsx`, `CTA.test.tsx` |

> REQ-001…REQ-010: requisitos de calidad técnicos creados en [trazabilidad](trazabilidad.md) para complementar E1–E4 (no hay requisitos funcionales de negocio formales en el repo).

## Detalle — casos clave (high-risk)

### TC-001 — Conversión móvil (E1)

- **Precondiciones:** consent listo o sin banner; Cal.com mockeado.
- **Pasos:** 1) render `/` móvil → 2) click `Agendar asesoría gratis` en CTA → 3) verificar `getCalApi` llamado → 4) navega `/gracias`.
- **Esperado:** evento de calendario abre y ruta de gracias existe. Ver `CalEmbed.test.tsx:37-46`.

### TC-007 — Consentimiento banner (E4)

- **Precondiciones:** `localStorage` limpio.
- **Pasos:** 1) render → 2) wait 800ms → 3) click `Aceptar` → 4) leer `dozelix:consent`.
- **Esperado:** JSON `{necessary, analytics, decided}` guardado y evento disparado una vez. Ver `consent.test.ts:27`.

### TC-016 — Salud de rendimiento (REQ-009)

- **Precondiciones:** `main` desplegado en Vercel.
- **Pasos:** 1) Lighthouse mobile → 2) registrar CLS/LCP/TBT.
- **Esperado:** sin regresión CLS ≥ 0.1 ni LCP ≥ 0.5s respecto a línea base `CHANGELOG.md` (perf 0.6-0.7, CLS ≤ 0.28).

### TC-014 — Middleware/seguridad (REQ-007)

- **Precondiciones:** entorno CI.
- **Pasos:** 1) correr `middleware.test.ts` → 2) verificar CSP headers + excepciones Cal.com/Plausible.
- **Esperado:** headers presentes; redirects correctos; sin cabecera rota por `vercel.json` rewrites.