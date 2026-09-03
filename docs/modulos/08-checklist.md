# 08 — Checklist conversión Cal.com

> Dueño: estado real de cada ítem. Verificar antes de dar por cerrado.

## Jerarquía CTA

- [x] Hero: primario `default lg` + secundario `ghost sm`.
- [ ] Botón `Agendar` en Navbar desktop.
- [ ] `{ source }` en cada `track()` (funnel por origen).

## Sticky + BottomNav

- [x] Offset dinámico sobre la nav real + safe-area.
- [ ] `useHideStickyOnVisible` ante el CTA final.
- [ ] Evaluar 4 tabs (hoy 5).

## Hero

- [x] Typo `text-4xl sm:5xl lg:6xl`, `py-16 md:py-24 lg:py-28`.
- [x] Orbs aislados anti-CLS.
- [x] Mock browser visible en móvil y desktop.

## Mid-page

- [ ] Cal inline entre Servicios y FAQ.

## Performance glass

- [x] Sin `backdrop-filter` <640px + `theme-anim` corto en móvil.
- [ ] Clase `glass-safe` explícita (opcional, el media query ya cubre).
