/**
 * Compensación para barras fijas inferiores (nav móvil, CTA sticky, banner
 * de cookies) frente al giggle transicional de los navegadores móviles.
 *
 * Causa (ticket 0005, verificado en teléfono real): al hacer scroll, Chrome
 * Android redimensiona transitoriamente el layout viewport mientras la
 * toolbar se muestra/oculta y un elemento `fixed bottom-0` sigue ese
 * movimiento y vuelve a su sitio al asentarse.
 *
 * Estrategia — banda muerta [svh, lvh]: el alto asentado con toolbar visible
 * es `svh` y con toolbar oculta es `lvh`; en ambos estados el `bottom-0`
 * nativo ya deja la barra en el borde visible, así que dentro de la banda la
 * corrección es 0. Solo el overshoot transitorio *fuera* de la banda (el
 * viewport se pasa del alto final durante la animación) se contra-translada.
 *
 * La primera versión (línea base fija al cargar) dejaba la corrección
 * aplicada en el estado oculto asentado — la nav flotaba ~51 px sobre el
 * CTA, medido en video del 2026-12-15 — porque nunca reasentaba en el modo
 * shrink de Chrome. La banda muerta no necesita reasentar: los límites son
 * constantes del navegador, no del scroll.
 */

export interface BottomViewportSample {
  innerHeight: number
  /** Alto del small viewport (toolbar visible), medido con CSS `svh`. */
  smallHeight: number
  /** Alto del large viewport (toolbar oculta), medido con CSS `lvh`. */
  largeHeight: number
  /** Escala del visual viewport; >1 es zoom con pinza/pan. */
  scale: number
  /**
   * Parte del layout viewport tapada por el teclado u otra UI superpuesta:
   * `innerHeight - visualViewport.height - visualViewport.offsetTop`.
   * Sobre ~120 px hay teclado: manda el comportamiento nativo.
   */
  keyboardGap: number
}

/** Overshoot máximo que se tolera corregir (toolbar ≈ 50–90 px). */
const MAX_OVERSHOOT_PX = 120
const KEYBOARD_GAP_PX = 120

export function stableBottomCorrection(sample: BottomViewportSample): number {
  if (sample.scale > 1.01 || sample.keyboardGap > KEYBOARD_GAP_PX) return 0

  const lo = Math.min(sample.smallHeight, sample.largeHeight)
  const hi = Math.max(sample.smallHeight, sample.largeHeight)
  // Sin viewports dinámicos distinguibles (escritorio, navegador viejo):
  // no hay giggle que corregir y cualquier corrección estorba.
  if (hi - lo < 1) return 0

  if (sample.innerHeight > hi) {
    return -Math.min(MAX_OVERSHOOT_PX, sample.innerHeight - hi)
  }
  if (sample.innerHeight < lo) {
    return Math.min(MAX_OVERSHOOT_PX, lo - sample.innerHeight)
  }
  return 0
}
