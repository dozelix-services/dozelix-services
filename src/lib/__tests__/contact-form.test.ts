import { describe, it, expect } from "vitest"
import { validateContactLead } from "../contact-form"

const valido = {
  nombre: "  María Pérez  ",
  email: " MARIA@EXAMPLE.CL ",
  whatsapp: "+56 9 1234 5678",
  tipoProyecto: "pagina-web",
  presupuesto: "500k-1m",
  mensaje: "Necesito una página web para mi tienda de barrio en Concepción.",
}

describe("validateContactLead", () => {
  it("acepta un lead válido y normaliza espacios y mayúsculas", () => {
    const result = validateContactLead(valido)
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data.nombre).toBe("María Pérez")
      expect(result.data.email).toBe("maria@example.cl")
      expect(result.data.tipoProyecto).toBe("pagina-web")
    }
  })

  it("rechaza nombre corto, correo inválido y mensaje corto con errores por campo", () => {
    const result = validateContactLead({ ...valido, nombre: "A", email: "no-es-correo", mensaje: "hola" })
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.nombre).toBeTruthy()
      expect(result.errors.email).toBeTruthy()
      expect(result.errors.mensaje).toBeTruthy()
      expect(result.errors.whatsapp).toBeUndefined()
    }
  })

  it("rechaza tipo de proyecto y presupuesto fuera de catálogo", () => {
    const result = validateContactLead({ ...valido, tipoProyecto: "app-movil", presupuesto: "millones" })
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.tipoProyecto).toBeTruthy()
      expect(result.errors.presupuesto).toBeTruthy()
    }
  })

  it("whatsapp y presupuesto son opcionales", () => {
    const result = validateContactLead({ ...valido, whatsapp: "", presupuesto: "" })
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data.whatsapp).toBe("")
      expect(result.data.presupuesto).toBe("")
    }
  })

  it("rechaza payloads que no son objeto", () => {
    expect(validateContactLead(null).ok).toBe(false)
    expect(validateContactLead("texto").ok).toBe(false)
    expect(validateContactLead(undefined).ok).toBe(false)
  })
})
