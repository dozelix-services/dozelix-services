import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { ProjectCard } from "../ProjectCard"
import type { Proyecto } from "@/types/portfolio"

const base: Proyecto = {
  title: "Proyecto Demo",
  slug: "proyecto-demo",
  status: "ACTIVE",
  category: "web",
  description: "Una descripción suficientemente larga del proyecto.",
  problem: "El problema que resuelve el proyecto.",
  context: "El contexto en que nació el proyecto.",
  stack: ["Next.js", "TypeScript"],
  role: "Desarrollador full-stack",
  result: "El resultado medible del proyecto.",
  githubUrl: "https://github.com/dozelix/proyecto-demo",
  featured: true,
  order: 1,
}

describe("ProjectCard", () => {
  it("renderiza título, categoría y estado legible", () => {
    render(<ProjectCard proyecto={base} />)

    expect(screen.getByRole("heading", { level: 3, name: /proyecto demo/i })).toBeInTheDocument()
    expect(screen.getByText("Web")).toBeInTheDocument()
    expect(screen.getByText("Activo")).toBeInTheDocument()
  })

  it("muestra problema, resultado, contexto y rol", () => {
    render(<ProjectCard proyecto={base} />)

    expect(screen.getByText("El problema que resuelve el proyecto.")).toBeInTheDocument()
    expect(screen.getByText("El resultado medible del proyecto.")).toBeInTheDocument()
    expect(screen.getByText("El contexto en que nació el proyecto.")).toBeInTheDocument()
    expect(screen.getByText(/desarrollador full-stack/i)).toBeInTheDocument()
  })

  it("lista el stack y enlaza el repositorio", () => {
    render(<ProjectCard proyecto={base} />)

    expect(screen.getByText("Next.js")).toBeInTheDocument()
    expect(screen.getByText("TypeScript")).toBeInTheDocument()

    const repo = screen.getByRole("link", { name: /repositorio/i })
    expect(repo).toHaveAttribute("href", base.githubUrl)
    expect(repo).toHaveAttribute("target", "_blank")
  })

  it("no enlaza repositorio cuando no hay githubUrl público", () => {
    render(<ProjectCard proyecto={{ ...base, githubUrl: undefined }} />)
    expect(screen.queryByRole("link", { name: /repositorio/i })).not.toBeInTheDocument()
  })

  it("enlaza la demo solo cuando existe", () => {
    const { rerender } = render(<ProjectCard proyecto={base} />)
    expect(screen.queryByRole("link", { name: /demo/i })).not.toBeInTheDocument()

    rerender(<ProjectCard proyecto={{ ...base, demoUrl: "https://demo.dozelix.cl" }} />)
    expect(screen.getByRole("link", { name: /demo/i })).toHaveAttribute(
      "href",
      "https://demo.dozelix.cl"
    )
  })

  it("marca los proyectos destacados", () => {
    render(<ProjectCard proyecto={base} />)
    expect(screen.getByText("Destacado")).toBeInTheDocument()
  })

  it("no marca como destacado un proyecto no featured", () => {
    render(<ProjectCard proyecto={{ ...base, featured: false }} />)
    expect(screen.queryByText("Destacado")).not.toBeInTheDocument()
  })
})
