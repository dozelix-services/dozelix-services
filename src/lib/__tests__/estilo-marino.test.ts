import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// Regresión del estilo «terminal geométrico marino» (ticket 0003,
// 2026-12-15): fija paleta, tipografías y geometría angular contra los
// archivos reales — si alguien vuelve al azul rey/ámbar o a las fuentes
// del sistema, este test cae con el detalle del token.
const raiz = process.cwd()
const css = readFileSync(join(raiz, "src/css/main.css"), "utf8")
const fonts = readFileSync(join(raiz, "src/lib/fonts.ts"), "utf8")

function tokenHsl(nombre: string): [number, number, number] {
  const match = css.match(new RegExp(`--color-${nombre}:\\s*hsl\\((\\d+)\\s+(\\d+)%\\s+(\\d+)%\\)`))
  if (!match) throw new Error(`--color-${nombre} no encontrado`)
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

describe("estilo terminal geométrico marino (ticket 0003)", () => {
  it("primary es azul marino profundo (H ~222, luz baja)", () => {
    const [h, , l] = tokenHsl("primary")
    expect(h).toBeGreaterThanOrEqual(218)
    expect(h).toBeLessThanOrEqual(228)
    expect(l).toBeLessThanOrEqual(32)
  })

  it("secondary y accent son verde azulado oscuro (H ~189), sin ámbar", () => {
    for (const nombre of ["secondary", "secondary-strong", "accent"]) {
      const [h, , l] = tokenHsl(nombre)
      expect(h).toBeGreaterThanOrEqual(184)
      expect(h).toBeLessThanOrEqual(196)
      expect(l).toBeLessThanOrEqual(34)
    }
    expect(css).not.toMatch(/--color-accent:\s*hsl\(38 /)
  })

  it("existe el contorno gris medio (--color-outline) en claro y oscuro", () => {
    const [h, s, l] = tokenHsl("outline")
    expect(h).toBeGreaterThanOrEqual(215)
    expect(h).toBeLessThanOrEqual(228)
    expect(s).toBeLessThanOrEqual(16)
    expect(l).toBeGreaterThanOrEqual(42)
    expect(l).toBeLessThanOrEqual(54)
    expect(css.slice(css.indexOf("\n  .dark {"))).toMatch(/--color-outline:/)
  })

  it("la geometría es angular: radios de 2 a 6 px en la escala", () => {
    expect(css).toMatch(/--radius:\s*0\.125rem/)
    expect(css).toMatch(/--radius-lg:\s*0\.25rem/)
    expect(css).toMatch(/--radius-3xl:\s*0\.5rem/)
  })

  it("carga Space Grotesk, Inter y JetBrains Mono vía next/font/google", () => {
    expect(fonts).toMatch(/Space_Grotesk/)
    expect(fonts).toMatch(/Inter/)
    expect(fonts).toMatch(/JetBrains_Mono/)
    expect(fonts).toMatch(/"--font-space-grotesk"/)
    expect(css).toMatch(/--font-display:\s*var\(--font-space-grotesk\)/)
    expect(css).toMatch(/--font-sans:\s*var\(--font-inter\)/)
    expect(css).toMatch(/--font-mono:\s*var\(--font-jetbrains-mono\)/)
  })

  it("los titulares h1-h6 usan la fuente display por regla base", () => {
    expect(css).toMatch(/h1,\s*\n\s*h2,\s*\n\s*h3,\s*\n\s*h4,\s*\n\s*h5,\s*\n\s*h6\s*\{\s*\n\s*font-family:\s*var\(--font-display\)/)
  })

  it("marca y OG no conservan los HEX del sistema anterior", () => {
    const brandMark = readFileSync(join(raiz, "src/components/ui/BrandMark.tsx"), "utf8")
    const og = readFileSync(join(raiz, "src/app/opengraph-image.tsx"), "utf8")
    for (const archivo of [brandMark, og]) {
      expect(archivo).not.toMatch(/6475CE|45B890|2455db/i)
    }
    expect(brandMark).toMatch(/var\(--color-primary-strong\)/)
    // Borde de la marca en blanco, tal cual el logo vectorizado (logo-d.svg)
    expect(brandMark).toMatch(/fill="#FFFFFF"/)
    expect(brandMark).not.toMatch(/var\(--color-outline\)/)
  })
})
