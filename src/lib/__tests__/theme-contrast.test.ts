import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// Lee los tokens reales de main.css: si alguien baja la luz de un token
// de texto, este test cae antes de que el contraste llegue a producción.
const css = readFileSync(join(process.cwd(), "src/css/main.css"), "utf8")

type HSL = [number, number, number]

function tokens(name: string): HSL[] {
  const re = new RegExp(`--color-${name}:\\s*hsl\\((\\d+)\\s+(\\d+)%\\s+(\\d+)%\\)`, "g")
  return [...css.matchAll(re)].map((m) => [Number(m[1]), Number(m[2]), Number(m[3])])
}

function token(name: string, modeIndex: number): HSL {
  const found = tokens(name)
  const value = found[modeIndex] ?? found[0]
  if (!value) throw new Error(`Token --color-${name} no encontrado en main.css`)
  return value
}

function luminance([h, s, l]: HSL): number {
  const sat = s / 100
  const lig = l / 100
  const c = (1 - Math.abs(2 * lig - 1)) * sat
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = lig - c / 2
  const sector = Math.floor(h / 60) % 6
  const rgb = [
    [c, x, 0],
    [x, c, 0],
    [0, c, x],
    [0, x, c],
    [x, 0, c],
    [c, 0, x],
  ][sector].map((v) => v + m)
  const linear = rgb.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
}

function contrast(a: HSL, b: HSL): number {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

const TEXT_TOKENS = ["foreground", "muted-foreground", "primary-strong", "destructive-strong"]
const SURFACES = ["background", "card"]

describe.each([
  { mode: "claro", modeIndex: 0 },
  { mode: "oscuro", modeIndex: 1 },
])("contraste AA en modo $mode", ({ modeIndex }) => {
  it.each(TEXT_TOKENS)("%s sobre background y card ≥ 4.5:1", (name) => {
    for (const surface of SURFACES) {
      expect(contrast(token(name, modeIndex), token(surface, modeIndex))).toBeGreaterThanOrEqual(4.5)
    }
  })

  it("ring sobre background ≥ 3:1 (indicador no-texto)", () => {
    expect(contrast(token("ring", modeIndex), token("background", modeIndex))).toBeGreaterThanOrEqual(3)
  })
})
