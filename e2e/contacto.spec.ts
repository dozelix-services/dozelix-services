import { test, expect, type Page } from "@playwright/test"

// E2E del formulario de contacto contra el dev server real.
// La API /api/contacto se intercepta en los casos feliz/503 para no
// enviar correos reales vía Resend; la validación del servidor sí se
// ejerce de verdad (falla antes de llegar a Resend).
//
// El desafío antispam se resuelve leyendo la operación desde el label
// ("¿cuánto es A + B?"): además sincroniza con la hidratación, porque
// los números solo aparecen tras el useEffect del montaje.

const LEAD = {
  nombre: "María Test",
  email: "maria@test.cl",
  whatsapp: "+56 9 1234 5678",
  tipoProyecto: "pagina-web",
  mensaje: "Hola, necesito una página web para mi negocio pronto.",
}

async function irAContacto(page: Page) {
  // Consent ya decidido: sin banner de cookies tapando el formulario.
  await page.addInitScript(() => {
    localStorage.setItem(
      "dozelix:consent",
      JSON.stringify({ necessary: true, analytics: false, decided: true }),
    )
  })
  await page.goto("/contacto")
  await expect(page.locator("#contacto-nombre")).toBeVisible()
}

async function resolverDesafio(page: Page): Promise<number> {
  const label = page.locator('label[for="contacto-verificacion"]')
  await expect(label).toContainText(/\d+\s*\+\s*\d+/)
  const text = (await label.textContent()) ?? ""
  const match = text.match(/(\d+)\s*\+\s*(\d+)/)
  if (!match) throw new Error(`desafío antispam no encontrado en el label: "${text}"`)
  return Number(match[1]) + Number(match[2])
}

async function llenarFormularioValido(page: Page) {
  await page.fill("#contacto-nombre", LEAD.nombre)
  await page.fill("#contacto-email", LEAD.email)
  await page.fill("#contacto-whatsapp", LEAD.whatsapp)
  await page.selectOption("#contacto-tipo", LEAD.tipoProyecto)
  await page.fill("#contacto-mensaje", LEAD.mensaje)
}

async function enviar(page: Page) {
  await page.getByRole("button", { name: /Enviar cotización/ }).click()
}

test.describe("formulario de contacto", () => {
  test("desafío antispam incorrecto: error visible y cero POST a la API", async ({ page }) => {
    let posts = 0
    page.on("request", (req) => {
      if (req.url().includes("/api/contacto") && req.method() === "POST") posts++
    })

    await irAContacto(page)
    await llenarFormularioValido(page)
    const suma = await resolverDesafio(page)
    await page.fill("#contacto-verificacion", String(suma + 1))
    await enviar(page)

    await expect(
      page.getByText("Responde la operación de verificación para enviar."),
    ).toBeVisible()
    expect(posts).toBe(0)
    expect(page.url()).toContain("/contacto")
  })

  test("validación del servidor: muestra los errores por campo (400 real)", async ({ page }) => {
    await irAContacto(page)
    await page.fill("#contacto-nombre", "A")
    await page.fill("#contacto-email", "no-es-correo")
    await page.fill("#contacto-mensaje", "corto")
    // tipoProyecto queda sin selección a propósito
    await page.fill("#contacto-verificacion", String(await resolverDesafio(page)))
    await enviar(page)

    await expect(page.getByText("Cuéntanos tu nombre (mínimo 2 caracteres).")).toBeVisible()
    await expect(page.getByText("Ingresa un correo válido para responderte.")).toBeVisible()
    await expect(page.getByText("Elige el tipo de proyecto que necesitas.")).toBeVisible()
    await expect(page.getByText("Cuéntanos un poco más (mínimo 10 caracteres).")).toBeVisible()
    expect(page.url()).toContain("/contacto")
  })

  test("flujo feliz: POST válido redirige a /gracias con el payload esperado", async ({ page }) => {
    let payload: Record<string, unknown> | null = null
    await page.route("**/api/contacto", async (route) => {
      payload = (route.request().postDataJSON() ?? null) as Record<string, unknown> | null
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, id: "e2e-test" }),
      })
    })

    await irAContacto(page)
    await llenarFormularioValido(page)
    await page.fill("#contacto-verificacion", String(await resolverDesafio(page)))
    await enviar(page)

    await expect(page).toHaveURL(/\/gracias/)
    expect(payload).toMatchObject({
      nombre: LEAD.nombre,
      email: LEAD.email,
      tipoProyecto: LEAD.tipoProyecto,
      mensaje: LEAD.mensaje,
      empresa: "", // honeypot vacío: humano real
    })
  })

  test("API 503 (correo no configurado): muestra el error y no navega", async ({ page }) => {
    await page.route("**/api/contacto", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          error: "El correo no está configurado todavía. Escríbenos a contacto@dozelix.cl.",
        }),
      })
    })

    await irAContacto(page)
    await llenarFormularioValido(page)
    await page.fill("#contacto-verificacion", String(await resolverDesafio(page)))
    await enviar(page)

    await expect(page.getByText("El correo no está configurado todavía.")).toBeVisible()
    expect(page.url()).toContain("/contacto")
  })
})
