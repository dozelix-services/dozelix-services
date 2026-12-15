import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// Lee los tokens reales de main.css: si alguien baja la luz de un token
// de texto, este test cae antes de que el contraste llegue a producción.
const css = readFileSync(join(process.cwd(), "src/css/main.css"), "utf8")

type HSL = [number, number, number]

function token(name: string, source: string = css): HSL {
  const re = new RegExp(`--color-${name}:\\s*hsl\\((\\d+)\\s+(\\d+)%\\s+(\\d+)%\\)`)
  const match = source.match(re)
  if (!match) throw new Error(`Token --color-${name} no encontrado en main.css`)
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

// Bloque `.dark`: desde 2026-12-15 (ticket 0003) el contraste AA se fija
// también en oscuro, no solo en el tema claro que lee `token()` por defecto.
const darkCss = css.slice(css.indexOf("\n  .dark {"))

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

const TEXT_TOKENS = [
  "foreground",
  "muted-foreground",
  "primary-strong",
  "secondary-strong",
  "destructive-strong",
]
const SURFACES = ["background", "card"]

describe("contraste AA de la paleta única", () => {
  it.each(TEXT_TOKENS)("%s sobre background y card ≥ 4.5:1", (name) => {
    for (const surface of SURFACES) {
      expect(contrast(token(name), token(surface))).toBeGreaterThanOrEqual(4.5)
    }
  })

  // El texto secundario se usa en tamaños chicos (12–14px): exigencia mayor.
  it("muted-foreground sobre background y card ≥ 7:1 (legibilidad)", () => {
    for (const surface of SURFACES) {
      expect(contrast(token("muted-foreground"), token(surface))).toBeGreaterThanOrEqual(7)
    }
  })

  it("ring sobre background ≥ 3:1 (indicador no-texto)", () => {
    expect(contrast(token("ring"), token("background"))).toBeGreaterThanOrEqual(3)
  })

  it.each(TEXT_TOKENS)("%s sobre background y card oscuros ≥ 4.5:1", (name) => {
    for (const surface of SURFACES) {
      expect(contrast(token(name, darkCss), token(surface, darkCss))).toBeGreaterThanOrEqual(4.5)
    }
  })

  it("muted-foreground oscuro sobre background y card ≥ 7:1 (legibilidad)", () => {
    for (const surface of SURFACES) {
      expect(contrast(token("muted-foreground", darkCss), token(surface, darkCss))).toBeGreaterThanOrEqual(7)
    }
  })

  it("ring oscuro sobre background oscuro ≥ 3:1 (indicador no-texto)", () => {
    expect(contrast(token("ring", darkCss), token("background", darkCss))).toBeGreaterThanOrEqual(3)
  })
})
