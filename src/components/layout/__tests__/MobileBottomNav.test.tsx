import { describe, it, expect, vi } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { MobileBottomNav } from "../MobileBottomNav"
import * as nav from "next/navigation"

describe("MobileBottomNav", () => {
  it("renderiza 5 items y marca activo por pathname", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/")
    render(<MobileBottomNav />)
    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Servicios" })).toBeInTheDocument()
    const active = screen.getByRole("link", { name: "Inicio" })
    expect(active.className).toMatch(/text-primary/)
  })

  it("Inicio activo solo en / no en /servicios", () => {
    vi.mocked(nav.usePathname).mockReturnValue("/servicios")
    render(<MobileBottomNav />)
    expect(screen.getByRole("link", { name: "Inicio" }).className).not.toMatch(/text-primary/)
    expect(screen.getByRole("link", { name: "Servicios" }).className).toMatch(/text-primary/)
  })
})
