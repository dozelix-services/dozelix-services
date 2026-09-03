# 00 — Resumen

> Dueño: objetivo y decisiones globales. Detalle en módulos 01–10.

Landing (`/`) = Hero + Servicios + FAQ + CTA. Foco: **conversión a citas Cal.com** (`dozelix/reunion`), objetivo **+30% bookings móviles** (E1, ver [02](02-escenarios.md)).

## Decisiones de diseño vigentes

| # | Decisión | Estado |
|---|---|---|
| 1 | Glassmorphism tierra (tokens HSL, `--radius: 1.25rem`) | Vigente. `.glass/-strong/-subtle` + brillo superior `inset`; sin `dark:` estructurales |
| 2 | Claro/oscuro idénticos en estructura | Vigente. El color lo aportan los tokens; transición animada 450ms (200ms móvil) |
| 3 | Contraste en texto, no en fondos | Vigente. Fondos en valores claros; verdes/estados con variante `dark:` solo por legibilidad |
| 4 | `HeroDecor` (mock browser `tudominio.cl`) en vez de `HeroCalCard` | Vigente. Visible en móvil y desktop. Ver [09](09-decisiones.md) |
| 5 | Mid-page Cal inline, swipe servicios, FAQ acordeón | Propuestos, no implementados. Ver [08](08-checklist.md) |

## Stack

Next.js 16 + React 19 + TS 5 + Tailwind 3.4 + `cva`/`cn` + `lucide-react` + `@calcom/embed-react` + Plausible + Vercel. Sin `@base-ui/react`. Tests: Vitest 92, threshold 70%.
