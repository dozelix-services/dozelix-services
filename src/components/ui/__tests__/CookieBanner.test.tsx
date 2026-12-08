import { describe, it, expect, vi, beforeEach, afterEach } from "vite-plus/test"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { CookieBanner } from "../CookieBanner"
import { STORAGE_KEY } from "@/lib/consent"

describe("CookieBanner", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    localStorage.clear()
  })

  it("no muestra si ya hay consent decidido", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: true, decided: true }))
    render(<CookieBanner />)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("muestra tras 800ms si no hay consent", async () => {
    render(<CookieBanner />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(800)
    })
    expect(screen.getByRole("dialog", { name: /cookies/i })).toBeInTheDocument()
  })

  it("aceptar todo guarda analytics:true y oculta", async () => {
    render(<CookieBanner />)
    act(() => vi.advanceTimersByTime(800))
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /aceptar todo/i }))
    })
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({
      necessary: true,
      analytics: true,
      decided: true,
    })
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("rechazar guarda analytics:false y oculta", async () => {
    render(<CookieBanner />)
    act(() => vi.advanceTimersByTime(800))
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /rechazar/i }))
    })
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).analytics).toBe(false)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("personalizar permite guardar analytics true/false", async () => {
    render(<CookieBanner />)
    act(() => vi.advanceTimersByTime(800))
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /personalizar/i }))
    })
    const cb = screen.getByLabelText(/activar cookies anal/i) as HTMLInputElement
    expect(cb.checked).toBe(false)
    await act(async () => {
      fireEvent.click(cb)
    })
    expect(cb.checked).toBe(true)
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /guardar preferencias/i }))
    })
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).analytics).toBe(true)
  })

  it("botón cerrar equivale a rechazar", async () => {
    render(<CookieBanner />)
    act(() => vi.advanceTimersByTime(800))
    await act(async () => {
      fireEvent.click(screen.getByLabelText(/cerrar aviso/i))
    })
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).analytics).toBe(false)
  })

  it("dispara evento dozelix:consent al aceptar", async () => {
    const handler = vi.fn()
    window.addEventListener("dozelix:consent", handler as EventListener)
    render(<CookieBanner />)
    act(() => vi.advanceTimersByTime(800))
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /aceptar todo/i }))
    })
    expect(handler).toHaveBeenCalledOnce()
    window.removeEventListener("dozelix:consent", handler as EventListener)
  })
})
