# 07 — Wireframes y móvil real

> Dueño: layout responsive. §7.2/7.4 del doc original eran propuestas; aquí va lo implementado.

## Móvil real implementado (2026-09)

| # | Decisión | Implementación |
|---|---|---|
| 1 | Safe-area iPhone | `env(safe-area-inset-bottom)` en `MobileBottomNav`, `CookieBanner` y `pb` del layout |
| 2 | Sin offset mágico | Sticky CTA sobre altura real de la nav (`--sticky-cta-bottom` por JS) |
| 3 | Footer nunca tapado | Layout `pb-[calc(10rem+env(safe-area-inset-bottom))]` en móvil |
| 4 | Sin saltos de viewport | `min-h-[70dvh]` con fallback `vh` |
| 5 | Banner usable | `max-h-[85dvh]` con scroll + cerrar de 44px |
| 6 | Nav accesible | `aria-current="page"` + alto mínimo 48px por tab |
| 7 | Perf gama baja | `theme-anim` a 200ms + `backdrop-filter` desactivado <640px |
| 8 | Mock visible | `HeroDecor` restaurado también en móvil (apilado bajo el contenido) |

## Propuesto pendiente (del análisis original)

- Mid-page Cal inline entre Servicios y FAQ (2º punto de conversión).
- Servicios con swipe horizontal + FAQ acordeón en móvil.
- Botón `Agendar` en Navbar desktop.
- Reducir BottomNav a 4 tabs.
- Ocultar sticky ante el CTA final (`useHideStickyOnVisible`).

## Desktop

Hero 2 columnas `1.15fr/0.85fr` con mock browser a la derecha; Navbar con links + toggle (sin logo D, sin CTA header).
