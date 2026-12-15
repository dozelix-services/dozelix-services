import "@testing-library/jest-dom/vitest"
import { vi } from "vitest"
import React from "react"

// ── next/font/google ──
vi.mock("next/font/google", () => ({
  JetBrains_Mono: () => ({ variable: "--font-jetbrains-mono-mock", className: "font-mock" }),
  Inter: () => ({ variable: "--font-inter-mock", className: "font-mock" }),
  Space_Grotesk: () => ({ variable: "--font-space-grotesk-mock", className: "font-mock" }),
}))

// ── next/image ──
// Renderiza <img> real para assertions, sin optimización
vi.mock("next/image", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: (props: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { priority, fill, ...rest } = props
    return React.createElement("img", rest)
  },
}))

// ── next/link ──
vi.mock("next/link", () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: ({ children, href, ...rest }: any) =>
    React.createElement("a", { href, ...rest }, children),
}))

// ── next/dynamic ──
vi.mock("next/dynamic", () => ({
  default: () => {
    const ReactMod = require("react")
    const Comp = () => ReactMod.createElement("div", { "data-mock-dynamic": "true" }, "dynamic")
    return Comp
  },
}))

// ── next/navigation ──
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() })),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}))

// ── next/script ──
vi.mock("next/script", () => ({
  default: (props: Record<string, unknown>) =>
    React.createElement("script", { ...props, "data-mock-next-script": "true" }),
}))

// ── @vercel/og (solo import, no render real en unit) ──
vi.mock("@vercel/og", () => ({
  ImageResponse: class ImageResponse {
    constructor(
      public element: unknown,
      public options: unknown
    ) {}
  },
}))

// ── @calcom/embed-react ──
vi.mock("@calcom/embed-react", () => ({
  getCalApi: vi.fn(async () => {
    const cal = vi.fn()
    return cal
  }),
}))

// ── matchMedia / requestAnimationFrame / IntersectionObserver ──
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// happy-dom no trae scrollTo
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

// happy-dom 20+ requiere polyfill de localStorage si no hay --localstorage-file
if (typeof (globalThis as unknown as Record<string, unknown>).localStorage === "undefined") {
  const store = new Map<string, string>()
  const mockLS = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => store.set(k, String(v)),
    removeItem: (k: string) => store.delete(k),
    clear: () => store.clear(),
    get length() {
      return store.size
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
  }
  Object.defineProperty(window, "localStorage", { value: mockLS, writable: true })
  Object.defineProperty(globalThis, "localStorage", { value: mockLS, writable: true })
} else {
  // asegurar globalThis alias
  Object.defineProperty(globalThis, "localStorage", {
    value: (window as unknown as Record<string, unknown>).localStorage,
    writable: true,
  })
}

if (typeof globalThis.IntersectionObserver === "undefined") {
  class MockIntersectionObserver {
    observe = vi.fn()
    unobserve = vi.fn()
    disconnect = vi.fn()
  }
  (globalThis as unknown as Record<string, unknown>).IntersectionObserver = MockIntersectionObserver
}

if (typeof globalThis.ResizeObserver === "undefined") {
  class MockResizeObserver {
    observe = vi.fn()
    unobserve = vi.fn()
    disconnect = vi.fn()
  }
  (globalThis as unknown as Record<string, unknown>).ResizeObserver = MockResizeObserver
}
