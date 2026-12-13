import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// Regresión anti-SLOP (docs/diseno-anti-slop.md): la dirección es catálogo
// de tienda sólido — sin glassmorphism, sin gradientes/orbes decorativos,
// sin sombras difusas arbitrarias ni píldoras en botones. Escanea el código
// fuente (no tests) para que el patrón no vuelva en silencio.
const SRC = join(process.cwd(), "src")

function fuentes(): Array<{ ruta: string; contenido: string }> {
  const salida: Array<{ ruta: string; contenido: string }> = []
  const recorrer = (dir: string) => {
    for (const nombre of readdirSync(dir)) {
      const ruta = join(dir, nombre)
      if (statSync(ruta).isDirectory()) {
        if (nombre !== "__tests__") recorrer(ruta)
      } else if (/\.(ts|tsx|css)$/.test(nombre)) {
        salida.push({ ruta: ruta.replace(SRC, "src"), contenido: readFileSync(ruta, "utf8") })
      }
    }
  }
  recorrer(SRC)
  return salida
}

const PROHIBIDOS: Array<[string, RegExp]> = [
  ["glassmorphism (backdrop-blur)", /backdrop-blur/],
  ["animación glow decorativa", /pulse-glow/],
  ["gradientes decorativos", /bg-gradient|radial-gradient|linear-gradient/],
  ["orbes con blur arbitrario", /blur-\[/],
  ["icono Sparkles de relleno", /Sparkles/],
  ["sombra difusa arbitraria", /shadow-\[/],
]

// Excepción documentada: HeroDecor (web embebida en CSS del hero) fue
// restaurada por decisión explícita del negocio el 2026-12-12 («quiero que
// vuelva la web embebida diseñada en CSS»), sombra difusa incluida solo en
// su badge flotante. El resto del sitio sigue bajo la regla.
const EXENTOS: Record<string, RegExp[]> = {
  "src/components/sections/HeroDecor.tsx": [/shadow-\[/],
}

describe("diseño anti-SLOP (catálogo de tienda)", () => {
  it.each(PROHIBIDOS)("%s no aparece en el código fuente", (_label, patron) => {
    const infractores = fuentes()
      .filter((f) => patron.test(f.contenido))
      .filter((f) => !(EXENTOS[f.ruta] ?? []).some((exento) => exento.test(f.contenido) && exento.source === patron.source))
      .map((f) => f.ruta)
    expect(infractores).toEqual([])
  })

  it("main.css declara fondo plano: sin radial-gradient ni keyframes decorativos", () => {
    const css = readFileSync(join(SRC, "css/main.css"), "utf8")
    expect(css).not.toMatch(/radial-gradient|@keyframes pulse-glow/)
    expect(css).toMatch(/--radius:\s*0\.375rem/)
  })
})
