import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { ContactoClient } from "../contacto/ContactoClient"
import { siteConfig } from "@/data/site"

describe("ContactoClient", () => {
  it("renderiza título, canales y botón Cal", () => {
    render(<ContactoClient />)
    expect(screen.getByRole("heading", { level: 1, name: /próximo proyecto/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar reunión/i })).toBeInTheDocument()
    expect(screen.getByText(/canales oficiales/i)).toBeInTheDocument()
  })

  it("tiene 3 contactItems: mail, ubicación, github con links correctos", () => {
    render(<ContactoClient />)
    expect(screen.getByText("Correo Electrónico")).toBeInTheDocument()
    expect(screen.getByText(siteConfig.location)).toBeInTheDocument()
    const mail = screen.getByRole("link", { name: /correo electrónico/i })
    expect(mail.getAttribute("href")).toBe(`mailto:${siteConfig.contactEmail}`)
    const gh = screen.getByRole("link", { name: /github/i })
    expect(gh.getAttribute("href")).toBe(`https://github.com/${siteConfig.socials.github}`)
    expect(gh).toHaveAttribute("target", "_blank")
  })

  it("icons con alt y lazy loading", () => {
    render(<ContactoClient />)
    const imgs = screen.getAllByRole("img")
    expect(imgs.length).toBe(3)
    for (const img of imgs) {
      expect(img).toHaveAttribute("loading", "lazy")
      expect(img.getAttribute("alt")).toBeTruthy()
    }
  })
})
