import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Card } from "../Card"
import { ServiceCard } from "@/components/sections/ServiceCard"

describe("Card", () => {
  it("renderiza children y className custom via cn, superficie sólida anti-SLOP", () => {
    render(<Card className="custom">Hola</Card>)
    expect(screen.getByText("Hola")).toBeInTheDocument()
    expect(document.querySelector(".custom")).not.toBeNull()
    // Dirección catálogo (docs/diseno-anti-slop.md): sólido, sin glass,
    // sin sombra difusa ni píldora.
    expect(document.querySelector(".backdrop-blur-xl")).toBeNull()
    expect(screen.getByText("Hola").className).toMatch(/(^|\s)bg-card(\s|$)/)
    expect(screen.getByText("Hola").className).not.toMatch(/rounded-3xl|shadow-/)
  })
})

describe("ServiceCard", () => {
  it("renderiza ficha de catálogo con SKU, título, descripción y público", () => {
    render(<ServiceCard title="T" description="D" example="Ideal para: Clínicas" index={3} />)
    expect(screen.getByText("T")).toBeInTheDocument()
    expect(screen.getByText("D")).toBeInTheDocument()
    expect(screen.getByText("SERV-03")).toBeInTheDocument()
    expect(screen.getByText(/Clínicas/)).toBeInTheDocument()
  })

  it("sin index no muestra SKU y no repite badge decorativo", () => {
    render(<ServiceCard title="T" description="D" example="E" />)
    expect(screen.queryByText(/SERV-/)).toBeNull()
    expect(screen.queryByText("Enfoque Práctico")).toBeNull()
  })

  it("ofrece cotización hacia /contacto con nombre accesible del servicio", () => {
    render(<ServiceCard title="Tienda online" description="D" example="E" index={2} />)
    const link = screen.getByRole("link", { name: /cotizar tienda online/i })
    expect(link).toHaveAttribute("href", "/contacto")
    // Solo-flecha visible: sin texto «Cotizar», área táctil 40px y hover-reveal.
    expect(link.textContent?.trim()).toBe("")
    expect(link).toHaveClass("min-h-10")
    expect(link).toHaveClass("min-w-10")
    expect(link).toHaveClass("hover-reveal")
  })
})
