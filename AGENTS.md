# Diavel Services

Portafolio profesional — Next.js 16 App Router + React 19 + TypeScript 5 + Tailwind CSS 3.4 + shadcn/ui (base-nova) + Base UI.

## Stack (verificado contra package.json y código)

- **Framework**: Next.js 16 (App Router), no Vite
- **UI**: shadcn/ui `@base-ui/react` Button, `lucide-react` iconos
- **Estilo**: Tailwind 3.4 + PostCSS, `--radius: 1.25rem`, sombras activas
- **Paleta**: Tonos tierra cálidos — primario `hsl(40 37% 63%)` (oro/beige), fondos neutros
- **Fuente**: JetBrains Mono vía `next/font/google`
- **Sin tests**: no hay Jest, Vitest, Playwright en dependencias

## Servicios externos

| Servicio | Propósito |
|----------|-----------|
| EmailJS | Formulario de contacto |
| Cal.com | Agendamiento de reuniones (`@calcom/embed-react`) |
| WhatsApp | Botón flotante + CTA (`wa.me/56946620933`) |
| Mercado Pago | Pagos (futuro) |

## Comandos

```bash
pnpm dev        # next dev (http://localhost:3000)
pnpm build      # next build (corre typecheck implícitamente)
pnpm lint       # next lint
pnpm typecheck  # no existe — tsc --noEmit manual si se necesita
pnpm deploy     # npm run build && vercel --prod (usa npm internamente)
```

## Rutas (App Router)

| Ruta | Página |
|------|--------|
| `/` | Home (Hero, FAQ, CTA) |
| `/servicios` | Servicios |
| `/sobre-mi` | Sobre mí |
| `/contacto` | Contacto (EmailJS + Cal.com + WhatsApp) |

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
  types/          # calcom.d.ts
```

## Convenciones

- Código y commits en español
- Conventional commits: `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `chore:`
- Branches: `feature/*` → `develop` → `main`; hotfix: `fix-*` directo a `main`
- TypeScript strict: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`

## Vercel

- Proyecto: `diavel-services` (`prj_aBsWbA8YBfreU5bYStlKfGy9uWtr`)
- Team: `diavel` (`team_0qtBKvHwZurcX3ERIXFmIaRi`)
- Producción: https://web-services-orcin.vercel.app
- CSP estricto en `vercel.json` — Cal.com hosts permitidos

## Gotchas

- `eslint.config.js` incluye `react-refresh/only-export-components` (legacy Vite) — no hace nada en Next.js, tolerado
- `vercel.json` tiene `rewrites` a `/index.html` (vestigio Vite) — Next.js en Vercel usa su builder, verificar que no rompa rutas antes de modificar
- `devcontainer.json` expone puerto 5173 (Vite), no 3000 (Next.js)
- `deploy` script usa `npm run build` en vez de `pnpm build` — mantener consistencia al editar
