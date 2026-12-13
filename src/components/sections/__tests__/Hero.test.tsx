import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Hero } from "../Hero"

describe("Hero", () => {
  it("dice qué hace la web en el H1, con el subtítulo completo visible sin animación", () => {
    render(<Hero />)
    expect(screen.getByText(/desarrollo web & sistemas/i)).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/páginas web y tiendas online/i)
    // Regla de 3 segundos: el texto que explica el servicio está completo
    // en el primer render (SSR), no tipeado carácter a carácter.
    expect(screen.getByText(/Creamos tu web, tienda online o sistema a medida/i)).toBeInTheDocument()
    // Sin duplicar el CTA fijo de Cal.com: el hero ya no trae «Agendar»
    expect(screen.queryByRole("link", { name: /agendar asesoría/i })).toBeNull()
    expect(screen.getByRole("link", { name: /explorar servicios/i })).toHaveAttribute("href", "/servicios")
    expect(screen.getByText(/respuesta en <24h/i)).toBeInTheDocument()
  })
})
