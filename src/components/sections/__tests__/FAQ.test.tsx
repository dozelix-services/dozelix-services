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

  it("el Cal del panel se oculta bajo lg (en móvil manda el CTA siguiente) y quedan formulario y nota", () => {
    render(<FAQ />)
    const boton = screen.getByRole("button", { name: /agendar llamada/i })
    expect(boton.closest("div.hidden")).toHaveClass("lg:block")
    expect(screen.getByRole("link", { name: /ir al formulario de cotización/i })).toBeInTheDocument()
    expect(screen.getByText(/respondemos en menos de 24 horas/i)).toBeInTheDocument()
  })

  it("panel lateral con las dos salidas: agendar y formulario", () => {
    render(<FAQ />)
    expect(screen.getByRole("heading", { name: /no está tu duda/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar llamada/i })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /ir al formulario de cotización/i })).toHaveAttribute("href", "/contacto")
  })
})
