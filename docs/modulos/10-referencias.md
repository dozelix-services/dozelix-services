# 10 — Referencias (mapa de código)

> Dueño: rutas actuales. Si una ruta cambia, actualizar aquí.

| Área | Ruta |
|---|---|
| Home + JSON-LD FAQ | `src/app/page.tsx` |
| Hero + sentinel | `src/components/sections/Hero.tsx` (`#hero-sentinel`) |
| Mock browser | `src/components/sections/HeroDecor.tsx` |
| Servicios (6) | `src/data/services.ts` |
| Portafolio | `src/data/portfolio/`, `src/components/sections/ProjectCard.tsx` |
| Layout cliente | `src/app/ClientLayout.tsx` |
| Navbar / BottomNav / StickyCTA / Footer | `src/components/layout/` |
| Temas | `src/lib/theme.ts`, `themeScript` en `src/app/layout.tsx`, `src/components/ui/ThemeToggle.tsx` |
| Consentimiento | `src/lib/consent.ts`, `src/components/ui/CookieBanner.tsx` |
| Analytics | `src/lib/analytics.ts`, `src/components/analytics/Analytics.tsx` |
| Tokens + glass + theme-anim | `src/css/main.css` |
| Cal.com | `src/components/ui/CalEmbed.tsx` |
| Legales | `src/app/privacidad/page.tsx`, `src/app/terminos/page.tsx` |
| SEO | `sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, `opengraph-image.tsx` |
| Tests | `vitest.config.ts`, `**/__tests__/` (24 suites, 91 tests) |
| Testing ISO 29119-3 | [`docs/testing/`](../testing/README.md) — 8 documentos + trazabilidad |
| Ops | `AGENTS.md`, `vercel.json`, `package.json` |
