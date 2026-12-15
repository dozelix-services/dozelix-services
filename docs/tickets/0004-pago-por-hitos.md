# 0004 — Pago por hitos

Pedido de Samuel (2026-12-15): la sección de pago pasa a modelo por hitos,
en reemplazo del esquema fijo 50% + 50%.

## Modelo

Pago estructurado por hitos acordados en la propuesta cerrada: anticipo al
iniciar y saldo contra entregas verificables, hasta la publicación/entrega
final. Sin suscripción. Los montos por hito se fijan en cada propuesta (ya
no se publica un porcentaje fijo único).

## Alcance

Copy consistente en todos los puntos donde se publica el modelo de pago:
hero, FAQ (+ su JSON-LD espejo), CTA, intro de servicios, ficha de empresa
(meta descripción, datos y bajada), términos §4, y los badges de la imagen
OG y la portada (`Pago 50% + 50%` → `Pago por hitos`), con `cover.png`
regenerada. `docs/diseno-anti-slop.md` conserva su registro histórico
(2026-12-12) con el pago 50/50 de esa decisión.

## Criterios de aceptación

- [x] Ningún `50%`/`50/50` de pago queda en `src/` ni en los textos de
      `public/brand/cover.svg`.
- [x] FAQ visible y JSON-LD `FAQPage` con el mismo texto de respuesta.
- [x] `pnpm typecheck`, `pnpm lint` y `pnpm test:run` en verde.

Seam de verificación: barrido `grep` de `50%|50/50` en `src` +
`pnpm test:run` y revisión visual de portada/OG.
