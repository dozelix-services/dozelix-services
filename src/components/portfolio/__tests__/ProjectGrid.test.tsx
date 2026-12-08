import { describe, it, expect } from "vite-plus/test"
import { render, screen, fireEvent, within } from "@testing-library/react"
import { ProjectGrid } from "../ProjectGrid"
import { proyectos } from "@/data/portfolio/proyectos"

describe("ProjectGrid", () => {
  it("renderiza todos los proyectos ordenados", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    for (const proyecto of proyectos) {
      expect(
        screen.getByRole("heading", { level: 3, name: proyecto.title })
      ).toBeInTheDocument()
    }
  })

  it("ofrece filtros solo para categorías con proyectos", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    const filtros = screen.getByRole("group", { name: /filtrar proyectos/i })
    expect(within(filtros).getByRole("button", { name: /todos/i })).toBeInTheDocument()
    expect(within(filtros).getByRole("button", { name: /web/i })).toBeInTheDocument()
    expect(within(filtros).getByRole("button", { name: /cli/i })).toBeInTheDocument()
    expect(within(filtros).getByRole("button", { name: /infra/i })).toBeInTheDocument()
    expect(within(filtros).queryByRole("button", { name: /servicios/i })).not.toBeInTheDocument()
  })

  it("filtra por categoría y vuelve a todos", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    fireEvent.click(screen.getByRole("button", { name: /cli/i }))

    expect(screen.getByRole("heading", { level: 3, name: "EASML Framework" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 3, name: "MailCLI" })).toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { level: 3, name: "dozelix Services" })
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: /todos/i }))
    expect(
      screen.getByRole("heading", { level: 3, name: "dozelix Services" })
    ).toBeInTheDocument()
  })

  it("marca el filtro activo con aria-pressed", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    const todos = screen.getByRole("button", { name: /todos/i })
    const cli = screen.getByRole("button", { name: /cli/i })

    expect(todos).toHaveAttribute("aria-pressed", "true")
    expect(cli).toHaveAttribute("aria-pressed", "false")

    fireEvent.click(cli)
    expect(todos).toHaveAttribute("aria-pressed", "false")
    expect(cli).toHaveAttribute("aria-pressed", "true")
  })

  it("anuncia la cantidad de resultados visibles", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    expect(screen.getByRole("status")).toHaveTextContent(`${proyectos.length} proyectos`)
  })
})
