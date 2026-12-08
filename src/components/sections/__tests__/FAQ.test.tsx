import { describe, it, expect } from "vite-plus/test"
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
})
