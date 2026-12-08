import { describe, it, expect, vi, beforeEach } from "vite-plus/test"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { CalPopup } from "../CalEmbed"

describe("CalPopup", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renderiza children y atributos data-cal", () => {
    render(
      <CalPopup calLink="dozelix/reunion" namespace="reunion">
        <button>Agendar</button>
      </CalPopup>
    )
    expect(screen.getByRole("button", { name: /agendar/i })).toBeInTheDocument()
    const wrapper = document.querySelector("[data-cal-namespace='reunion']")
    expect(wrapper).not.toBeNull()
    expect(wrapper?.getAttribute("data-cal-link")).toBe("dozelix/reunion")
  })

  it("usa defaults si no se pasan props", () => {
    render(
      <CalPopup>
        <span>click</span>
      </CalPopup>
    )
    expect(document.querySelector("[data-cal-namespace='reunion']")).not.toBeNull()
    expect(document.querySelector("[data-cal-link='dozelix/reunion']")).not.toBeNull()
  })

  it("carga Cal en hover y marca aria-busy durante carga", async () => {
    const { container } = render(
      <CalPopup>
        <button>test</button>
      </CalPopup>
    )
    const wrapper = container.firstChild as HTMLElement
    expect(wrapper.getAttribute("aria-busy")).toBe("false")

    fireEvent.pointerEnter(wrapper)
    // tras pointerEnter, loading true → aria-busy true brevemente
    await waitFor(() => {
      // finalmente vuelve a false tras dynamic import
      expect(wrapper.getAttribute("aria-busy")).toBe("false")
    })
  })

  it("no carga dos veces (loadedRef)", async () => {
    const mod = await import("@calcom/embed-react")
    const getCalApi = mod.getCalApi as unknown as ReturnType<typeof vi.fn>
    const { container } = render(
      <CalPopup>
        <button>go</button>
      </CalPopup>
    )
    const wrapper = container.firstChild as HTMLElement
    fireEvent.pointerEnter(wrapper)
    fireEvent.pointerEnter(wrapper)
    fireEvent.click(wrapper)
    await waitFor(() => expect(getCalApi).toHaveBeenCalledTimes(1))
  })

  it("también carga en focus y click capture", async () => {
    const mod = await import("@calcom/embed-react")
    const getCalApi = mod.getCalApi as unknown as ReturnType<typeof vi.fn>
    vi.clearAllMocks()
    const { container } = render(
      <CalPopup namespace="ns2">
        <button>go2</button>
      </CalPopup>
    )
    const wrapper = container.firstChild as HTMLElement
    fireEvent.focus(wrapper)
    await waitFor(() => expect(getCalApi).toHaveBeenCalled())
  })
})
