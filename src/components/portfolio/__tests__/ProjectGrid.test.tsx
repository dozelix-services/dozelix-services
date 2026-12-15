import { describe, it, expect } from "vitest"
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
    expect(within(filtros).getByRole("button", { name: /iot/i })).toBeInTheDocument()
    expect(within(filtros).queryByRole("button", { name: /cli/i })).not.toBeInTheDocument()
    expect(within(filtros).queryByRole("button", { name: /infra/i })).not.toBeInTheDocument()
    expect(within(filtros).queryByRole("button", { name: /servicios/i })).not.toBeInTheDocument()
  })

  it("filtra por categoría y vuelve a todos", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    fireEvent.click(screen.getByRole("button", { name: /iot/i }))

    expect(screen.getByRole("heading", { level: 3, name: "Flotador" })).toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { level: 3, name: "Huachi Sport" })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { level: 3, name: "Dozelix services" })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { level: 3, name: "EASML Framework" })
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: /todos/i }))
    expect(
      screen.getByRole("heading", { level: 3, name: "Huachi Sport" })
    ).toBeInTheDocument()
  })

  it("marca el filtro activo con aria-pressed", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    const todos = screen.getByRole("button", { name: /todos/i })
    const iot = screen.getByRole("button", { name: /iot/i })

    expect(todos).toHaveAttribute("aria-pressed", "true")
    expect(iot).toHaveAttribute("aria-pressed", "false")

    fireEvent.click(iot)
    expect(todos).toHaveAttribute("aria-pressed", "false")
    expect(iot).toHaveAttribute("aria-pressed", "true")
  })

  it("anuncia la cantidad de resultados visibles", () => {
    render(<ProjectGrid proyectos={proyectos} />)

    expect(screen.getByRole("status")).toHaveTextContent(`${proyectos.length} proyectos`)
  })
})
