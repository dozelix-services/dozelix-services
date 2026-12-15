import { describe, it, expect, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { MobileBottomNav } from "../MobileBottomNav"
import * as nav from "next/navigation"

describe("MobileBottomNav", () => {
  it("renderiza 5 items y marca activo por pathname", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<MobileBottomNav />)
    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Servicios" })).toBeInTheDocument()
    const active = screen.getByRole("link", { name: "Inicio" })
    expect(active.className).toMatch(/text-secondary-strong/)
  })

  it("tap en la ruta actual (Portafolio) sube al inicio, igual que desktop", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/portafolio")
    render(<MobileBottomNav />)
    vi.mocked(window.scrollTo).mockClear()
    const link = screen.getByRole("link", { name: "Portafolio" })
    expect(fireEvent.click(link)).toBe(false)
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" })
  })

  it("la nav se fija en pantalla con la corrección de viewport (ticket 0005)", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<MobileBottomNav />)
    const el = screen.getByRole("navigation", { name: /móvil inferior/i })
    expect(el.style.transform).toMatch(/translateY\(var\(--stable-bottom-correction/)
  })

  it("Inicio activo solo en / no en /servicios", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/servicios")
    render(<MobileBottomNav />)
    expect(screen.getByRole("link", { name: "Inicio" }).className).not.toMatch(/text-secondary-strong/)
    expect(screen.getByRole("link", { name: "Servicios" }).className).toMatch(/text-secondary-strong/)
  })
})
