import { describe, it, expect } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { Footer } from "../Footer"

describe("Footer", () => {
  it("renderiza marca, enlaces y copyright con año actual", () => {
    render(<Footer />)
    expect(screen.getAllByText(/dozelix/i).length).toBeGreaterThan(0)
    expect(screen.getByRole("link", { name: "Servicios" })).toHaveAttribute("href", "/servicios")
    expect(screen.getByRole("link", { name: "Privacidad" })).toHaveAttribute("href", "/privacidad")
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument()
    expect(screen.getByText(/contacto@dozelix.cl/)).toBeInTheDocument()
  })
})
