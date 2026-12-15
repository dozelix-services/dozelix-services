import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, waitFor } from "@testing-library/react"
import { GoogleAnalytics } from "../GoogleAnalytics"
import { Clarity } from "../Clarity"
import { MetaPixel } from "../MetaPixel"
import { STORAGE_KEY } from "@/lib/consent"

// Loaders opt-in (GA4, Clarity, Meta Pixel): solo renderizan con
// consentimiento analytics Y con su ID en env; en cualquier otro caso
// no deben dejar ni un <script> en el DOM.
function consentAnalytics(value: boolean) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: value, decided: true }))
}

describe("loaders de tracking opt-in", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe("GoogleAnalytics", () => {
    it("sin env no renderiza nada, ni con consent", async () => {
      consentAnalytics(true)
      const { container } = render(<GoogleAnalytics />)
      await waitFor(() => expect(container.querySelector("script")).toBeNull())
    })

    it("con env pero sin consent no renderiza", () => {
      vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "G-TEST12345")
      const { container } = render(<GoogleAnalytics />)
      expect(container.querySelector("script")).toBeNull()
    })

    it("con env y consent carga gtag.js con el measurement ID", async () => {
      vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "G-TEST12345")
      consentAnalytics(true)
      const { container } = render(<GoogleAnalytics />)

      await waitFor(() => {
        const s = container.querySelector('script[src*="googletagmanager.com/gtag/js"]')
        expect(s).not.toBeNull()
        expect(s?.getAttribute("src")).toContain("id=G-TEST12345")
      })
      expect(container.textContent).toContain("gtag('config','G-TEST12345')")
    })

    it("ignora un env con formato inválido", () => {
      vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "no-es-un-id")
      consentAnalytics(true)
      const { container } = render(<GoogleAnalytics />)
      expect(container.querySelector("script")).toBeNull()
    })
  })

  describe("Clarity", () => {
    it("sin env no renderiza nada, ni con consent", async () => {
      consentAnalytics(true)
      const { container } = render(<Clarity />)
      await waitFor(() => expect(container.querySelector("script")).toBeNull())
    })

    it("con env pero sin consent no renderiza", () => {
      vi.stubEnv("NEXT_PUBLIC_CLARITY_PROJECT_ID", "ab12cd34ef")
      const { container } = render(<Clarity />)
      expect(container.querySelector("script")).toBeNull()
    })

    it("con env y consent inyecta el snippet con el project ID", async () => {
      vi.stubEnv("NEXT_PUBLIC_CLARITY_PROJECT_ID", "ab12cd34ef")
      consentAnalytics(true)
      const { container } = render(<Clarity />)

      await waitFor(() => {
        expect(container.textContent).toContain("https://www.clarity.ms/tag/")
        expect(container.textContent).toContain("ab12cd34ef")
      })
    })
  })

  describe("MetaPixel", () => {
    it("sin env no renderiza nada, ni con consent", async () => {
      consentAnalytics(true)
      const { container } = render(<MetaPixel />)
      await waitFor(() => expect(container.querySelector("script")).toBeNull())
    })

    it("con env pero sin consent no renderiza", () => {
      vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "123456789012345")
      const { container } = render(<MetaPixel />)
      expect(container.querySelector("script")).toBeNull()
    })

    it("con env y consent carga fbevents.js e inicializa el pixel", async () => {
      vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "123456789012345")
      consentAnalytics(true)
      const { container } = render(<MetaPixel />)

      await waitFor(() => {
        const s = container.querySelector('script[src*="connect.facebook.net"]')
        expect(s).not.toBeNull()
      })
      expect(container.textContent).toContain("fbq('init','123456789012345')")
      expect(container.textContent).toContain("fbq('track','PageView')")
    })

    it("ignora un pixel ID no numérico", () => {
      vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "abc123")
      consentAnalytics(true)
      const { container } = render(<MetaPixel />)
      expect(container.querySelector("script")).toBeNull()
    })
  })
})
