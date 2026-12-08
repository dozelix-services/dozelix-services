import { describe, it, expect } from "vite-plus/test"
import { siteConfig } from "../site"

describe("siteConfig", () => {
  it("tiene campos obligatorios no vacíos", () => {
    expect(siteConfig.name).toBeTruthy()
    expect(siteConfig.title).toBeTruthy()
    expect(siteConfig.description.length).toBeGreaterThan(20)
    expect(siteConfig.url).toMatch(/^https:\/\//)
    expect(siteConfig.contactEmail).toMatch(/@/)
    expect(siteConfig.location).toBeTruthy()
  })

  it("url es parseable y ogImage coincide", () => {
    const u = new URL(siteConfig.url)
    expect(u.hostname).toContain("dozelix")
    expect(siteConfig.ogImage).toBe(`${siteConfig.url}/opengraph-image`)
  })

  it("keywords son array no vacío con términos clave", () => {
    expect(siteConfig.keywords.length).toBeGreaterThan(3)
    expect(siteConfig.keywords.join(" ")).toMatch(/desarrollo web/i)
  })

  it("socials.github es handle válido", () => {
    expect(siteConfig.socials.github).toMatch(/^[a-z0-9-]+$/)
  })
})
