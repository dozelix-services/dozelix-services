import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { BrandMark } from "../BrandMark"

describe("BrandMark", () => {
  it("renderiza la marca «D >_» recortada y decorativa", () => {
    const { container } = render(<BrandMark className="h-7 w-auto" />)
    const svg = container.querySelector("svg")
    expect(svg).toBeInTheDocument()
    // viewBox recortado al contenido (geometría de mark.svg) y oculto
    // a lectores de pantalla: el nombre accesible lo da el lockup.
    expect(svg).toHaveAttribute("viewBox", "251 176 603 648")
    expect(svg).toHaveAttribute("aria-hidden", "true")
    expect(svg?.querySelectorAll("path").length).toBeGreaterThanOrEqual(2)
  })
})
