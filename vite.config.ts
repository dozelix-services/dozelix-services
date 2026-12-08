import { defineConfig } from "vite-plus"
import path from "node:path"

export default defineConfig({
  test: {
    environment: "happy-dom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules", ".next", ".vercel"],
    globals: true,
    css: true,
    pool: "forks" as const,
    // singleFork ahorra RAM en N4100 4GB
    maxConcurrency: 2,
    coverage: {
      provider: "v8",
      reportsDirectory: "./coverage",
      reporter: ["text", "lcov", "html"],
      include: [
        "src/lib/**/*.{ts,tsx}",
        "src/data/**/*.{ts,tsx}",
        "src/components/**/*.{ts,tsx}",
        "src/middleware.ts",
        "src/app/contacto/ContactoClient.tsx",
        "src/app/opengraph-image.tsx",
      ],
      exclude: ["src/**/*.d.ts", "src/types/**", "src/assets/**"],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 65,
        statements: 70,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    // typeAware/typeCheck requieren tsgo (AVX); este equipo no lo soporta.
    // Los tipos se validan con `pnpm typecheck` (tsc). Activar en CI si se desea.
    options: { typeAware: false, typeCheck: false },
  },
})
