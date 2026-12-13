import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Home from "../page"
import Servicios from "../servicios/page"
import Portafolio from "../portafolio/page"
import { metadata as homeMeta } from "../page"
import { metadata as serviciosMeta } from "../servicios/page"
import { metadata as portafolioMeta } from "../portafolio/page"

describe("Home page", () => {
  it("renderiza sin throw y contiene secciones clave", () => {
    render(<Home />)
    // Hero H1
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument()
    // Servicios
    expect(screen.getByText("Servicios Principales")).toBeInTheDocument()
    // CTA y FAQ existen (por texto)
    expect(screen.getByText(/preguntas frecuentes/i)).toBeInTheDocument()
    expect(screen.getByText(/elige un servicio/i)).toBeInTheDocument()
  })

  it("metadata tiene canonical y openGraph", () => {
    // @ts-expect-error metadata type narrowing
    expect(homeMeta.alternates.canonical).toBeTruthy()
    // @ts-expect-error openGraph runtime check
    expect(homeMeta.openGraph.images[0].width).toBe(1200)
  })
})

describe("Servicios page", () => {
  it("renderiza H1 y 6 ServiceCard", () => {
    render(<Servicios />)
    expect(screen.getByRole("heading", { level: 1, name: /servicios web listos para cotizar/i })).toBeInTheDocument()
    // Catálogo: 6 fichas con SKU SERV-01..06 (anti-SLOP: sin badge repetido)
    expect(screen.getAllByText(/SERV-0\d/).length).toBe(6)
    expect(screen.getByText(/pentesting/i)).toBeInTheDocument()
  })

  it("metadata canonical /servicios", () => {
    // @ts-expect-error
    expect(serviciosMeta.alternates.canonical).toMatch(/\/servicios/)
  })
})

describe("Portafolio page", () => {
  it("renderiza portafolio H1 y proyectos", () => {
    render(<Portafolio />)
    expect(screen.getByRole("heading", { level: 1, name: /proyectos/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 2, name: "Proyectos" })).toBeInTheDocument()
    expect(screen.getByRole("group", { name: /filtrar proyectos/i })).toBeInTheDocument()
    // exactamente los 3 proyectos destacados definidos por el negocio
    expect(screen.getByRole("heading", { level: 3, name: "Huachi Sport" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 3, name: "Flotador" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 3, name: "dozelix Services" })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { level: 3, name: "EASML Framework" })).not.toBeInTheDocument()
    expect(screen.getByRole("status")).toHaveTextContent("3 proyectos")
  })

  it("metadata canonical /portafolio", () => {
    // @ts-expect-error
    expect(portafolioMeta.alternates.canonical).toMatch(/\/portafolio/)
  })
})
