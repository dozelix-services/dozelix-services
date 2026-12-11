import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, act } from "@testing-library/react"
import { TypeWriter } from "../TypeWriter"

describe("TypeWriter", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("respeta prefers-reduced-motion: muestra texto completo inmediato", async () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q: string) =>
        ({
          matches: q === "(prefers-reduced-motion: reduce)",
          media: q,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
          onchange: null,
        }) as unknown as MediaQueryList
    )
    const onDone = vi.fn()
    render(<TypeWriter text="Hola mundo" onDone={onDone} />)

    expect(screen.getByText("Hola mundo")).toBeInTheDocument()
    expect(onDone).toHaveBeenCalledOnce()
    // no cursor cuando done
    expect(document.querySelector(".animate-blink")).toBeNull()
  })

  it("anima 2 chars por tick y llama onDone al final", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: false,
      media: "",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)

    const onDone = vi.fn()
    const text = "ABCDE" // 5 chars → ceil(5/2)=3 ticks
    render(<TypeWriter text={text} speed={40} onDone={onDone} />)

    // tick 1 → "AB"
    await act(async () => {
      vi.advanceTimersByTime(40)
    })
    expect(screen.getByText("AB")).toBeInTheDocument()
    // durante la animación: AT lee el texto completo una sola vez (sr-only)
    // y la capa visible va aria-hidden, sin aria-live por tick
    expect(document.querySelector(".sr-only")?.textContent).toBe(text)
    // el fantasma invisible reserva la altura final desde el primer frame (sin CLS)
    expect(document.querySelector(".invisible")?.textContent).toBe(text)
    expect(screen.getByText("AB").closest("[aria-hidden='true']")).not.toBeNull()

    // tick 2 → "ABCD"
    await act(async () => {
      vi.advanceTimersByTime(40)
    })
    expect(screen.getByText("ABCD")).toBeInTheDocument()

    // tick 3 → completo + done
    await act(async () => {
      vi.advanceTimersByTime(40)
    })
    expect(screen.getByText("ABCDE")).toBeInTheDocument()
    expect(onDone).toHaveBeenCalledOnce()
  })

  it("muestra cursor mientras no done y lo oculta al terminar", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: false,
      media: "",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)

    render(<TypeWriter text="Hi" speed={40} />)
    // antes de terminar hay cursor
    expect(document.querySelector(".animate-blink")).not.toBeNull()

    await act(async () => {
      vi.advanceTimersByTime(200)
    })
    expect(document.querySelector(".animate-blink")).toBeNull()
  })

  it("limpia interval al desmontar", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: false,
      media: "",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList)
    const clearSpy = vi.spyOn(global, "clearInterval")
    const { unmount } = render(<TypeWriter text="1234567890" speed={40} />)
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })
})
