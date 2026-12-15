import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { track } from "../analytics"

describe("track()", () => {
  let infoSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    vi.stubGlobal("plausible", undefined)
    // @ts-expect-error reset
    window.gtag = undefined
    // @ts-expect-error reset
    window.dataLayer = undefined
    vi.stubEnv("NODE_ENV", "production")
    infoSpy = vi.spyOn(console, "info").mockImplementation(() => {})
  })
  afterEach(() => {
    infoSpy.mockRestore()
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it("usa plausible si está disponible", () => {
    const plausible = vi.fn()
    vi.stubGlobal("plausible", plausible)
    // track lee window pl. stubGlobal lo pone en globalThis, hay que poner también en window
    ;(window as unknown as Record<string, unknown>).plausible = plausible

    track("cta_cal_click")

    expect(plausible).toHaveBeenCalledWith("cta_cal_click", undefined)
  })

  it("pasa props a plausible", () => {
    const plausible = vi.fn()
    ;(window as unknown as Record<string, unknown>).plausible = plausible

    track("nav_click", { path: "/servicios" })

    expect(plausible).toHaveBeenCalledWith("nav_click", { props: { path: "/servicios" } })
  })

  it("usa gtag como fallback si no hay plausible", () => {
    const gtag = vi.fn()
    ;(window as unknown as Record<string, unknown>).gtag = gtag

    track("cta_agendar_asesoria", { source: "hero" })

    expect(gtag).toHaveBeenCalledWith("event", "cta_agendar_asesoria", { source: "hero" })
  })

  it("logea en dev si no hay plausible ni gtag", () => {
    vi.stubEnv("NODE_ENV", "development")
    // asegurar que no hay globales
    delete (window as unknown as Record<string, unknown>).plausible
    delete (window as unknown as Record<string, unknown>).gtag

    track("cookie_accept")

    expect(infoSpy).toHaveBeenCalledWith("[analytics]", "cookie_accept", undefined)
  })

  it("no logea en production sin providers", () => {
    delete (window as unknown as Record<string, unknown>).plausible
    delete (window as unknown as Record<string, unknown>).gtag

    track("cookie_reject")

    expect(infoSpy).not.toHaveBeenCalled()
  })

  it("no lanza si plausible throw", () => {
    const plausible = vi.fn(() => {
      throw new Error("boom")
    })
    ;(window as unknown as Record<string, unknown>).plausible = plausible

    expect(() => track("cta_cal_click")).not.toThrow()
  })

  it("hace fan-out a plausible y gtag cuando ambos están cargados", () => {
    const plausible = vi.fn()
    const gtag = vi.fn()
    ;(window as unknown as Record<string, unknown>).plausible = plausible
    ;(window as unknown as Record<string, unknown>).gtag = gtag

    track("cta_cal_click", { source: "hero" })

    expect(plausible).toHaveBeenCalledWith("cta_cal_click", { props: { source: "hero" } })
    expect(gtag).toHaveBeenCalledWith("event", "cta_cal_click", { source: "hero" })
  })

  it("dispara Lead en Meta Pixel solo ante lead_submit", () => {
    const fbq = vi.fn()
    ;(window as unknown as Record<string, unknown>).fbq = fbq

    track("cta_cal_click")
    expect(fbq).not.toHaveBeenCalled()

    track("lead_submit", { tipo: "pagina-web" })
    expect(fbq).toHaveBeenCalledWith("track", "Lead")
  })

  it("no lanza si fbq throw", () => {
    const fbq = vi.fn(() => {
      throw new Error("boom")
    })
    ;(window as unknown as Record<string, unknown>).fbq = fbq

    expect(() => track("lead_submit")).not.toThrow()
  })
})
