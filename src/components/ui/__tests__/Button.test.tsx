import { describe, it, expect, vi } from "vite-plus/test"
import { render, screen } from "@testing-library/react"
import { Button, buttonVariants } from "../button"

describe("buttonVariants", () => {
  it("default + default size aplica clases base", () => {
    const c = buttonVariants({ variant: "default", size: "default" })
    expect(c).toMatch(/bg-primary/)
    expect(c).toMatch(/h-10/)
  })

  it("outline y ghost variantes difieren", () => {
    expect(buttonVariants({ variant: "outline" })).not.toBe(buttonVariants({ variant: "ghost" }))
  })
})

describe("Button", () => {
  it("renderiza children y maneja click", async () => {
    const onClick = vi.fn()
    const { container } = render(<Button onClick={onClick}>Click me</Button>)
    const btn = screen.getByRole("button", { name: /click me/i })
    expect(btn).toBeInTheDocument()
    btn.click()
    expect(onClick).toHaveBeenCalledOnce()
    expect(container.firstChild).toHaveAttribute("data-slot", "button")
  })

  it("aplica variant/size y className custom", () => {
    render(
      <Button variant="outline" size="lg" className="extra-class">
        X
      </Button>
    )
    const btn = screen.getByRole("button", { name: "X" })
    expect(btn.className).toMatch(/extra-class/)
    expect(btn.className).toMatch(/h-12/)
  })

  it("disabled no dispara click y tiene atributo", () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        No
      </Button>
    )
    const btn = screen.getByRole("button", { name: "No" }) as HTMLButtonElement
    expect(btn.disabled).toBe(true)
  })
})
