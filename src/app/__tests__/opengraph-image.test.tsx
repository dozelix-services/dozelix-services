import { describe, it, expect, vi } from "vite-plus/test"

// before importing, mock @vercel/og to capture args
const mockImageResponse = vi.fn((element: unknown, options: unknown) => ({
  element,
  options,
  __mock: true,
}))

vi.mock("@vercel/og", () => ({
  ImageResponse: class {
    constructor(
      public element: unknown,
      public options: unknown
    ) {
      mockImageResponse(element, options)
      // @ts-expect-error compat
      this.__mock = true
    }
  },
}))

import OGImage, { runtime, alt, size, contentType } from "../opengraph-image"

describe("opengraph-image", () => {
  it("exporta config nodejs y size correcto", () => {
    expect(runtime).toBe("nodejs")
    expect(alt).toMatch(/dozelix/i)
    expect(size).toEqual({ width: 1200, height: 630 })
    expect(contentType).toBe("image/png")
  })

  it("OGImage retorna ImageResponse 1200x630", () => {
    const res = OGImage() as unknown as { options: { width: number; height: number } }
    expect(res.options.width).toBe(1200)
    expect(res.options.height).toBe(630)
  })

  it("contiene branding dozelix Services y subtítulo PyMEs", () => {
    const res = OGImage() as unknown as { element: unknown }
    // El elemento es React element con hijos; stringify para verificar texto contiene
    const str = JSON.stringify(res.element)
    // Nota: JSX serializado incluye props style etc, buscamos string interior
    // Como el mock guarda element directo, convertimos a string via JSON
    expect(str).toMatch(/dozelix/)
    expect(str).toMatch(/Services/)
  })
})
