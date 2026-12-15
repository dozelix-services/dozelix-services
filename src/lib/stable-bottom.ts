/**
 * Compensación para barras fijas inferiores (nav móvil, CTA sticky, banner
 * de cookies) frente al giggle transicional de los navegadores móviles.
 *
 * Causa (ticket 0005, verificado en teléfono real): al hacer scroll, la
 * toolbar móvil se muestra/oculta y el layout viewport cambia de alto entre
 * el small viewport (toolbar visible, `svh`) y el large viewport (oculta,
 * `lvh`). Un `fixed bottom-0` sigue el borde inferior de ese viewport; como
 * el borde superior no se desplaza en sincronía durante la animación, la
 * barra salta en pantalla al empezar el scroll y regresa al asentar.
 *
 * Dos modos según cómo se mueve el viewport (verificado por dispositivo):
 *
 * - `bound` (Chrome Android, modo shrink): el alto se expande/contrae
 *   *antes* de que el borde superior se desplace. La corrección sigue a la
 *   última cota asentada (`svh` o `lvh`): cancela el movimiento del borde
 *   inferior durante la transición y al llegar a la cota opuesta reasienta
 *   (corrección 0, sin salto: el borde superior se desplaza en ese mismo
 *   commit). La banda muerta sola no basta aquí: en plena transición el
 *   alto está *dentro* de la banda pero el borde inferior ya se movió.
 * - `deadband` (iOS Safari, Firefox Android): el viewport cambia de forma
 *   continua acoplado a la UI. En ambos estados asentados el `bottom-0`
 *   nativo ya deja la barra en el borde visible (corrección 0 dentro de la
 *   banda); solo se cancela un overshoot fuera de la banda.
 *
 * Historial: la v1 (base fija al cargar) flotaba la nav en el asentado
 * oculto; la v2 (solo banda muerta) no cubría la fase desacoplada de
 * Chrome Android. Ambas medidas en video (ticket 0005).
 */

export type StableBottomMode = "bound" | "deadband"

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

export interface StableBottomState {
  /** Cota asentada vigente en modo bound (svh o lvh del último asiento). */
  settledBound: number | null
  /** Px a trasladar la barra (translateY) para fijarla en pantalla. */
  correction: number
}

/** Desviación máxima que se tolera corregir (toolbar ≈ 50–90 px). */
const MAX_CORRECTION_PX = 120
const KEYBOARD_GAP_PX = 120

export function createStableBottomState(): StableBottomState {
  return { settledBound: null, correction: 0 }
}

function clampCorrection(px: number): number {
  return Math.max(-MAX_CORRECTION_PX, Math.min(MAX_CORRECTION_PX, px))
}

export function nextStableBottomState(
  state: StableBottomState,
  sample: BottomViewportSample,
  mode: StableBottomMode,
): StableBottomState {
  const lo = Math.min(sample.smallHeight, sample.largeHeight)
  const hi = Math.max(sample.smallHeight, sample.largeHeight)

  // Sin viewports dinámicos distinguibles (escritorio, navegador viejo):
  // no hay giggle que corregir y cualquier corrección estorba.
  if (hi - lo < 1) return { settledBound: null, correction: 0 }
  if (sample.scale > 1.01 || sample.keyboardGap > KEYBOARD_GAP_PX) {
    return { ...state, correction: 0 }
  }

  const { innerHeight } = sample

  if (mode === "deadband") {
    if (innerHeight > hi) return { ...state, correction: -Math.min(MAX_CORRECTION_PX, innerHeight - hi) }
    if (innerHeight < lo) return { ...state, correction: Math.min(MAX_CORRECTION_PX, lo - innerHeight) }
    return { ...state, correction: 0 }
  }

  // Modo bound: seguir a la última cota asentada.
  let bound = state.settledBound
  if (bound === null || bound < lo - 1 || bound > hi + 1) {
    // Primera muestra, o la banda cambió (rotación/resize): la cota vigente
    // es la más cercana al alto actual.
    bound =
      innerHeight >= hi - 1 ? hi : innerHeight <= lo + 1 ? lo : innerHeight - lo <= hi - innerHeight ? lo : hi
  } else if (innerHeight >= hi - 1) {
    bound = hi
  } else if (innerHeight <= lo + 1) {
    bound = lo
  }
  return { settledBound: bound, correction: clampCorrection(bound - innerHeight) }
}
