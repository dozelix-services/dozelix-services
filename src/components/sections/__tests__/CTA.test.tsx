import { describe, it, expect } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { CTA } from "../CTA"

describe("CTA", () => {
  it("renderiza título y botón agendar", () => {
    render(<CTA />)
    expect(screen.getByRole("heading", { level: 2, name: /llevar tu pyme/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar llamada/i })).toBeInTheDocument()
  })
})
