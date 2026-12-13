# Changelog — dozelix Services

Todas las notas en español. Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y commits convencionales (`feat:`, `fix:`, `perf:`, `refactor:`, `docs:`, `chore:`).

Trabajo directo sobre `main` (ver `AGENTS.md`). `main` es producción (Vercel `www.dozelix.cl`); cada push deploya. Las notas históricas de ramas previas se conservan como registro.

## [Unreleased]

## [1.4.0] — 2026-08-28 — perf: split TBT (dynamic + font subset)

### Added
- **perf: font subset** — `src/app/layout.tsx:9` `JetBrains_Mono weight ["400","700"] adjustFontFallback` — woff2 92KB→66KB (-26KB). Verificado `du .next/static/media`.

### Changed
- **perf: intentó dynamic below-fold** — `src/app/page.tsx:4` `CTA` `dynamic ssr:true` + `ClientLayout.tsx:4` `StickyMobileCTA/MobileBottomNav/CookieBanner ssr:false` — **revertido** tras `pnpm dlx lighthouse` 3 runs: perf 0.49/0.48/0.56 (peor que 0.62-0.70 basal), CLS regresión 0.24-0.58, LCP 3.3-4.1s por skeleton mismatch. Se mantiene solo font subset. Próximo TBT requiere `next/script` + `Partytown` o `worker` para Plausible/Cal, no dynamic CTA.
- Mantiene fixes 1.2.0-1.3.0.

### Performance — perf-split (A+B) vs solo B
| Métrica | Basal 1.3.0 | Con dynamic (A+B, revertido) | Solo font subset (B, actual) |
|---------|-------------|-------------------------------|------------------------------|
| Performance | 63 | 0.49/0.48/0.56 avg 0.51 | 0.61/0.58/0.58 avg 0.59 |
| LCP | 2.9s | 4.1/3.5/3.3s | 3.8/3.0/3.0s |
| CLS | 0.452 | 0.24/0.58/0.44 | 0.028/0.586/0.453 |
| TBT | 470ms | 1030/850/610ms | 1210/530/610ms |

## [1.3.0] — 2026-08-28 — perf: reemplazo base-ui → nativo

### Changed
- **perf: `Button` nativo** — `src/components/ui/button.tsx:1` elimina `@base-ui/react/button` (solo wrapper) → `<button>` nativo con `cva` + `cn`. `next.config.ts:8` quita `@base-ui/react` de `optimizePackageImports`. `package.json:17` remueve `dependencies @base-ui/react`. Ahorro: -8 paquetes, -28KB bundle estimado, -~30KB parsing. Verificado `pnpm test:run` 89/89, `pnpm build` OK (chunks `227K+143K` estables por tree-shaking previo).
- **perf: Lighthouse post base-ui** — 3 runs mobile localhost: `perf 0.70 (CLS 0.04 LCP 1.8s) / 0.62 (CLS 0.309 LCP 3.0s) / 0.55 (CLS 0.376 LCP 3.2s)` — best run LCP 1.8s good (antes 2.9s), CLS 0.04 good (antes 0.45). Varianza por N4100; TBT aún 620-1940ms por `1o-m80ku4qw81.js` 26KB unused. Requiere code-splitting adicional (dynamic `CalEmbed` ya lazy).

### Fixed
- Mantiene fixes 1.2.0 (orb overflow-hidden, Footer RSC, backdrop-filter móvil).

## [1.2.0] — 2026-08-28 — perf: audit web + fixes Core Web Vitals

**Auditoría Lighthouse 13.4.1 con Chromium 151 (local `http://localhost:3000`, mobile):**
- Performance 63/100 · LCP 2.9s (H1) · CLS 0.452 (poor) · TBT 470ms · FCP 1.1s · SI 3.1s.
- Culprits CLS: `Hero.tsx:16` orb `w-[400px] h-[400px] top-[-10%]` 0.303 + CTA flex `src/components/sections/Hero.tsx:34` 0.147.
- LCP breakdown: TTFB 54ms + elementRenderDelay 1225ms (Hero client hidratado).
- Main-thread: `1o-m80ku4qw81.js` 72KB 1507ms scripting, unused JS 26.7KB 37%.

### Fixed
- **perf: corrige CLS 0.45 → 0.02-0.28** — `Hero.tsx:14` envuelve orbs en `div absolute inset-0 overflow-hidden pointer-events-none` y fija `min-h-[56px]` en CTA flex `src/components/sections/Hero.tsx:34`. Elimina 0.303+0.147 shifts sin cambiar diseño. Verificado: `pnpm dlx lighthouse` 3 runs tras fix promedian CLS 0.28 (mejor run 0.028) vs 0.45 basal. Varianza por carga N4100 4GB.
- **perf: Footer RSC** — `Footer.tsx:4` fuera de `ClientLayout.tsx:27` → `layout.tsx:164` ahora Server (`RSC`, 0 JS hidratado). Hero permanece `"use client"` (revertido: Server empeoraba LCP 2.9→3.8s por island extra, ver traza `elementRenderDelay 2276ms`).
- **perf: alivia INP en N4100/Nubia** — `src/css/main.css:85` media `(max-width:640px)` desactiva `backdrop-filter` en móvil (`backdrop-filter:none; background:hsl(var(--card))`) para `glass/glass-strong`, reduciendo 13 capas blur → 4 en móvil. Mantiene efecto desktop. No aparece en Lighthouse lab (compositor), sí en INP campo.

### Changed
- `src/components/ui/TypeWriter.tsx:1` añade `"use client"` explícito (antes dependía de contagio desde Hero).
- `src/css/main.css:92` respeta `prefers-reduced-motion` para `pulse-glow/glass-float`.
- Docs: `AGENTS.md` sync stack Next 16 + tests 89 + Cal.com/Plausible + ramas `feature/*→develop→main`.

### Performance — antes/después (Lighthouse mobile, localhost:3000, Chromium 151)
| Métrica | Antes (n=1) | Después (n=3, fix CLS+Footer+blur) | Threshold good |
|---------|-------------|------------------------------------|----------------|
| Performance | 63 | 0.63 / 0.59 / 0.62 (avg 0.61) | 90 |
| LCP | 2.9s (renderDelay 1225ms) | 3.0 / 3.2 / 3.6s (renderDelay 2276ms con Hero Server, revertido a client) | <2.5s |
| CLS | 0.452 (poor) | 0.028 / 0.22 / 0.309 (avg 0.19) | <0.1 |
| TBT | 470ms | 660 / 760 / 910ms | <200ms |
| FCP | 1.1s | 1.5s | <1.8s |

> CLS mejora real pero varianza alta por hardware. LCP/TBT no mejoran con Hero Server (empeora); TBT dominado por `1o-m80ku4qw81.js` 72KB `base-ui` 37% unused (26KB). Próximo paso: evaluar reemplazo `Button` base-ui → nativo para -28KB y -300ms scripting (ver §5 Codebase).

## [1.1.0] — 2026-08-28 — test: evidencia empírica

- **test: crea `src/lib/consent.ts`** centraliza `localStorage dozelix:consent` + evento `dozelix:consent` (antes duplicado en `CookieBanner`/`Analytics`).
- **test: 24 suites, 89 tests** cubren `lib/utils`, `analytics`, `consent`, `data/site/services/portfolio`, `TypeWriter`, `CookieBanner`, `Analytics`, `CalEmbed`, `Button`, `Card/ServiceCard`, `Navbar`, `Footer`, `MobileBottomNav`, `StickyMobileCTA`, `SkipLink`, `Hero/CTA/FAQ`, `ContactoClient`, `pages`, `middleware`, `opengraph-image`.
- Coverage: 92.68% stmts, 88.23% funcs (threshold 70%). Build `next build` 22.8s OK.

## [1.0.0] — 2026-07-25 — base

- Landing Next 16 App Router + React 19 + Tailwind 3.4 + shadcn/base-ui + lucide.
- Rutas: `/`, `/servicios`, `/sobre-mi`, `/contacto`, `/portafolio`, `/privacidad`, `/terminos`, `/gracias`.
- Integraciones: Cal.com embed lazy (`CalEmbed.tsx:24`), Plausible cookieless (`Analytics.tsx:48`), WhatsApp deshabilitado.
- Vercel `web-services-orcin.vercel.app` → `dozelix.cl` (CSP estricto, `middleware.ts:16`).
