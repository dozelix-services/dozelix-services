import { describe, it, expect, beforeEach, vi } from "vite-plus/test"
import { readConsent, writeConsent, STORAGE_KEY, type Consent } from "../consent"

describe("consent lib", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  describe("readConsent", () => {
    it("retorna null si no hay clave", () => {
      expect(readConsent()).toBeNull()
    })

    it("parsea JSON válido", () => {
      const c: Consent = { necessary: true, analytics: true, decided: true }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(c))
      expect(readConsent()).toEqual(c)
    })

    it("retorna null con JSON inválido", () => {
      localStorage.setItem(STORAGE_KEY, "{bad json")
      expect(readConsent()).toBeNull()
    })
  })

  describe("writeConsent", () => {
    it("guarda en localStorage y dispara evento", () => {
      const handler = vi.fn()
      window.addEventListener("dozelix:consent", handler as EventListener)
      const c: Consent = { necessary: true, analytics: false, decided: true }

      writeConsent(c)

      expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(c)
      expect(handler).toHaveBeenCalledOnce()
      expect((handler.mock.calls[0]![0] as CustomEvent).detail).toEqual(c)
      window.removeEventListener("dozelix:consent", handler as EventListener)
    })

    it("sobrescribe consent previo", () => {
      writeConsent({ necessary: true, analytics: true, decided: true })
      writeConsent({ necessary: true, analytics: false, decided: true })
      expect(readConsent()!.analytics).toBe(false)
    })
  })
})
