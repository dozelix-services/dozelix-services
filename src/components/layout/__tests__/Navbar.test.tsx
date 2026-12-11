import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import { Navbar } from "../Navbar"
import * as nav from "next/navigation"

describe("Navbar", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renderiza logo y links", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<Navbar />)
    expect(screen.getByText(/dozelix/i)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Portafolio" })).toHaveAttribute("href", "/portafolio")
    expect(screen.getByRole("link", { name: "Servicios" })).toHaveAttribute("href", "/servicios")
    expect(screen.getByRole("link", { name: "Contacto" })).toHaveAttribute("href", "/contacto")
  })

  it("marca aria-current page en link activo", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/servicios")
    render(<Navbar />)
    const active = screen.getByRole("link", { name: "Servicios" })
    expect(active).toHaveAttribute("aria-current", "page")
    const inactive = screen.getByRole("link", { name: "Contacto" })
    expect(inactive).not.toHaveAttribute("aria-current")
  })

  it("usa clase activa con bg-card para active", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/sobre-mi")
    render(<Navbar />)
    const link = screen.getByRole("link", { name: "Sobre mí" })
    // bg-card sólido sin backdrop-blur (perf: sin capas de desenfoque)
    expect(link.className).toMatch(/(^|\s)bg-card(\s|$)/)
    expect(link.className).not.toMatch(/backdrop-blur/)
  })
})
