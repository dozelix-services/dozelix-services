---
description: Onboarding del proyecto Diavel Services — explica la estructura, stack, agents, skills y daily workflow.
---

# Onboarding — Diavel Services

## Stack
- React 19 + Vite 8 + TypeScript + Tailwind CSS 3.4 + shadcn/ui + React Router v6
- Fuente: JetBrains Mono
- Dark theme: `bg-background` (`#0a0a0a`), `text-primary` (`#00ff41`), `text-secondary` (`#00e5ff`)
- Border-radius: 0, sin sombras
- Sin backend: EmailJS, Cal.com/Calendly (futuro), Mercado Pago (futuro)

## Agents globales (`~/.config/opencode/agent/`)

| Agent | Rol |
|-------|-----|
| `@bluehat` | QA funcional |
| `@redhat` | QA seguridad |
| `@debugfix` | Depuración y corrección |
| `@frontend-dev` | Frontend maximalista |
| `@seo-audit` | Auditoría SEO |
| `@deploy` | Gestión de deploys |
| `@copywriter` | Redacción de contenido |

## Skills
- **plan** (default command): flujo plan → aprobación → ejecución → resumen
- **git**: conventional commits en español, feature flow, hotfix flow
- **seo** (global): pautas de auditoría SEO

## Convenios
- Código en español
- Diagramas en Mermaid
- Branch: `feature/*` → `develop` → `main`
- Commits: conventional commits en español
- MCPs globales: Notion, Figma, GitHub, Vercel

## Bases de conocimiento en Notion
- Services, Case Studies, Site Config, Daily Notes — bajo `proyecto: web services`

## Links
- Producción: https://web-services-orcin.vercel.app
- Vercel team: `diavel` (`team_0qtBKvHwZurcX3ERIXFmIaRi`)
