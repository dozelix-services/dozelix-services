import { describe, it, expect, beforeEach } from "vite-plus/test"
import { render, waitFor } from "@testing-library/react"
import { Analytics } from "../Analytics"
import { STORAGE_KEY } from "@/lib/consent"

describe("Analytics", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("no renderiza script sin consent", () => {
    const { container } = render(<Analytics />)
    expect(container.querySelector('script[data-domain="www.dozelix.cl"]')).toBeNull()
  })

  it("no renderiza con analytics:false aunque decided:true", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: false, decided: true }))
    const { container } = render(<Analytics />)
    expect(container.querySelector("script")).toBeNull()
  })

  it("no renderiza con analytics:true pero decided:false", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: true, decided: false }))
    const { container } = render(<Analytics />)
    expect(container.querySelector("script")).toBeNull()
  })

  it("renderiza plausible script con consent analytics:true+decided:true", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: true, decided: true }))
    const { container } = render(<Analytics />)
    const s = container.querySelector('script[data-domain="www.dozelix.cl"]')
    expect(s).not.toBeNull()
    expect(s?.getAttribute("src")).toBe("https://plausible.io/js/script.js")
  })

  it("reacciona a evento dozelix:consent", async () => {
    const { container } = render(<Analytics />)
    expect(container.querySelector("script")).toBeNull()

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: true, decided: true }))
    window.dispatchEvent(new CustomEvent("dozelix:consent", { detail: { analytics: true, decided: true } }))

    await waitFor(() => {
      expect(container.querySelector('script[data-domain="www.dozelix.cl"]')).not.toBeNull()
    })
  })

  it("maneja JSON inválido sin throw", () => {
    localStorage.setItem(STORAGE_KEY, "{bad")
    expect(() => render(<Analytics />)).not.toThrow()
  })
})
