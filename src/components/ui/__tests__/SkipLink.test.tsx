import { describe, it, expect } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { SkipLink } from "../SkipLink"

describe("SkipLink", () => {
  it("renderiza enlace accesible a main-content", () => {
    render(<SkipLink />)
    const link = screen.getByRole("link", { name: /saltar al contenido/i })
    expect(link).toHaveAttribute("href", "#main-content")
    expect(link).toHaveClass("fixed")
  })
})
