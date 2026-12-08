import { describe, it, expect } from "vite-plus/test"
import { proyectos } from "../portfolio/proyectos"
import { skills } from "../portfolio/skills"

describe("proyectos", () => {
  it("tiene proyectos ACTIVE con githubUrl https válido", () => {
    expect(proyectos.length).toBeGreaterThan(0)
    for (const p of proyectos) {
      expect(p.title).toBeTruthy()
      expect(p.description.length).toBeGreaterThan(15)
      expect(p.stack.length).toBeGreaterThan(0)
      expect(p.githubUrl).toMatch(/^https:\/\//)
      expect(["ACTIVE", "ARCHIVED", "WIP", "PAUSED"]).toContain(p.status)
    }
  })

  it("titles únicos", () => {
    expect(new Set(proyectos.map((p) => p.title)).size).toBe(proyectos.length)
  })

  it("slugs únicos", () => {
    expect(new Set(proyectos.map((p) => p.slug)).size).toBe(proyectos.length)
  })

  it("proyectos destacados tienen resultado y problema", () => {
    const destacados = proyectos.filter((p) => p.featured)
    for (const p of destacados) {
      expect(p.problem.length).toBeGreaterThan(10)
      expect(p.result.length).toBeGreaterThan(10)
    }
  })

  it("tiene orden único y categoría válida", () => {
    const categorias = ["web", "cli", "infra", "servicios"]
    expect(new Set(proyectos.map((p) => p.order)).size).toBe(proyectos.length)
    for (const p of proyectos) {
      expect(categorias).toContain(p.category)
      expect(p.role).toBeTruthy()
      expect(p.context).toBeTruthy()
    }
  })
})

describe("skills", () => {
  it("tiene categorías languages/tools/databases no vacías", () => {
    expect(skills.languages.length).toBeGreaterThan(3)
    expect(skills.tools.length).toBeGreaterThan(3)
    expect(skills.databases.length).toBeGreaterThan(0)
  })

  it("skills tienen nombre y nivel", () => {
    for (const skill of skills.languages) {
      expect(skill.name).toBeTruthy()
      expect(["avanzado", "intermedio", "basico"]).toContain(skill.level)
    }
  })

  it("incluye stack core", () => {
    const toolNames = skills.tools.map((t) => t.name)
    expect(toolNames).toContain("Next.js")
    expect(toolNames).toContain("React")
  })
})
