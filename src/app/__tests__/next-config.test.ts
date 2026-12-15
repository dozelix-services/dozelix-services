import { describe, it, expect } from "vitest"
import nextConfig from "../../../next.config"

describe("next.config — headers de seguridad y redirect", () => {
  it("aplica los 6 headers de seguridad exactos a /:path*", async () => {
    const rules = await nextConfig.headers!()
    expect(rules).toHaveLength(1)
    expect(rules[0].source).toBe("/:path*")

    const headers = Object.fromEntries(rules[0].headers.map((h) => [h.key, h.value]))
    expect(headers["X-Content-Type-Options"]).toBe("nosniff")
    expect(headers["X-Frame-Options"]).toBe("DENY")
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin")
    expect(headers["Permissions-Policy"]).toBe("camera=(), microphone=(), geolocation=()")
    expect(headers["Strict-Transport-Security"]).toBe("max-age=63072000; includeSubDomains; preload")
    expect(headers["Content-Security-Policy"]).toMatch(/default-src 'self'/)
    expect(headers["Content-Security-Policy"]).toMatch(/https:\/\/app\.cal\.com/)
    expect(headers["Content-Security-Policy"]).toMatch(/form-action 'none'/)
  })

  it("CSP abre solo los orígenes de los loaders opt-in GA4/Clarity/Meta", async () => {
    const rules = await nextConfig.headers!()
    const csp = Object.fromEntries(rules[0].headers.map((h) => [h.key, h.value]))[
      "Content-Security-Policy"
    ]
    // GA4
    expect(csp).toMatch(/https:\/\/www\.googletagmanager\.com/)
    expect(csp).toMatch(/https:\/\/www\.google-analytics\.com/)
    // Microsoft Clarity
    expect(csp).toMatch(/https:\/\/www\.clarity\.ms/)
    expect(csp).toMatch(/https:\/\/\*\.clarity\.ms/)
    // Meta Pixel
    expect(csp).toMatch(/https:\/\/connect\.facebook\.net/)
    expect(csp).toMatch(/https:\/\/www\.facebook\.com/)
  })

  it("redirects: /sobre-mi → /empresa y dozelix.cl → www, permanentes", async () => {
    const rules = await nextConfig.redirects!()
    expect(rules).toHaveLength(2)
    expect(rules[0]).toMatchObject({
      source: "/sobre-mi",
      destination: "/empresa",
      permanent: true,
    })
    expect(rules[1]).toMatchObject({
      source: "/:path*",
      destination: "https://www.dozelix.cl/:path*",
      permanent: true,
    })
    const serialized = JSON.stringify(rules[1])
    expect(serialized).toContain("dozelix.cl")
  })

  it("no ignora errores de TypeScript en build", () => {
    expect(nextConfig.typescript?.ignoreBuildErrors).toBeFalsy()
  })

})
