import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { CTA } from "../CTA"

describe("CTA", () => {
  it("renderiza título y botón agendar", () => {
    render(<CTA />)
    expect(screen.getByRole("heading", { level: 2, name: /elige un servicio/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar llamada/i })).toBeInTheDocument()
  })
})
