# dozelix Services

Portafolio profesional — Next.js 16 App Router + React 19 + TypeScript 5 + Tailwind CSS 3.4 + shadcn/ui (base-nova) + Base UI.

## Stack (verificado contra package.json y código)

- **Framework**: Next.js 16 (App Router), no Vite
- **UI**: `lucide-react` iconos, `Button` nativo (`cva` + `cn`), sin `@base-ui/react` (removido 1.3.0)
- **Estilo**: Tailwind 3.4 + PostCSS, `--radius: 1.25rem`, sombras activas
- **Paleta**: Tonos tierra cálidos — primario `hsl(40 37% 63%)` (oro/beige), fondos neutros
- **Fuente**: JetBrains Mono vía `next/font/google` — `sans` principal (2026-08-31), variante light + toggle oscuro/claro activo
- **Tests**: Vitest 4 + happy-dom 20 + Testing Library + coverage v8 (89 tests, 92% stmts, threshold 70%) — ver `vitest.config.ts:15`, `pnpm test:run` / `pnpm test:coverage`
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
pnpm lint           # next lint
pnpm test           # vitest watch
pnpm test:run       # vitest run (89 tests)
pnpm test:coverage  # vitest run --coverage (threshold 70%)
pnpm typecheck      # no existe — tsc --noEmit manual si se necesita
pnpm deploy         # npm run build && vercel --prod (usa npm internamente)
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
    layout/       # Navbar, Footer
    sections/     # Hero, FAQ, CTA, ServiceCard, SectionTitle
    ui/           # Button (Base UI), Badge, Card, Container, ThemeToggle, TypeWriter, SkipLink, WhatsAppFloat
  css/main.css    # Tailwind layers + tokens CSS (variables HSL)
  data/           # site.ts, services.ts
  lib/utils.ts    # cn() (clsx + tailwind-merge)
  types/          # Declaraciones .d.ts
```

## Convenciones

- Código en español
- Diagramas en Mermaid
- TypeScript strict: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- **Comunicación**: entregar información como listas y tablas (fácil de leer) — preferencia del usuario persistida 2026-08-31

### Ramas

| Rama | Propósito |
|------|-----------|
| `main` | Producción. Solo vía PR desde `develop` o hotfix. Siempre deployable (Vercel). |
| `develop` | Integración. Base para `feature/*`. |

| Rama soporte | Origen | Destino | Propósito |
|--------------|--------|---------|-----------|
| `feature/*` | `develop` | `develop` | Nueva funcionalidad |
| `fix-*` | `main` o `develop` | `main` y `develop` | Hotfix crítico (sincronizar ambas) |

### Flujos

**Feature**
```
develop ────────────────────────
         \              /
feature/x  ───────────
```
1. `git checkout develop && git pull && git checkout -b feature/<nombre>`
2. Desarrollar + commits `feat:/fix:/refactor:`
3. PR `feature/<nombre>` → `develop` → review → merge → eliminar rama

**Release a producción**
```
develop ────────
             \
main    ───────
```
1. `develop` estable → PR `develop` → `main`
2. Merge a `main` → deploy automático Vercel (`dozelix.cl`)

**Hotfix**
```
main ────────────────
      \            /
fix-crash ──────────
```
1. `git checkout main && git pull && git checkout -b fix-<desc>`
2. Corregir + `fix:` commit
3. PR `fix-*` → `main` y cherry-pick/merge también a `develop`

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
- ❌ NO mergear `develop` → `main` sin PR
- ❌ NO deployar desde `feature/*` a prod

## Vercel

- Repo GitHub: `dozelix/dozelix-services` — nombre único, sin referencias a `diavel` a futuro
  - **Nota**: remote local apunta a `https://github.com/dozelix/diavel-services.git` (pendiente rename en GitHub). El nombre canónico del proyecto es `dozelix-services`.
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

- `eslint.config.js` incluye `react-refresh/only-export-components` (legacy Vite) — no hace nada en Next.js, tolerado
- `vercel.json` tiene `rewrites` a `/index.html` (vestigio Vite) — Next.js en Vercel usa su builder, verificar que no rompa rutas antes de modificar
- `devcontainer.json` expone puerto 5173 (Vite), no 3000 (Next.js)
- `deploy` script usa `npm run build` en vez de `pnpm build` — mantener consistencia al editar
