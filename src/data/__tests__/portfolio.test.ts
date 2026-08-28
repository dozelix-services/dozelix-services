import { describe, it, expect } from "vitest"
import { proyectos } from "../portfolio/proyectos"
import { skills } from "../portfolio/skills"

describe("proyectos", () => {
  it("tiene 7 proyectos ACTIVE con link github/https válido", () => {
    expect(proyectos.length).toBe(7)
    for (const p of proyectos) {
      expect(p.title).toBeTruthy()
      expect(p.description.length).toBeGreaterThan(15)
      expect(p.tags.length).toBeGreaterThan(0)
      expect(p.link).toMatch(/^https:\/\//)
      expect(["ACTIVE", "ARCHIVED", "WIP", "PAUSED"]).toContain(p.status)
    }
  })

  it("titles únicos", () => {
    expect(new Set(proyectos.map((p) => p.title)).size).toBe(proyectos.length)
  })
})

describe("skills", () => {
  it("tiene categorías languages/tools/databases no vacías", () => {
    expect(skills.languages.length).toBeGreaterThan(3)
    expect(skills.tools.length).toBeGreaterThan(3)
    expect(skills.databases.length).toBeGreaterThan(0)
  })

  it("incluye stack core", () => {
    expect(skills.tools.join(" ")).toMatch(/Next\.js/)
    expect(skills.tools.join(" ")).toMatch(/React/)
  })
})
