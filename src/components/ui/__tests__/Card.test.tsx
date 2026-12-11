import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Card } from "../Card"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { Globe } from "lucide-react"

describe("Card", () => {
  it("renderiza children y className custom via cn", () => {
    render(<Card className="custom">Hola</Card>)
    expect(screen.getByText("Hola")).toBeInTheDocument()
    expect(document.querySelector(".custom")).not.toBeNull()
    // superficie sólida sin backdrop-blur (perf: sin capas de desenfoque)
    expect(document.querySelector(".backdrop-blur-xl")).toBeNull()
    expect(screen.getByText("Hola").classList.contains("bg-card/80")).toBe(true)
  })
})

describe("ServiceCard", () => {
  it("renderiza title, description, example y label default", () => {
    render(<ServiceCard title="T" description="D" example="E" icon={Globe} />)
    expect(screen.getByText("T")).toBeInTheDocument()
    expect(screen.getByText("D")).toBeInTheDocument()
    expect(screen.getByText("E")).toBeInTheDocument()
    expect(screen.getByText("Enfoque Práctico")).toBeInTheDocument()
  })

  it("usa label custom si se pasa", () => {
    render(<ServiceCard title="T" description="D" example="E" label="Custom" />)
    expect(screen.getByText("Custom")).toBeInTheDocument()
  })

  it("no renderiza icono si no se pasa", () => {
    const { container } = render(<ServiceCard title="T" description="D" example="E" />)
    // ServiceCard sin icon no tiene svg interno (Card no tiene icono)
    expect(container.querySelector("svg")).toBeNull()
  })
})
