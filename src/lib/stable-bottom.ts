/**
 * Compensación para barras fijas inferiores (nav móvil, CTA sticky, banner
 * de cookies) frente al giggle transicional de los navegadores móviles.
 *
 * Causa (ticket 0005, verificado en teléfono real): al hacer scroll, Chrome
 * Android (y equivalentes) redimensiona transitoriamente el layout viewport
 * mientras la toolbar se muestra/oculta — el borde inferior del viewport se
 * mueve decenas de px — y lo restaura al terminar la animación. Un elemento
 * `fixed bottom-0` sigue ese movimiento y vuelve a su sitio al asentarse:
 * el «giggle» al bajar y al subir. La posición asentada es la misma con la
 * toolbar visible u oculta.
 *
 * Estrategia: mantener una línea base del alto del layout viewport en estado
 * asentado. Mientras el alto se desvía de la base sin que cambie el ancho ni
 * el `offsetTop` del visual viewport (firma del resize transitorio, con el
 * borde superior quieto), la corrección contra-translada la barra en sentido
 * contrario para fijarla en pantalla. Cuando el borde superior se desplaza
 * (salto de asiento al terminar la animación de la toolbar, pan de teclado,
 * zoom) o el alto se aleja demasiado de la base (rotación, resize genuino),
 * se reasienta la base y la corrección vuelve a 0.
 */

export interface BottomViewportSample {
  innerHeight: number
  innerWidth: number
  offsetTop: number
  scale: number
}

export interface StableBottomState {
  baselineInnerHeight: number
  baselineInnerWidth: number
  lastOffsetTop: number
  /** Px a trasladar la barra (translateY) para fijarla en pantalla. */
  correction: number
}

/** Desviación máxima que se tolera como transitoria (toolbar ≈ 50–90 px). */
const MAX_TRANSIENT_PX = 120
/** Sobre este salto el cambio es genuino (rotación/resize), no transitorio. */
const REBASELINE_DELTA_PX = 160
const EPS_PX = 2

export function createStableBottomState(sample: BottomViewportSample): StableBottomState {
  return {
    baselineInnerHeight: sample.innerHeight,
    baselineInnerWidth: sample.innerWidth,
    lastOffsetTop: sample.offsetTop,
    correction: 0,
  }
}

export function nextStableBottomState(
  state: StableBottomState,
  sample: BottomViewportSample,
): StableBottomState {
  const rebaseline =
    // Zoom con pinza/pan: el layout deja de ser la referencia de pantalla.
    sample.scale > 1.01 ||
    // Rotación o resize genuino: cambia el ancho.
    Math.abs(sample.innerWidth - state.baselineInnerWidth) > EPS_PX ||
    // El borde superior se desplazó: salto de asiento de la toolbar, pan
    // por teclado o gesto de zoom. La base anterior ya no aplica.
    Math.abs(sample.offsetTop - state.lastOffsetTop) > EPS_PX ||
    // Salto de alto demasiado grande para ser la toolbar: resize genuino.
    Math.abs(sample.innerHeight - state.baselineInnerHeight) > REBASELINE_DELTA_PX

  if (rebaseline) {
    return {
      baselineInnerHeight: sample.innerHeight,
      baselineInnerWidth: sample.innerWidth,
      lastOffsetTop: sample.offsetTop,
      correction: 0,
    }
  }

  const raw = state.baselineInnerHeight - sample.innerHeight
  const correction = Math.max(-MAX_TRANSIENT_PX, Math.min(MAX_TRANSIENT_PX, raw))
  return { ...state, lastOffsetTop: sample.offsetTop, correction }
}
