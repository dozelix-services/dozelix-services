import { defineConfig } from "@playwright/test"
import path from "node:path"

// E2E mínimo y honesto en esta máquina (Celeron N4100 · 4 GB): un solo
// proyecto Chromium, workers:1, contra un dev server propio en :3210
// (el :3000 suele ser el dev server de trabajo ya corriendo: no pisarlo).
// La suite de Vitest (infra/vitest.config.ts) sigue siendo la puerta
// diaria; esto cubre el flujo real del formulario en navegador.
const PORT = 3210
// OJO: localhost, no 127.0.0.1. Next 16 bloquea los recursos dev/HMR
// desde 127.0.0.1 por defecto (allowedDevOrigins): el cliente nunca
// hidrata y el formulario queda en su HTML SSR sin responder
// (medido 2026-12-13: warning "Blocked cross-origin request to
// Next.js dev resource /_next/hmr" en el log del dev server).
const baseURL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: path.resolve(import.meta.dirname, "../e2e"),
  outputDir: path.resolve(import.meta.dirname, "../test-results"),
  timeout: 90_000,
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    navigationTimeout: 60_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: {
    command: `pnpm exec next dev --port ${PORT}`,
    url: `${baseURL}/contacto`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
