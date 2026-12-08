import { describe, it, expect, vi } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { Hero } from "../Hero"

describe("Hero", () => {
  it("renderiza badge, H1, CTAs y TypeWriter placeholder", () => {
    // mock matchMedia para TypeWriter reducido false
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: false,
      media: "",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)

    render(<Hero />)
    expect(screen.getByText(/desarrollo web & sistemas/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /agendar asesoría/i })).toHaveAttribute("href", "/contacto")
    expect(screen.getByRole("link", { name: /explorar servicios/i })).toHaveAttribute("href", "/servicios")
    expect(screen.getByText(/respuesta en <24h/i)).toBeInTheDocument()
  })
})
