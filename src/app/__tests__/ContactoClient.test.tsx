import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { ContactoClient } from "../contacto/ContactoClient"
import { siteConfig } from "@/data/site"

describe("ContactoClient", () => {
  it("renderiza título, canales y botón Cal", () => {
    render(<ContactoClient />)
    expect(screen.getByRole("heading", { level: 1, name: /próximo proyecto/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar llamada/i })).toBeInTheDocument()
  })

  it("sin tarjeta de correo (duplicaba el formulario); ubicación es el mapa y github enlaza al repo", () => {
    render(<ContactoClient />)
    expect(screen.queryByRole("link", { name: /correo electrónico/i })).toBeNull()
    expect(screen.getByText(siteConfig.location)).toBeInTheDocument()
    expect(screen.getByRole("img", { name: /mapa de concepción/i })).toHaveAttribute("src", "/mapa-concepcion.jpg")
    expect(screen.getByRole("link", { name: /abrir mapa/i })).toHaveAttribute(
      "href",
      "https://www.openstreetmap.org/?mlat=-36.8201&mlon=-73.0443#map=13/-36.8201/-73.0443",
    )
    const gh = screen.getByRole("link", { name: /github/i })
    expect(gh.getAttribute("href")).toBe(`https://github.com/${siteConfig.socials.github}`)
    expect(gh).toHaveAttribute("target", "_blank")
  })

  it("íconos decorativos aria-hidden; la única imagen es el mapa", () => {
    const { container } = render(<ContactoClient />)
    expect(screen.queryAllByRole("img")).toHaveLength(1)
    expect(container.querySelectorAll("svg").length).toBeGreaterThanOrEqual(3)
  })
})
