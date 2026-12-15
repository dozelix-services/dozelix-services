import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { StickyMobileCTA } from "../StickyMobileCTA"
import * as analytics from "@/lib/analytics"

describe("StickyMobileCTA", () => {
  it("renderiza CTA principal con botón Cal", () => {
    render(<StickyMobileCTA />)
    expect(screen.getByRole("region", { name: /llamada a la acción/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /agendar asesoría gratis/i })).toBeInTheDocument()
    expect(screen.getByText(/sin compromiso/i)).toBeInTheDocument()
    // El CTA se mueve junto a la nav durante el resize transitorio (0005).
    // Debe ser resta: la corrección es un translateY y vía `bottom` el signo
    // en pantalla se invierte (sumar separaba CTA y nav en vez de juntarlos).
    expect(screen.getByRole("region", { name: /llamada a la acción/i }).className).toMatch(
      /calc\(var\(--sticky-cta-bottom,64px\)_-_var\(--stable-bottom-correction,0px\)\)/,
    )
  })

  it("track se dispara al click", () => {
    const trackSpy = vi.spyOn(analytics, "track")
    render(<StickyMobileCTA />)
    const btn = screen.getAllByRole("button", { name: /agendar asesoría/i })[0]!
    fireEvent.click(btn)
    expect(trackSpy).toHaveBeenCalledWith("cta_cal_click")
    trackSpy.mockRestore()
  })
})

