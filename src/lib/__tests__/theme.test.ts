import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  applyTheme,
  getEffectiveTheme,
  getSystemTheme,
  readStoredTheme,
  removeStoredTheme,
  writeTheme,
} from "@/lib/theme"

let systemDark = false
let reduceMotion = false

function mockMatchMedia() {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("prefers-color-scheme: dark")
      ? systemDark
      : query.includes("prefers-reduced-motion")
        ? reduceMotion
        : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

beforeEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  systemDark = false
  reduceMotion = false
  mockMatchMedia()
  localStorage.clear()
  document.documentElement.className = ""
  document.documentElement.style.colorScheme = ""
  document.head.innerHTML =
    '<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f3f1ed">' +
    '<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#161512">'
})

describe("getSystemTheme", () => {
  it("devuelve dark si el sistema prefiere oscuro", () => {
    systemDark = true
    expect(getSystemTheme()).toBe("dark")
  })

  it("devuelve light si el sistema prefiere claro", () => {
    expect(getSystemTheme()).toBe("light")
  })
})

describe("readStoredTheme", () => {
  it("acepta solo valores light/dark válidos", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark")
    expect(readStoredTheme()).toBe("dark")
    localStorage.setItem(THEME_STORAGE_KEY, "light")
    expect(readStoredTheme()).toBe("light")
  })

  it("devuelve null ante valores corruptos o ausencia", () => {
    expect(readStoredTheme()).toBeNull()
    localStorage.setItem(THEME_STORAGE_KEY, "sepia")
    expect(readStoredTheme()).toBeNull()
  })

  it("devuelve null si localStorage lanza", () => {
    vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("blocked")
    })
    expect(readStoredTheme()).toBeNull()
  })
})

describe("removeStoredTheme", () => {
  it("borra la clave guardada", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark")
    removeStoredTheme()
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })
})

describe("getEffectiveTheme", () => {
  it("resuelve system contra el sistema y respeta los modos fijos", () => {
    systemDark = true
    expect(getEffectiveTheme("system")).toBe("dark")
    expect(getEffectiveTheme("light")).toBe("light")
    expect(getEffectiveTheme("dark")).toBe("dark")
  })
})

describe("applyTheme", () => {
  it("alterna la clase .dark, colorScheme y el meta theme-color", () => {
    applyTheme("dark", false)
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(document.documentElement.style.colorScheme).toBe("dark")

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    expect(meta?.content).toBe(THEME_COLORS.dark)
    expect(meta?.getAttribute("media")).toBeNull()

    applyTheme("light", false)
    expect(document.documentElement.classList.contains("dark")).toBe(false)
    expect(meta?.content).toBe(THEME_COLORS.light)
  })

  it("sin animación cuando hay reduced-motion", () => {
    reduceMotion = true
    applyTheme("dark")
    expect(document.documentElement.classList.contains("theme-anim")).toBe(false)
  })

  it("los toggles rápidos no cortan la animación vigente", () => {
    vi.useFakeTimers()
    applyTheme("light")
    expect(document.documentElement.classList.contains("theme-anim")).toBe(true)

    vi.advanceTimersByTime(300)
    applyTheme("dark")
    vi.advanceTimersByTime(300)
    // El timer del primer toggle quedó cancelado: la clase sigue
    expect(document.documentElement.classList.contains("theme-anim")).toBe(true)

    vi.advanceTimersByTime(200)
    expect(document.documentElement.classList.contains("theme-anim")).toBe(false)
    expect(document.documentElement.classList.contains("dark")).toBe(true)
  })
})

describe("writeTheme", () => {
  it("persiste la elección y la aplica", () => {
    writeTheme("dark")
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark")
    expect(readStoredTheme()).toBe("dark")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
  })

  it("persiste aunque aplicar falle por storage bloqueado al escribir", () => {
    vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("blocked")
    })
    expect(() => writeTheme("dark")).not.toThrow()
    expect(document.documentElement.classList.contains("dark")).toBe(true)
  })
})
