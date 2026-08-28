import { describe, it, expect } from "vitest"
import { middleware, config } from "@/middleware"
import { NextRequest } from "next/server"

function makeReq(url = "https://www.dozelix.cl/") {
  return new NextRequest(new URL(url))
}

describe("middleware", () => {
  it("añade headers de seguridad", () => {
    const req = makeReq()
    const res = middleware(req)
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff")
    expect(res.headers.get("X-Frame-Options")).toBe("DENY")
    expect(res.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin")
    expect(res.headers.get("Permissions-Policy")).toMatch(/camera/)
    expect(res.headers.get("Strict-Transport-Security")).toMatch(/max-age/)
    expect(res.headers.get("Content-Security-Policy")).toMatch(/default-src 'self'/)
    expect(res.headers.get("Content-Security-Policy")).toMatch(/https:\/\/app\.cal\.com/)
  })

  it("mantiene next() sin redirect", () => {
    const req = makeReq("https://www.dozelix.cl/servicios")
    const res = middleware(req)
    // NextResponse.next() → status 200 implícito
    expect(res.status).toBe(200)
  })

  it("config.matcher excluye _next y api", () => {
    expect(config.matcher[0]).toMatch(/_next\/static/)
    expect(config.matcher[0]).toMatch(/api/)
  })
})
