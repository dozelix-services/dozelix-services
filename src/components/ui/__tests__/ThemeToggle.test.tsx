import { act, fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { THEME_STORAGE_KEY } from "@/lib/theme"

type Listener = (e: MediaQueryListEvent) => void

class MockMediaQueryList {
  media = "(prefers-color-scheme: dark)"
  onchange: ((e: MediaQueryListEvent) => void) | null = null
  private listeners = new Set<Listener>()

  constructor(public matches: boolean) {}

  addEventListener(_type: string, listener: Listener) {
    this.listeners.add(listener)
  }
  removeEventListener(_type: string, listener: Listener) {
    this.listeners.delete(listener)
  }
  addListener(listener: Listener) {
    this.listeners.add(listener)
  }
  removeListener(listener: Listener) {
    this.listeners.delete(listener)
  }
  dispatchEvent() {
    return true
  }

  get listenerCount() {
    return this.listeners.size
  }

  setMatches(value: boolean) {
    this.matches = value
    const event = { matches: value, media: this.media } as MediaQueryListEvent
    this.listeners.forEach((l) => l(event))
  }
}

let darkQuery: MockMediaQueryList
let reduceQuery: MockMediaQueryList

beforeEach(() => {
  darkQuery = new MockMediaQueryList(false)
  reduceQuery = new MockMediaQueryList(false)
  window.matchMedia = vi.fn().mockImplementation((query: string) =>
    query.includes("prefers-color-scheme") ? darkQuery : reduceQuery,
  ) as unknown as typeof window.matchMedia
  localStorage.clear()
  document.documentElement.className = ""
})

function getToggle() {
  return screen.getByRole("button", { name: /Tema:/ })
}

describe("ThemeToggle", () => {
  it("sin preferencia guardada arranca en modo sistema siguiendo al SO", () => {
    darkQuery.matches = true
    render(<ThemeToggle />)
    expect(getToggle()).toHaveAttribute("aria-label", "Tema: sistema. Cambiar a claro")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(document.querySelector('[data-theme-icon="system"]')).toHaveClass("scale-100")
  })

  it("respeta la preferencia guardada sobre el sistema", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark")
    render(<ThemeToggle />)
    expect(getToggle()).toHaveAttribute("aria-label", "Tema: oscuro. Cambiar a sistema")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(document.querySelector('[data-theme-icon="dark"]')).toHaveClass("scale-100")
  })

  it("cicla claro → oscuro → sistema y persiste cada modo", () => {
    render(<ThemeToggle />)
    const button = getToggle()

    fireEvent.click(button)
    expect(button).toHaveAttribute("aria-label", "Tema: claro. Cambiar a oscuro")
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light")
    expect(document.documentElement.classList.contains("dark")).toBe(false)

    fireEvent.click(button)
    expect(button).toHaveAttribute("aria-label", "Tema: oscuro. Cambiar a sistema")
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark")
    expect(document.documentElement.classList.contains("dark")).toBe(true)

    fireEvent.click(button)
    expect(button).toHaveAttribute("aria-label", "Tema: sistema. Cambiar a claro")
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })

  it("sigue al sistema solo en modo sistema", () => {
    render(<ThemeToggle />)
    const button = getToggle()

    act(() => darkQuery.setMatches(true))
    expect(document.documentElement.classList.contains("dark")).toBe(true)

    fireEvent.click(button) // claro guardado
    act(() => darkQuery.setMatches(false))
    expect(document.documentElement.classList.contains("dark")).toBe(false)

    fireEvent.click(button) // oscuro guardado
    act(() => darkQuery.setMatches(true))
    expect(document.documentElement.classList.contains("dark")).toBe(true)
  })

  it("sincroniza cambios hechos en otra pestaña (evento storage)", () => {
    render(<ThemeToggle />)
    const button = getToggle()
    expect(button).toHaveAttribute("aria-label", "Tema: sistema. Cambiar a claro")

    localStorage.setItem(THEME_STORAGE_KEY, "dark")
    const storageEvent = new Event("storage")
    Object.defineProperty(storageEvent, "key", { value: THEME_STORAGE_KEY })
    fireEvent(window, storageEvent)
    expect(button).toHaveAttribute("aria-label", "Tema: oscuro. Cambiar a sistema")
    expect(document.documentElement.classList.contains("dark")).toBe(true)

    localStorage.removeItem(THEME_STORAGE_KEY)
    fireEvent(window, storageEvent)
    expect(button).toHaveAttribute("aria-label", "Tema: sistema. Cambiar a claro")
    expect(document.documentElement.classList.contains("dark")).toBe(false)
  })

  it("quita los listeners al desmontar", () => {
    const { unmount } = render(<ThemeToggle />)
    expect(darkQuery.listenerCount).toBe(1)
    unmount()
    expect(darkQuery.listenerCount).toBe(0)
  })
})
