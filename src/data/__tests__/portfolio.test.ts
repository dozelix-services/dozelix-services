import { describe, it, expect } from "vitest"
import { proyectos } from "../portfolio/proyectos"
import { skills } from "../portfolio/skills"

describe("proyectos", () => {
  it("son exactamente los 3 destacados definidos, en orden", () => {
    expect(proyectos).toHaveLength(3)
    expect(proyectos.map((p) => p.slug)).toEqual(["huachi-sport", "flotador", "dozelix-services"])
    expect(proyectos.map((p) => p.order)).toEqual([1, 2, 3])
    expect(proyectos.every((p) => p.featured)).toBe(true)
    expect(proyectos.map((p) => p.slug)).not.toContain("easml-framework")
  })

  it("tiene proyectos ACTIVE; githubUrl https válido solo si es público", () => {
    expect(proyectos.length).toBeGreaterThan(0)
    for (const p of proyectos) {
      expect(p.title).toBeTruthy()
      expect(p.description.length).toBeGreaterThan(15)
      expect(p.stack.length).toBeGreaterThan(0)
      // Repos privados no se enlazan: darían 404 a las visitas.
      if (p.githubUrl) expect(p.githubUrl).toMatch(/^https:\/\//)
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
    const categorias = ["web", "iot", "cli", "infra", "servicios"]
    expect(new Set(proyectos.map((p) => p.order)).size).toBe(proyectos.length)
    for (const p of proyectos) {
      expect(categorias).toContain(p.category)
      expect(p.role).toBeTruthy()
      expect(p.context).toBeTruthy()
    }
  })
})

describe("skills", () => {
  it("tiene categorías frameworks/tools/databases no vacías, sin Lenguajes", () => {
    expect(skills.frameworks.length).toBeGreaterThan(3)
    expect(skills.tools.length).toBeGreaterThan(0)
    expect(skills.databases.length).toBeGreaterThan(0)
    expect(skills).not.toHaveProperty("languages")
  })

  it("separa frameworks de herramientas/plataformas", () => {
    const frameworkNames = skills.frameworks.map((f) => f.name)
    const toolNames = skills.tools.map((t) => t.name)
    expect(frameworkNames).toContain("Next.js")
    expect(frameworkNames).toContain("React")
    expect(frameworkNames).not.toContain("GitHub")
    expect(toolNames).toContain("GitHub")
    expect(toolNames).toContain("GitLab")
    expect(toolNames).not.toContain("React")
  })

  it("incluye las bases de datos del catálogo", () => {
    const dbNames = skills.databases.map((d) => d.name)
    expect(dbNames).toContain("MySQL/Maria DB")
    expect(dbNames).toContain("Oracle")
    expect(dbNames).toContain("SQL Server")
  })

  it("skills tienen nombre y nivel", () => {
    for (const skill of skills.frameworks) {
      expect(skill.name).toBeTruthy()
      expect(["avanzado", "intermedio", "basico"]).toContain(skill.level)
    }
  })

  it("incluye stack core en frameworks", () => {
    const frameworkNames = skills.frameworks.map((f) => f.name)
    expect(frameworkNames).toContain("Next.js")
    expect(frameworkNames).toContain("React")
    expect(frameworkNames).toContain("Vite")
    expect(frameworkNames).toContain("NestJS")
    expect(frameworkNames).toContain("Django")
    expect(frameworkNames).toContain("Prisma")
  })
})
