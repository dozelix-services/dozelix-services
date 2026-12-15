import { describe, it, expect } from "vitest"
import {
  createStableBottomState,
  nextStableBottomState,
  type BottomViewportSample,
  type StableBottomState,
} from "../stable-bottom"

// Banda típica de teléfono: asentado con toolbar visible = svh (600),
// oculta = lvh (660). Histórico (ticket 0005): la v1 (base al cargar)
// flotaba la nav en el asentado oculto; la v2 (solo banda muerta) no cubría
// la fase desacoplada de Chrome Android, donde el borde inferior ya se movió
// aunque el alto siga dentro de la banda.

const sample = (over: Partial<BottomViewportSample> = {}): BottomViewportSample => ({
  innerHeight: 600,
  smallHeight: 600,
  largeHeight: 660,
  scale: 1,
  keyboardGap: 0,
  ...over,
})

const run = (
  samples: BottomViewportSample[],
  mode: "bound" | "deadband",
  initial: StableBottomState = createStableBottomState(),
): StableBottomState => samples.reduce((s, smp) => nextStableBottomState(s, smp, mode), initial)

describe("stable-bottom modo bound (Chrome Android)", () => {
  it("asentado en svh no corrige y fija la cota en svh", () => {
    const s = run([sample({ innerHeight: 600 })], "bound")
    expect(s.correction).toBe(0)
    expect(s.settledBound).toBe(600)
  })

  it("en transición (alto intermedio) cancela el movimiento del borde inferior", () => {
    const s = run([sample({ innerHeight: 600 }), sample({ innerHeight: 631 })], "bound")
    expect(s.correction).toBe(-31)
    expect(s.settledBound).toBe(600)
  })

  it("al llegar a lvh reasienta y la corrección vuelve a 0 sin salto", () => {
    const s = run(
      [sample({ innerHeight: 600 }), sample({ innerHeight: 640 }), sample({ innerHeight: 660 })],
      "bound",
    )
    expect(s.correction).toBe(0)
    expect(s.settledBound).toBe(660)
  })

  it("overshoot sobre lvh se cancela contra la cota nueva", () => {
    const s = run([sample({ innerHeight: 660 }), sample({ innerHeight: 683 })], "bound")
    expect(s.correction).toBe(-23)
  })

  it("reversión parcial a mitad de camino: la cota vigente sigue mandando", () => {
    const s = run(
      [
        sample({ innerHeight: 660 }),
        sample({ innerHeight: 640 }),
        sample({ innerHeight: 655 }),
      ],
      "bound",
    )
    expect(s.settledBound).toBe(660)
    expect(s.correction).toBe(5)
  })

  it("vuelta completa a svh reasienta en svh", () => {
    const s = run(
      [sample({ innerHeight: 660 }), sample({ innerHeight: 620 }), sample({ innerHeight: 600 })],
      "bound",
    )
    expect(s.settledBound).toBe(600)
    expect(s.correction).toBe(0)
  })

  it("si la banda cambió (rotación), la cota fuera de banda se reinicializa", () => {
    const s0 = run([sample({ innerHeight: 660 })], "bound")
    const s = nextStableBottomState(
      s0,
      sample({ innerHeight: 410, smallHeight: 360, largeHeight: 410 }),
      "bound",
    )
    expect(s.settledBound).toBe(410)
    expect(s.correction).toBe(0)
  })

  it("acota la corrección a ±120 px", () => {
    const s = run([sample({ innerHeight: 600 }), sample({ innerHeight: 800 })], "bound")
    // ih=800 ≥ hi-1: reasienta en 660 y el exceso se acota a -120
    expect(s.correction).toBe(-120)
  })
})

describe("stable-bottom modo deadband (iOS/Firefox)", () => {
  it("cero en ambos asentados y dentro de la banda", () => {
    expect(run([sample({ innerHeight: 600 })], "deadband").correction).toBe(0)
    expect(run([sample({ innerHeight: 660 })], "deadband").correction).toBe(0)
    expect(run([sample({ innerHeight: 631 })], "deadband").correction).toBe(0)
  })

  it("solo cancela el overshoot fuera de la banda", () => {
    expect(run([sample({ innerHeight: 683 })], "deadband").correction).toBe(-23)
    expect(run([sample({ innerHeight: 577 })], "deadband").correction).toBe(23)
  })
})

describe("stable-bottom guardas", () => {
  it("zoom (scale > 1) y teclado (gap > 120) anulan la corrección en ambos modos", () => {
    for (const mode of ["bound", "deadband"] as const) {
      expect(run([sample({ innerHeight: 683, scale: 2 })], mode).correction).toBe(0)
      expect(run([sample({ innerHeight: 683, keyboardGap: 300 })], mode).correction).toBe(0)
    }
  })

  it("sin banda distinguible (svh == lvh) nunca corrige", () => {
    for (const mode of ["bound", "deadband"] as const) {
      const s = run([sample({ innerHeight: 700, smallHeight: 600, largeHeight: 600 })], mode)
      expect(s.correction).toBe(0)
    }
  })
})
