import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"

const { send } = vi.hoisted(() => ({ send: vi.fn() }))

vi.mock("resend", () => ({
  Resend: class {
    emails = { send }
  },
}))

import { POST } from "./route"

const valido = {
  nombre: "María Pérez",
  email: "maria@example.cl",
  whatsapp: "+56 9 1234 5678",
  tipoProyecto: "pagina-web",
  presupuesto: "500k-1m",
  mensaje: "Necesito una página web para mi tienda de barrio en Concepción.",
}

function makeRequest(body: unknown) {
  return new Request("http://localhost/api/contacto", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  })
}

let envOriginal: NodeJS.ProcessEnv

beforeEach(() => {
  envOriginal = { ...process.env }
  delete process.env.RESEND_API_KEY
  delete process.env.RESEND_FROM
  delete process.env.CONTACT_TO
  send.mockReset()
  send.mockResolvedValue({ data: { id: "email_test_123" }, error: null })
})

afterEach(() => {
  process.env = envOriginal
})

describe("POST /api/contacto", () => {
  it("responde 503 si RESEND_API_KEY no está configurada", async () => {
    const res = await POST(makeRequest(valido))
    expect(res.status).toBe(503)
    expect(send).not.toHaveBeenCalled()
  })

  it("responde 400 con errores por campo si el lead es inválido", async () => {
    process.env.RESEND_API_KEY = "re_test_key"
    const res = await POST(makeRequest({ ...valido, email: "no-es-correo", mensaje: "hola" }))
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.ok).toBe(false)
    expect(data.errors.email).toBeTruthy()
    expect(data.errors.mensaje).toBeTruthy()
    expect(send).not.toHaveBeenCalled()
  })

  it("honeypot lleno: finge éxito sin enviar correo", async () => {
    process.env.RESEND_API_KEY = "re_test_key"
    const res = await POST(makeRequest({ ...valido, empresa: "Spam LLC" }))
    expect(res.status).toBe(200)
    expect(send).not.toHaveBeenCalled()
  })

  it("envía vía Resend con reply-to al visitante y responde el id", async () => {
    process.env.RESEND_API_KEY = "re_test_key"
    const res = await POST(makeRequest(valido))
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data).toEqual({ ok: true, id: "email_test_123" })
    expect(send).toHaveBeenCalledTimes(1)
    const args = send.mock.calls[0][0] as Record<string, unknown>
    expect(args.to).toBe("contacto@dozelix.cl")
    expect(args.replyTo).toBe("maria@example.cl")
    expect(String(args.subject)).toContain("Página web")
    expect(String(args.text)).toContain("María Pérez")
    expect(String(args.html)).not.toContain("<script>")
  })

  it("responde 502 genérico si Resend devuelve error", async () => {
    process.env.RESEND_API_KEY = "re_test_key"
    send.mockResolvedValue({ data: null, error: { message: "domain is not verified" } })
    const res = await POST(makeRequest(valido))
    expect(res.status).toBe(502)
    const data = await res.json()
    expect(data.ok).toBe(false)
    expect(data.error).not.toContain("verified")
  })
})
