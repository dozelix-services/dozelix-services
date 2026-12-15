import { describe, it, expect } from "vitest"
import {
  createStableBottomState,
  nextStableBottomState,
  type BottomViewportSample,
} from "../stable-bottom"

// Alto asentado con toolbar visible (carga inicial) y oculta (tras scroll):
// en Chrome Android el viewport transitoriamente se pasa de ambos valores
// durante la animación y vuelve; la corrección debe cancelarlo (ticket 0005).
const sample = (over: Partial<BottomViewportSample> = {}): BottomViewportSample => ({
  innerHeight: 640,
  innerWidth: 360,
  offsetTop: 0,
  scale: 1,
  ...over,
})

describe("stable-bottom", () => {
  it("parte sin corrección con la base en el alto de carga", () => {
    const s = createStableBottomState(sample())
    expect(s.correction).toBe(0)
    expect(s.baselineInnerHeight).toBe(640)
  })

  it("viewport que crece transitoriamente (scroll abajo): contra-translada hacia arriba", () => {
    let s = createStableBottomState(sample({ innerHeight: 600, offsetTop: 56 }))
    s = nextStableBottomState(s, sample({ innerHeight: 660, offsetTop: 56 }))
    expect(s.correction).toBe(-60)
    // La base no se mueve durante el transitorio: ese es el punto
    expect(s.baselineInnerHeight).toBe(600)
  })

  it("viewport que encoge transitoriamente (scroll arriba): contra-translada hacia abajo", () => {
    let s = createStableBottomState(sample({ innerHeight: 660 }))
    s = nextStableBottomState(s, sample({ innerHeight: 612 }))
    expect(s.correction).toBe(48)
  })

  it("al asentarse con salto de offsetTop (toolbar terminada) reasienta la base y anula la corrección", () => {
    let s = createStableBottomState(sample({ innerHeight: 600, offsetTop: 56 }))
    s = nextStableBottomState(s, sample({ innerHeight: 668, offsetTop: 56 }))
    expect(s.correction).toBe(-68)
    // Chrome termina la animación: el borde superior salta y el alto queda
    // en su valor asentado (660); la barra ya está en pantalla por el
    // bottom nativo, así que la corrección debe volver a 0 sin salto.
    s = nextStableBottomState(s, sample({ innerHeight: 660, offsetTop: 0 }))
    expect(s.correction).toBe(0)
    expect(s.baselineInnerHeight).toBe(660)
  })

  it("tras reasentar, un nuevo transitorio en sentido contrario se compensa contra la base nueva", () => {
    let s = createStableBottomState(sample({ innerHeight: 600, offsetTop: 56 }))
    s = nextStableBottomState(s, sample({ innerHeight: 660, offsetTop: 0 }))
    s = nextStableBottomState(s, sample({ innerHeight: 618, offsetTop: 0 }))
    expect(s.correction).toBe(42)
  })

  it("rotación (cambia el ancho) reasienta y anula la corrección", () => {
    let s = createStableBottomState(sample({ innerHeight: 640 }))
    s = nextStableBottomState(s, sample({ innerHeight: 620 }))
    expect(s.correction).toBe(20)
    s = nextStableBottomState(s, sample({ innerHeight: 360, innerWidth: 640 }))
    expect(s.correction).toBe(0)
    expect(s.baselineInnerHeight).toBe(360)
    expect(s.baselineInnerWidth).toBe(640)
  })

  it("salto de alto genuino (>160px sin cambio de ancho) reasienta", () => {
    let s = createStableBottomState(sample({ innerHeight: 640 }))
    s = nextStableBottomState(s, sample({ innerHeight: 430 }))
    expect(s.correction).toBe(0)
    expect(s.baselineInnerHeight).toBe(430)
  })

  it("zoom con pinza (scale > 1) anula la corrección y reasienta", () => {
    let s = createStableBottomState(sample({ innerHeight: 640 }))
    s = nextStableBottomState(s, sample({ innerHeight: 620 }))
    expect(s.correction).toBe(20)
    s = nextStableBottomState(s, sample({ innerHeight: 620, scale: 2 }))
    expect(s.correction).toBe(0)
  })

  it("acota la corrección a ±120px aunque el transitorio sea mayor", () => {
    let s = createStableBottomState(sample({ innerHeight: 640 }))
    s = nextStableBottomState(s, sample({ innerHeight: 760 }))
    expect(s.correction).toBe(-120)
  })

  it("sin desviación no corrige", () => {
    const s0 = createStableBottomState(sample())
    const s = nextStableBottomState(s0, sample())
    expect(s.correction).toBe(0)
    expect(s.baselineInnerHeight).toBe(640)
  })
})
