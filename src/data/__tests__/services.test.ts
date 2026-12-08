import { describe, it, expect } from "vite-plus/test"
import { services } from "../services"

describe("services", () => {
  it("es array de 6 servicios", () => {
    expect(services).toHaveLength(6)
  })

  it("cada servicio tiene title, description, example no vacíos", () => {
    for (const s of services) {
      expect(s.title.length).toBeGreaterThan(5)
      expect(s.description.length).toBeGreaterThan(20)
      expect(s.example.length).toBeGreaterThan(10)
    }
  })

  it("titles son únicos", () => {
    const titles = services.map((s) => s.title)
    expect(new Set(titles).size).toBe(titles.length)
  })
})
