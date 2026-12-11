# dozelix Services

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
- Estilos: Tailwind 4 CSS-first en `src/css/main.css` (sin `tailwind.config.js`). Paleta única experimental azul rey + verde jade en `@theme` (sin modo oscuro). Usar tokens (`bg-background`, `text-primary-strong` para texto, …), no hex sueltos. En móvil (≤640px) el CSS desactiva `backdrop-filter`/glass por perf: no reintroducir blur en móvil.
- Tema: único y fijo (sin toggle). La paleta vive solo en los tokens de `@theme` en `src/css/main.css`; el sistema claro/oscuro se desactivó del código el 2026-12-11 — si vuelve, hacerlo como bloque completo (tokens `.dark` + script inline en `layout.tsx` + toggle).

## Servicios externos

- **Cal.com**: solo vía `CalPopup` (`src/components/ui/CalEmbed.tsx`), que importa `@calcom/embed-react` con import dinámico al hover/focus/click. Al confirmar reserva emite `dozelix:bookingSuccessful`, redirige a `/gracias` y dispara la conversión en Plausible. No montar el embed crudo en otra parte. Todo agendamiento futuro va por Cal.com: el MCP `cal` (`https://mcp.cal.com/mcp`, OAuth) está configurado en el `opencode.json` de este proyecto; evento `dozelix/reunion`.
- **Plausible**: `src/components/analytics/Analytics.tsx` carga el script solo si hay consentimiento analytics decidido (`src/lib/consent.ts`: `localStorage dozelix:consent` + evento `dozelix:consent`, y escucha `storage`). Ningún analytics sin ese gate.
- No hay botón de WhatsApp (`wa.me`) ni EmailJS activos, pese a menciones viejas en metadata/docs: no recrear esas integraciones asumiendo que existen.

## Tests

- Vitest 4 + happy-dom + Testing Library, `globals: true`; tests colocados en `__tests__/` junto al módulo (`src/**/*.{test,spec}.{ts,tsx}`), sin Playwright/E2E.
- `vitest.setup.ts` ya mockea `next/font/google`, `next/image`, `next/link`, `next/dynamic`, `next/navigation`, `next/script`, `@vercel/og`, `@calcom/embed-react`, `matchMedia`, observers y `localStorage`: no re-mockear en cada test; si entra una API `next/*` nueva, agregar el mock ahí.
- Coverage solo incluye `src/lib`, `src/data`, `src/components`, `ContactoClient` y `opengraph-image`; su include aún nombra `src/middleware.ts`, pero el archivo real es `src/proxy.ts` (Next 16 renombró middleware a proxy).
- `maxConcurrency: 2` a propósito (RAM del N4100): no subir paralelismo ni correr suites en paralelo.

## Git y deploy

- Trabajo directo sobre `main` (decisión 2026-12-08): nada de `feature/*` ni `develop` (hoy `develop` ni siquiera existe en el remoto; CI aún escucha esas ramas). Al empezar: `git checkout main && git merge --ff-only origin/main`.
- Cada push a `main` deploya a producción en Vercel (`www.dozelix.cl` canónico). No pushear sin `lint` + `typecheck` + `test:run` en verde. Commits: conventionales en español e imperativo (`feat: agrega …`); commit/push solo con pedido explícito.
- `pnpm build` en Vercel **salta** el typecheck (`ignoreBuildErrors` solo con `VERCEL=1` en `next.config.ts`); local sí typecheckea. Un build de Vercel verde no prueba tipos sanos: correr `pnpm typecheck` aparte.
- `pnpm deploy` no corre el build local antes: Vercel construye con `vercel.json` (`pnpm install --frozen-lockfile` + `pnpm build`).

## Gotchas verificados

- **CSP/headers duplicados**: la CSP estricta y los headers de seguridad viven a la vez en `src/proxy.ts` (matcher que excluye `api`, `_next/static`, `_next/image`, favicons) y en los `headers` de `vercel.json`; el redirect `dozelix.cl` → `www.dozelix.cl` también está duplicado entre `next.config.ts` y `vercel.json`. Al cambiar CSP o ese redirect, sincronizar ambas fuentes (un origen nuevo —p. ej. un form externo— hoy choca con `form-action 'none'`).
- ESLint actual: solo `eslint-config-next/core-web-vitals` + `react-hooks/set-state-in-effect: off` en `eslint.config.js` (sin `react-refresh`).
- Vitest usa Vite solo para tests; `next dev`/`next build` van por su lado. No fusionar configs.
- Docs muertas: `.opencode/command/{deploy,git,onboarding}.md` describen Vite/EmailJS/`feature/*→develop→main`; `.devcontainer/` usa `npm install` y puerto 5173 (nombre «Diavel»); los badges del README apuntan a workflows separados que no existen. Ignorar todo eso: la realidad es pnpm + `:3000` + Next 16. El CI real es un único `.github/workflows/ci.yml` (matriz build/lint/test/typecheck; el job de test además corre `test:ci` y sube `coverage/`).
- Comunicación: entregar información como listas y tablas. Código/comentarios en el idioma del archivo (mayoría español en UI y datos, identificadores en inglés).
