import { describe, it, expect } from "vite-plus/test"
import { cn } from "../utils"

describe("cn()", () => {
  it("une clases simples", () => {
    expect(cn("p-4", "text-sm")).toBe("p-4 text-sm")
  })

  it("resuelve conflictos tailwind via tailwind-merge: p-4 p-2 → p-2", () => {
    expect(cn("p-4", "p-2")).toBe("p-2")
  })

  it("ignora valores falsy (clsx)", () => {
    expect(cn("a", false, null, undefined, 0, "b")).toBe("a b")
  })

  it("maneja objetos condicionales", () => {
    expect(cn({ "bg-red-500": true, "text-white": false })).toBe("bg-red-500")
  })

  it("maneja arrays anidados", () => {
    expect(cn(["p-4", ["m-2"]])).toBe("p-4 m-2")
  })

  it("mergea variantes opuestas tailwind (bg)", () => {
    expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500")
  })

  it("retorna string vacío sin args", () => {
    expect(cn()).toBe("")
  })

  it("mantiene clases no tailwind", () => {
    expect(cn("glass", "glass-strong")).toBe("glass glass-strong")
  })
})
