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
    // El CTA se mueve junto a la nav durante el resize transitorio (0005)
    expect(screen.getByRole("region", { name: /llamada a la acción/i }).className).toMatch(
      /stable-bottom-correction/,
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

