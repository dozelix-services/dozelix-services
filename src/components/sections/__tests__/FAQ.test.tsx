import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { FAQ } from "../FAQ"

describe("FAQ", () => {
  it("renderiza 4 preguntas", () => {
    render(<FAQ />)
    expect(screen.getByText(/cuánto tiempo toma/i)).toBeInTheDocument()
    expect(screen.getByText(/formas de pago/i)).toBeInTheDocument()
    expect(screen.getByText(/tendré acceso/i)).toBeInTheDocument()
    expect(screen.getByText(/incluyen hosting/i)).toBeInTheDocument()
    // 4 articles
    expect(document.querySelectorAll("article").length).toBe(4)
  })

  it("panel lateral con las dos salidas: agendar y formulario", () => {
    render(<FAQ />)
    expect(screen.getByRole("heading", { name: /no está tu duda/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar llamada/i })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /ir al formulario de cotización/i })).toHaveAttribute("href", "/contacto")
  })
})
