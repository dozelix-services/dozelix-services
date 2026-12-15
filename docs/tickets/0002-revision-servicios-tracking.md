# 0002 — Revisión de servicios de tracking + E2E del formulario con Playwright

Pedido de Samuel (2026-12-13): revisar qué hay realmente implementado de
Google Search Console, Google Analytics, Microsoft Clarity y Meta Pixel,
y testear el formulario de contacto con Playwright.

## Veredicto (medido, no asumido)

| Servicio | Estado al revisar | Evidencia |
| --- | --- | --- |
| Google Search Console | ✅ Verificado por DNS | TXT `google-site-verification=…` en el apex `dozelix.cl` (DoH `dns.google`); `/robots.txt` y `/sitemap.xml` responden 200 en producción. Nada en el repo (ni debe haberlo). |
| Google Analytics (GA4) | ❌ No instalado | 0 hits de `googletagmanager`/`google-analytics` en código y en el HTML de producción. Solo existía un *fallback* `gtag` en `src/lib/analytics.ts` que nadie cargaba. La CSP tampoco permitía esos orígenes. |
| Microsoft Clarity | ❌ No instalado | 0 hits de `clarity.ms` en código, build y producción. |
| Meta Pixel | ❌ No instalado | 0 hits de `fbq`/`connect.facebook.net`/`fbevents` en código, build y producción. |
| Plausible (el que sí) | ✅ Implementado | `Analytics.tsx`, solo con consentimiento analytics decidido; CSP ya lo permitía. |

Falsos positivos descartados: las apariciones de `googletagmanager` y
`google-site-verification` en `.next/` son strings internos del runtime de
metadata de Next 16, no IDs ni tags reales.

## Implementado en este slice

Loaders opt-in por entorno + consentimiento, inertes sin su ID (mismo
patrón que Plausible):

- `src/components/analytics/GoogleAnalytics.tsx` — gtag.js GA4
  (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, formato `G-…` validado) + page_view
  por ruta en soft navigations.
- `src/components/analytics/Clarity.tsx` — snippet oficial
  (`NEXT_PUBLIC_CLARITY_PROJECT_ID`).
- `src/components/analytics/MetaPixel.tsx` — fbevents.js
  (`NEXT_PUBLIC_META_PIXEL_ID`, numérico) + PageView por ruta.
- `src/components/analytics/useAnalyticsConsent.ts` — gate compartido
  (`dozelix:consent` analytics+decided); `Analytics.tsx` refactorizado a usarlo.
- Montados en `ClientLayout`; CSP (`next.config.ts`) abre solo los
  orígenes de estos tres vendors (script/connect/img según corresponda).
- `track()` hace fan-out Plausible + GA4 y mapea `lead_submit` → Meta `Lead`.
- IDs documentados como variables comentadas en `.env.example`.

**Sin IDs cargados, el comportamiento en producción no cambia**: ningún
script nuevo se descarga.

## Formulario con Playwright

- `@playwright/test@1.65.0` (devDependency; calza con el Chromium ya
  cacheado en `~/.cache/ms-playwright`, rev. 1254 — sin descarga extra).
- `infra/playwright.config.ts`: Chromium único, `workers: 1` (RAM del
  N4100), dev server propio en `:3210` (no pisa el `:3000` de trabajo).
- `e2e/contacto.spec.ts` — 4 casos contra el dev server real:
  1. Desafío antispam incorrecto → error visible y **cero POST** a la API.
  2. Validación del servidor (400 real, sin interceptar) → errores por campo.
  3. Flujo feliz (API interceptada, sin correos reales vía Resend) →
     payload correcto y redirect a `/gracias`.
  4. API 503 (correo no configurado) → error visible, sin navegar.
- Comando: `pnpm test:e2e` (4/4 en ~33 s).

## Gotcha encontrado (dev ≠ prod)

En `next dev` vía `http://127.0.0.1:3210`, la página **nunca hidrataba**
(formulario SSR mudo, sin errores JS): Next 16 bloquea los recursos
dev/HMR (`/_next/hmr`) desde orígenes no-localhost por defecto
(`allowedDevOrigins`). Vía `http://localhost:3210` hidrata en ~3 s —
igual que producción. Por eso el config de Playwright usa `localhost`.
El warning de consola `eval() is not supported…` (React dev + CSP sin
`unsafe-eval`) es cosmético: se verificó por A/B que dev hidrata sin tocar
la CSP. La CSP de producción quedó intacta salvo los orígenes de los
tres vendors nuevos.

## Puertas de calidad de este slice

- `pnpm typecheck` ✅
- `pnpm lint` ✅ (0 errores; 4 warnings preexistentes ajenos)
- `pnpm test:run` ✅ 31 archivos / 153 tests
- `pnpm test:e2e` ✅ 4/4

## Pendiente de Samuel (solo él puede hacerlo)

Los loaders ya están; activarlos requiere cuentas e IDs suyos:

1. Crear la propiedad GA4, el proyecto de Clarity y el píxel de Meta
   (si los quiere) y copiar sus IDs públicos.
2. Cargar en Vercel (Production): `NEXT_PUBLIC_GA_MEASUREMENT_ID`,
   `NEXT_PUBLIC_CLARITY_PROJECT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`
   (nombres exactos en `.env.example`), y redeployar.
3. Decisión de consentimiento: hoy los tres cuelgan del toggle
   `analytics` existente. GA4/Clarity encajan ahí; **Meta Pixel es
   marketing** (cookies de publicidad): si se activa en serio conviene
   una categoría `marketing` separada en el banner. No se hizo acá
   porque cambia el modelo de consentimiento (`src/lib/consent.ts`).

Sin commit ni push: quedan en el working tree a la espera de orden.
