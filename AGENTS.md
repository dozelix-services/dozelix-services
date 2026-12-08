# dozelix Services

Portafolio profesional — Next.js 16 App Router + React 19 + TypeScript 5 + Tailwind CSS 4 + Vite+ (toolchain).

## Stack (verificado contra package.json y código)

- **Framework**: Next.js 16 (App Router). Vite+ no reemplaza `next dev`/`next build`; se usa para tests, lint y formato
- **Toolchain**: Vite+ 1.9 (`vp`) — Vitest 5, Oxlint, Oxfmt, tsgo; config única en `vite.config.ts`
- **UI**: `lucide-react` iconos, `Button` nativo (`cva` + `cn`), sin `@base-ui/react` (removido 1.3.0)
- **Estilo**: Tailwind 4.0 (oxide, CSS-first) + PostCSS, `--radius: 1.25rem`, sombras activas
- **Paleta**: Tonos tierra cálidos — primario `hsl(40 37% 63%)` (oro/beige), fondos neutros
- **Fuente**: JetBrains Mono vía `next/font/google` — `sans` principal (2026-08-31), variante light + toggle oscuro/claro activo
- **Tests**: Vitest 5 (vía `vite-plus/test`) + happy-dom 20 + Testing Library + coverage v8 (103 tests, 88% líneas, threshold 70%) — config en `vite.config.ts`, `pnpm test:run` / `pnpm test:coverage`
- **Analytics consent**: `src/lib/consent.ts:1` centraliza `localStorage dozelix:consent` + evento `dozelix:consent`
- **Sin Playwright**: E2E solo en CI si se habilita

## Servicios externos

| Servicio | Propósito |
|----------|-----------|
| Cal.com | Agendamiento (`@calcom/embed-react` lazy en `CalEmbed.tsx:24` + `app.cal.com` preconnect) |
| Plausible | Analytics cookieless (`Analytics.tsx:48` `afterInteractive`, gate consent) |
| WhatsApp | Botón flotante + CTA (`wa.me/56946620933`) — deshabilitado en `components/_disabled` |

## Comandos

```bash
pnpm dev            # next dev (http://localhost:3000)
pnpm build          # next build (corre typecheck implícitamente)
pnpm lint           # vp lint (Oxlint)
pnpm test           # vp test (watch)
pnpm test:run       # vp test run (103 tests)
pnpm test:coverage  # vp test run --coverage (threshold 70%)
pnpm typecheck      # tsc --noEmit
pnpm check          # vp check (fmt + lint; NO tipos — typeCheck:false)
pnpm format         # vp fmt
pnpm deploy         # pnpm dlx vercel --prod
```

## Rutas (App Router)

| Ruta | Página |
|------|--------|
| `/` | Home (Hero, FAQ, CTA) |
| `/servicios` | Servicios |
| `/sobre-mi` | Sobre mí |
| `/contacto` | Contacto (Cal.com + WhatsApp) |
| `/portafolio` | Portafolio |
| `/privacidad` `/terminos` `/gracias` | Legales + conversión |

## Estructura `src/`

```
src/
  app/            # Next.js App Router pages + layout (RootLayout + ClientLayout)
  components/
    layout/       # Navbar, Footer, MobileBottomNav
    sections/     # Hero, FAQ, CTA, ServiceCard, SectionTitle, SkillsGrid, ProcessSection
    portfolio/    # ProjectGrid (client, filtros), ProjectCard, ProjectFilters, ProjectStatusBadge, ProjectLinks
    ui/           # Button, Badge, Card, Container, ThemeToggle, TypeWriter, SkipLink, IconBox
  css/main.css    # Tailwind layers + tokens CSS (variables HSL)
  data/           # site.ts, services.ts, portfolio/proyectos.ts, portfolio/skills.ts
  lib/utils.ts    # cn() (clsx + tailwind-merge)
  lib/portfolio.ts # labels de categoría/estado, orden y conteos
  types/          # Declaraciones .d.ts
```

## Convenciones

- Código en español
- Diagramas en Mermaid
- TypeScript strict: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- **Comunicación**: entregar información como listas y tablas (fácil de leer) — preferencia del usuario persistida 2026-08-31

### Ramas y flujos

- **Trabajo directo sobre `main`** (decisión 2026-12-08): sin `feature/*` ni `develop` para cambios diarios.
- **Cada push a `main` deploya a producción** (Vercel, `dozelix.cl`). El riesgo se asume conscientemente: verificar tests, typecheck y lint antes de pushear.
- Antes de empezar: `git checkout main && git merge --ff-only origin/main`.
- `develop` queda como rama heredada (referencia histórica); no se usa ni se sincroniza salvo pedido explícito.
- Hotfix: directo en `main` con commit `fix:`.
- Commits sin pushear por defecto: solo con pedido explícito.

### Commits (conventional, español, imperativo)

| Tipo | Uso | Ejemplo |
|------|-----|---------|
| `feat:` | Nueva funcionalidad | `feat: agrega formulario contacto con EmailJS` |
| `fix:` | Bug | `fix: corrige validación email en formulario` |
| `refactor:` | Refactor sin feat/fix | `refactor: extrae ServiceCard` |
| `style:` | Solo formato | `style: ajusta espaciado Navbar` |
| `docs:` | Documentación | `docs: actualiza README deploy` |
| `chore:` | Mantenimiento/deps/config | `chore: actualiza deps seguridad` |

Formato: `tipo: mensaje descriptivo en imperativo`

### Qué NO hacer

- ❌ NO `--force` sin autorización
- ❌ NO committear secrets/tokens/`.env`/`node_modules`/`dist`
- ❌ NO `git rebase -i` sin preguntar
- ❌ NO `--amend` sin preguntar
- ❌ NO commits vacíos
- ❌ NO crear `feature/*` ni actualizar `develop` salvo pedido explícito
- ❌ NO pushear a `main` sin haber corrido tests, typecheck y lint

## Vercel

  - **Nota**: remote local apunta a `https://github.com/dozelix/dozelix-services.git`
- Proyecto: `dozelix-services` (`prj_PwazpBC4RBH527MpbRG43KZq1ung`)
- Team: `dozelix` (`team_0qtBKvHwZurcX3ERIXFmIaRi`)
- Producción: https://web-services-orcin.vercel.app → https://www.dozelix.cl
- Dominio final: `dozelix.cl` (canon `www.dozelix.cl`)
- CSP estricto en `vercel.json`

## Agents globales (`~/.config/opencode/agent/`)

| Agent | Rol |
|-------|-----|
| `@bluehat` | QA funcional |
| `@redhat` | QA seguridad |
| `@debugfix` | Depuración y corrección |
| `@frontend-dev` | Frontend |
| `@seo-audit` | Auditoría SEO |
| `@deploy` | Gestión de deploys |
| `@copywriter` | Redacción de contenido |

## MCPs / Skills

- MCPs globales: `notion`, `figma`, `github`, `vercel` + `cloudflare`×5
- Skills: `plan` (default), `git` (conventional commits español, `feature/*`→`develop`→`main`), `seo`

## Gotchas

- **Oxlint/Oxfmt no corren en este Celeron N4100** (sin AVX), verificado 2026-12-08 con Vite+ 1.9.0: `pnpm format` y `pnpm check` mueren con `SIGILL` (exit 132, "Formatting could not start") y `pnpm lint` se **cuelga** sin salida (>90 s, timeout). Vitest 5 y `next build` sí funcionan. El lint/fmt queda para CI (runner con AVX) o una máquina moderna
- `vite.config.ts` convive con `next.config.ts`: Vite+ solo aporta `test`, `lint` y `fmt`; `vp dev`/`vp build` no aplican a Next
- `pnpm-workspace.yaml` usa `catalog:` para vite, vitest, vite-plus y coverage; `package.json#pnpm` conserva overrides porque el proyecto sigue en pnpm 9
- `vitest.setup.ts` importa `vi` desde `vite-plus/test` (no `vitest`); los `declare module 'vitest'` deben quedar apuntando a `vitest`
- `vercel.json` tiene `rewrites` a `/index.html` (vestigio Vite) — Next.js en Vercel usa su builder, verificar que no rompa rutas antes de modificar
- `devcontainer.json` expone puerto 5173 (Vite), no 3000 (Next.js)
- El script `deploy` es `pnpm dlx vercel --prod`; no usa `pnpm build` (Vercel construye por su cuenta)
