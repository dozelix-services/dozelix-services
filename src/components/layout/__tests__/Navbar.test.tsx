import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Navbar } from "../Navbar"
import * as nav from "next/navigation"

describe("Navbar", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // El spy de reduced-motion no se puede restaurar (propiedad no-configurable
    // en el setup): se reasigna el mock base en cada test
    window.matchMedia = vi.fn().mockImplementation(
      (query: string) =>
        ({
          matches: false,
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList,
    ) as unknown as typeof window.matchMedia
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("renderiza marca y links", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<Navbar />)
    // Logo junto al wordmark visible (pedido Samuel, 2026-12-15); el
    // aria-label se mantiene como nombre accesible exacto del enlace.
    expect(screen.getByRole("link", { name: "Dozelix services" })).toBeInTheDocument()
    expect(screen.getByText("Dozelix")).toBeInTheDocument()
    expect(screen.getByText("services")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Portafolio" })).toHaveAttribute("href", "/portafolio")
    expect(screen.getByRole("link", { name: "Servicios" })).toHaveAttribute("href", "/servicios")
    expect(screen.getByRole("link", { name: "Contacto" })).toHaveAttribute("href", "/contacto")
    // CTA persistente hacia el servicio, visible sin scroll en toda página
    expect(screen.getByRole("link", { name: /agendar asesoría/i })).toHaveAttribute("href", "/contacto")
  })

  it("marca aria-current page en link activo", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/servicios")
    render(<Navbar />)
    const active = screen.getByRole("link", { name: "Servicios" })
    expect(active).toHaveAttribute("aria-current", "page")
    const inactive = screen.getByRole("link", { name: "Contacto" })
    expect(inactive).not.toHaveAttribute("aria-current")
  })

  it("la marca en la vista principal sube al inicio con scroll suave", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<Navbar />)
    const logo = screen.getByRole("link", { name: /dozelix/i })
    expect(fireEvent.click(logo)).toBe(false) // preventDefault: no re-navega
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" })
  })

  it("la marca en la vista principal respeta reduced-motion", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("reduced-motion"),
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList,
    )
    render(<Navbar />)
    fireEvent.click(screen.getByRole("link", { name: /dozelix/i }))
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" })
  })

  it("la marca desde otra ruta no intercepta la navegación", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/servicios")
    render(<Navbar />)
    const logo = screen.getByRole("link", { name: /dozelix/i })
    expect(fireEvent.click(logo)).toBe(true) // default no prevenido: el router navega a /
    expect(logo).toHaveAttribute("href", "/")
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it("un link a la ruta actual (Portafolio en /portafolio) sube al inicio igual que la marca", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/portafolio")
    render(<Navbar />)
    const link = screen.getByRole("link", { name: "Portafolio" })
    expect(fireEvent.click(link)).toBe(false)
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" })
  })

  it("un link a otra ruta no intercepta la navegación", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<Navbar />)
    const link = screen.getByRole("link", { name: "Portafolio" })
    expect(fireEvent.click(link)).toBe(true)
    expect(link).toHaveAttribute("href", "/portafolio")
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it("ctrl+click en la ruta actual no se intercepta (nueva pestaña)", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/portafolio")
    render(<Navbar />)
    const link = screen.getByRole("link", { name: "Portafolio" })
    expect(fireEvent.click(link, { ctrlKey: true })).toBe(true)
    expect(window.scrollTo).not.toHaveBeenCalled()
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
