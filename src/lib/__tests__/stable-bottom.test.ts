import { describe, it, expect } from "vitest"
import { stableBottomCorrection, type BottomViewportSample } from "../stable-bottom"

// Banda típica de teléfono: asentado con toolbar visible = svh (600),
// oculta = lvh (660). La primera versión (línea base al cargar) dejaba la
// corrección aplicada en el asentado oculto — la nav flotaba ~51 px sobre
// el CTA (medido en video, ticket 0005) —; la banda muerta corrige eso:
// dentro de [600, 660] no se toca nada.

const sample = (over: Partial<BottomViewportSample> = {}): BottomViewportSample => ({
  innerHeight: 600,
  smallHeight: 600,
  largeHeight: 660,
  scale: 1,
  keyboardGap: 0,
  ...over,
})

describe("stable-bottom", () => {
  it("asentado con toolbar visible (svh) no corrige", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 600 }))).toBe(0)
  })

  it("asentado con toolbar oculta (lvh) no corrige: la nav queda en el borde visible sola", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 660 }))).toBe(0)
  })

  it("durante la animación (alto intermedio) no corrige", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 631 }))).toBe(0)
  })

  it("overshoot sobre lvh al ocultar la toolbar: contra-translada hacia arriba solo el exceso", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 683 }))).toBe(-23)
  })

  it("undershoot bajo svh al mostrar la toolbar: contra-translada hacia abajo solo el defecto", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 577 }))).toBe(23)
  })

  it("acota la corrección a ±120 px", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 900 }))).toBe(-120)
    expect(stableBottomCorrection(sample({ innerHeight: 300 }))).toBe(120)
  })

  it("zoom con pinza (scale > 1) anula la corrección", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 683, scale: 2 }))).toBe(0)
  })

  it("teclado abierto (gap > 120) anula la corrección: manda el nativo", () => {
    expect(stableBottomCorrection(sample({ innerHeight: 683, keyboardGap: 300 }))).toBe(0)
  })

  it("sin banda distinguible (svh == lvh) nunca corrige", () => {
    expect(
      stableBottomCorrection(sample({ innerHeight: 700, smallHeight: 600, largeHeight: 600 })),
    ).toBe(0)
  })

  it("normaliza el orden de la banda aunque lleguen invertidos", () => {
    expect(
      stableBottomCorrection(sample({ innerHeight: 683, smallHeight: 660, largeHeight: 600 })),
    ).toBe(-23)
    expect(
      stableBottomCorrection(sample({ innerHeight: 660, smallHeight: 660, largeHeight: 600 })),
    ).toBe(0)
  })
})
