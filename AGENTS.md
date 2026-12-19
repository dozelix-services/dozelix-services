# Dozelix services

Portafolio Next.js 16 (App Router) + React 19 + TypeScript strict + Tailwind CSS 4. Úsalo como fuente del proyecto junto a `package.json` y las configs; si un doc del repo contradice un ejecutable, gana el ejecutable.

## Comandos

```bash
pnpm dev           # http://localhost:3000
pnpm typecheck     # tsc --noEmit
pnpm lint          # eslint .
pnpm test:run      # vitest run (una vez)
pnpm test:coverage # thresholds: líneas/funciones/statements 70, branches 65
pnpm build         # next build
pnpm exec vitest run src/lib/__tests__/utils.test.ts  # un solo archivo
pnpm exec vitest run -t "consent"                     # tests por nombre
pnpm deploy        # pnpm dlx vercel --prod (solo con pedido explícito)
```

- `pnpm@9.15.9` fijado en `packageManager`; usar pnpm (nada de `npm install`). Los `pnpm.overrides` de `package.json` son pines de seguridad: no removerlos al actualizar dependencias.
- TS strict incluye `noUnusedLocals`/`noUnusedParameters`: un import muerto rompe typecheck y el pre-commit.
- Husky: `pre-commit` corre solo `tsc --noEmit`; `pre-push` corre `tsc` + `test:run`, **sin lint**. Correr lint a mano antes de pushear.
- `pnpm test` abre watch; en sesión usar `test:run`.

## Arquitectura mínima

- `src/app/layout.tsx` (Server Component) concentra metadata (desde `src/data/site.ts`), JSON-LD, fuente y el script inline de tema; monta `ClientLayout` + `Footer`. `ClientLayout.tsx` es el único `"use client"` del layout: Analytics, Navbar (con `Suspense`), `main`, CTAs móviles y `CookieBanner`.
- Patrón de páginas: `page.tsx` server + interactividad en componentes `"use client"` (`ContactoClient.tsx`, `Hero`, `CTA`, `ProjectGrid`, etc.). No convertir una página entera a cliente sin necesidad.
- Rutas: `/`, `/servicios`, `/sobre-mi`, `/portafolio`, `/contacto`, `/privacidad`, `/terminos`, `/gracias`; más archivos especiales de Next (`manifest.ts`, `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, `llms.txt/route.ts`).
- Contenido estático tipado en `src/data/` (`site.ts` es la fuente de URL/título/email/social del metadata); labels y orden del portafolio en `src/lib/portfolio.ts`. Alias `@/*` → `src/*` (en `tsconfig.json` y `vitest.config.ts`).
- UI propia en `src/components/ui/` (`button.tsx` en minúscula, `cva` + `cn()` de `src/lib/utils.ts`, iconos `lucide-react`). No hay `@radix`/`@base-ui`; `components.json` y el README dicen «shadcn/ui» pero no instales esa stack ni confíes en su `rsc: false`: hay Server Components reales.
- Estilos: Tailwind 4 CSS-first en `src/css/main.css` (sin `tailwind.config.js`). **Estilo terminal geométrico marino** (2026-12-15, ticket `0003`): azul marino profundo (`primary`/`primary-strong`, H222), verde azulado oscuro (`secondary`/`accent`, H189 — el `accent` es solo micro-destacado como el guion de `SectionTitle`), borde de la marca blanco (`#FFFFFF`, como el `logo-d.svg` vectorizado; token `outline` gris medio solo para ayudas UI), sobre fondos claros; geometría angular (radios 2–6 px en la escala `--radius-*`), sin texturas, sombras difusas ni neón. Tipografía vía `next/font/google` self-hosted (`src/lib/fonts.ts`): Space Grotesk titulares (`--font-display`, regla base `h1–h6`), Inter párrafos (`--font-sans`), JetBrains Mono acentos/datos (`--font-mono`). Tokens en `@theme` con inversión dark en `.dark`; ojo, el test `theme-contrast` fija AA en claro **y** oscuro. Usar tokens (`bg-background`, `text-primary-strong` para texto, …), no hex sueltos. En móvil (≤640px) el CSS desactiva `backdrop-filter`/glass por perf: no reintroducir blur en móvil.
- Tema: claro/oscuro por clase `.dark` en `<html>` (bloque completo, 2026-12-13): tokens `.dark` en `main.css` + `@custom-variant` para que `dark:` siga a la clase y no a `prefers-color-scheme` + script inline en `layout.tsx` (lee `dozelix:theme` de `src/lib/theme.ts` o el esquema del sistema, antes del primer paint) + botón único sol/luna `ThemeToggle` en la Navbar (no duplicar en móvil). En dark, `--color-primary-foreground` es tinta oscura sobre el primario claro. El embed de Cal sigue la clase activa.
- Hover-reveal en listados (2026-12-13): utilidades `.list-row` (barra de acento + lavado + `.list-row-shift`) y `.hover-reveal` (secundario visible solo al hover/foco en dispositivos con hover; en táctil siempre visible) en `main.css`. Aplicadas a servicios, proyectos, proceso, FAQ, stack y listas de Sobre mí. **Marca personal (2026-12-18, ticket 0006)**: el sitio representa a Samuel en primera persona singular en todo el copy (nada de plural de empresa ni «SpA»); Dozelix services es su marca comercial y `/sobre-mi` la página personal (`/empresa` redirige ahí; la versión de empresa quedó en el tag `empresa-2026-12-18`). El reveal al hacer scroll sigue prohibido (anti-SLOP).

## Servicios externos

- **Cal.com**: solo vía `CalPopup` (`src/components/ui/CalEmbed.tsx`), que importa `@calcom/embed-react` con import dinámico al hover/focus/click. Al confirmar reserva emite `dozelix:bookingSuccessful`, redirige a `/gracias` y dispara la conversión en Plausible. No montar el embed crudo en otra parte. Todo agendamiento futuro va por Cal.com: el MCP `cal` (`https://mcp.cal.com/mcp`, OAuth) está configurado en el `opencode.json` de este proyecto; evento `dozelix/reunion`.
- **Plausible**: `src/components/analytics/Analytics.tsx` carga el script solo si hay consentimiento analytics decidido (`src/lib/consent.ts`: `localStorage dozelix:consent` + evento `dozelix:consent`, y escucha `storage`). Ningún analytics sin ese gate.
- **GA4 / Clarity / Meta Pixel (opt-in por entorno)**: loaders en `src/components/analytics/GoogleAnalytics.tsx`, `Clarity.tsx` y `MetaPixel.tsx`, montados en `ClientLayout`. Exigen consentimiento analytics (`useAnalyticsConsent.ts`, mismo gate que Plausible) **y** su env `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_CLARITY_PROJECT_ID` / `NEXT_PUBLIC_META_PIXEL_ID` con formato válido; sin ID no renderizan nada. Conectados el 2026-12-13, aún **sin IDs cargados** (inactivos en producción). `track()` (`src/lib/analytics.ts`) hace fan-out a Plausible + `gtag` y mapea `lead_submit` → `fbq('track','Lead')`. La CSP (`next.config.ts`) ya abre los orígenes de estos tres vendors. Activar = crear la propiedad/proyecto/pixel, pegar el ID en Vercel (Production) y redeployar; la meta de verificación de Search Console va por DNS TXT en el apex (sin token en repo).
- No hay botón de WhatsApp (`wa.me`) ni EmailJS activos, pese a menciones viejas en metadata/docs: no recrear esas integraciones asumiendo que existen.

## Tests

- Vitest 4 + happy-dom + Testing Library, `globals: true`; tests colocados en `__tests__/` junto al módulo (`src/**/*.{test,spec}.{ts,tsx}`), sin Playwright/E2E.
- `vitest.setup.ts` ya mockea `next/font/google`, `next/image`, `next/link`, `next/dynamic`, `next/navigation`, `next/script`, `@vercel/og`, `@calcom/embed-react`, `matchMedia`, observers y `localStorage`: no re-mockear en cada test; si entra una API `next/*` nueva, agregar el mock ahí.
- Coverage solo incluye `src/lib`, `src/data`, `src/components`, `ContactoClient` y `opengraph-image`.
- `maxConcurrency: 2` a propósito (RAM del N4100): no subir paralelismo ni correr suites en paralelo.

## Git y deploy

- Trabajo directo sobre `main` (decisión 2026-12-08): nada de `feature/*` ni `develop` (hoy `develop` ni siquiera existe en el remoto; CI aún escucha esas ramas). Al empezar: `git checkout main && git merge --ff-only origin/main`.
- Cada push a `main` deploya a producción en Vercel (`www.dozelix.cl` canónico). No pushear sin `lint` + `typecheck` + `test:run` en verde. Commits: conventionales en español e imperativo (`feat: agrega …`); commit/push solo con pedido explícito.
- `pnpm build` en Vercel **salta** el typecheck (`ignoreBuildErrors` solo con `VERCEL=1` en `next.config.ts`); local sí typecheckea. Un build de Vercel verde no prueba tipos sanos: correr `pnpm typecheck` aparte.
- `pnpm deploy` no corre el build local antes: Vercel construye con `vercel.json` (`pnpm install --frozen-lockfile` + `pnpm build`).

## Gotchas verificados

- **CSP/headers, fuente única**: la CSP estricta, los headers de seguridad y el redirect `dozelix.cl` → `www.dozelix.cl` viven solo en `next.config.ts` (`headers()`/`redirects()`, cubren `/:path*` incl. estáticos y públicos). `vercel.json` conserva solo build + `Cache-Control` immutable de `/_next/static` (Next no deja sobreescribirlo vía `headers()`). El `proxy.ts` anterior se eliminó el 2026-12-11; el regresión test es `src/app/__tests__/next-config.test.ts`. Un origen nuevo —p. ej. un form externo— hoy choca con `form-action 'none'`.
- ESLint actual: solo `eslint-config-next/core-web-vitals` + `react-hooks/set-state-in-effect: off` en `eslint.config.js` (sin `react-refresh`).
- Vitest usa Vite solo para tests; `next dev`/`next build` van por su lado. No fusionar configs.
- Docs muertas removidas el 2026-12-11: se borraron `.opencode/command/{git,onboarding}.md` y `.devcontainer/` (Vite/EmailJS/`feature/*→develop`, `npm`, puerto 5173, «Diavel»); `deploy.md` quedó reescrito a la realidad pnpm + `main` y el README apunta al único workflow real. La realidad es pnpm + `:3000` + Next 16. El CI real es un único `.github/workflows/ci.yml` (matriz build/lint/test/typecheck; el job de test corre `test:ci` y sube `coverage/`).
- Comunicación: entregar información como listas y tablas. Código/comentarios en el idioma del archivo (mayoría español en UI y datos, identificadores en inglés).
- **Dev por `127.0.0.1` no hidrata**: Next 16 bloquea `/_next/hmr` desde orígenes no-localhost (`allowedDevOrigins`): la página queda en SSR mudo sin errores JS. Usar `http://localhost:<puerto>` en dev y E2E (el config de Playwright ya lo hace, ver `infra/playwright.config.ts`). Para probar desde el teléfono u otro equipo por LAN, `next.config.ts` ya permite la red `192.168.1.*` vía `allowedDevOrigins` (solo dev; si la LAN cambia, ajustar ahí). El warning `eval() is not supported` de React dev es cosmético: no tocar la CSP por él.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
