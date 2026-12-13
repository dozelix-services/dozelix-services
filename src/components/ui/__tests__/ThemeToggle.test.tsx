import { describe, it, expect, beforeEach, afterEach } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { ThemeToggle } from "../ThemeToggle"
import { THEME_STORAGE_KEY } from "@/lib/theme"

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark")
    window.localStorage.removeItem(THEME_STORAGE_KEY)
  })

  afterEach(() => {
    document.documentElement.classList.remove("dark")
    window.localStorage.removeItem(THEME_STORAGE_KEY)
  })

  it("alterna la clase .dark en <html> y guarda la elección", () => {
    render(<ThemeToggle />)
    const button = screen.getByRole("button", { name: /modo oscuro/i })
    expect(button).toHaveAttribute("aria-pressed", "false")
    expect(document.documentElement.classList.contains("dark")).toBe(false)

    fireEvent.click(button)
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark")
    expect(screen.getByRole("button", { name: /modo claro/i })).toHaveAttribute("aria-pressed", "true")

    fireEvent.click(screen.getByRole("button", { name: /modo claro/i }))
    expect(document.documentElement.classList.contains("dark")).toBe(false)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light")
  })

  it("refleja el tema oscuro ya aplicado por el script inline al montar", () => {
    document.documentElement.classList.add("dark")
    render(<ThemeToggle />)
    expect(screen.getByRole("button", { name: /modo claro/i })).toHaveAttribute("aria-pressed", "true")
  })
})
