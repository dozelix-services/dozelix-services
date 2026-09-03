# 05 — Vista Desarrollo

> Dueño: mapa `src/`, dependencias y principios.

## Mapa

```
src/
  app/            # App Router: layout, ClientLayout, page, servicios, portafolio,
                  # sobre-mi, contacto, gracias, privacidad, terminos,
                  # sitemap, robots, llms.txt, opengraph-image, not-found
  components/
    layout/       # Navbar, Footer, MobileBottomNav, StickyMobileCTA
    sections/     # Hero, HeroDecor, ServiceCard, FAQ, CTA, ProcessSection,
                  # ProjectCard, ContactBlock, SkillsGrid, SectionTitle
    ui/           # Button, Badge, Card, IconBox, Container, ThemeToggle,
                  # TypeWriter, Reveal, CalEmbed, CookieBanner, SkillBadge, SkipLink
    analytics/    # Analytics (Plausible con gate de consentimiento)
  css/main.css    # Tokens HSL + glass + theme-anim + safe-area móvil
  data/           # site.ts, services.ts (6), portfolio/, faqJsonLd en page.tsx
  lib/            # theme.ts, consent.ts, analytics.ts, utils.ts (cn)
```

## Dependencias (`package.json`)

Next 16, React 19, Tailwind 3.4, `lucide-react`, `@calcom/embed-react`, `@vercel/og`, `class-variance-authority`, `clsx` + `tailwind-merge`. Tests: Vitest 4 + happy-dom + Testing Library (92 tests, threshold 70%). Sin `@base-ui/react` (removido), sin Playwright.

## Principios

- TypeScript strict (`noUnusedLocals`, `noUnusedParameters`).
- Conventional commits en español; ramas `feature/*` → `develop` → `main` (ver `AGENTS.md`).
- CSP estricto en `vercel.json` (permite Cal.com, Plausible, inline del themeScript).
- Un dato visual vive en tokens o en un componente compartido (`Card`, `IconBox`, `Badge`); nada de `dark:` estructurales.
