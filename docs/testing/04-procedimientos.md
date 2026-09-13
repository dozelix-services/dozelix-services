# 04 — Especificación de Procedimientos de Prueba (Test Procedure Specification)

---
id: TEST-PROCEDURE-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.4)
version: 1.0.0
estado: vigente
autor: dozelix
fecha: 2026-09-12
---

> Pasos ejecutables y su orden. La bitácora de resultados se genera en CI, no se versiona (ver [06](06-bitacora.md)).

## P-01 — Execución local (unit + integración)

1. `git checkout develop && git pull`.
2. `pnpm install` si cambió `pnpm-lock.yaml`.
3. `pnpm test:run` — verifica 24 suites / 91 tests.
4. Si hay fallos: crear/actualizar incidente en [07](07-incidentes.md) antes de corregir.
5. `pnpm lint` — ESLint + `jsx-a11y`.

**Entorno:** Node ≥ 20, `happy-dom 20`, `pool:forks maxConcurrency:2` (`vitest.config.ts:12`).

**Criterio de salida:** 100% PASS + lint limpio.

## P-02 — Execución en CI (unit + integración + build)

1. Push a `develop` / `feature/*` dispara `.github/workflows/ci.yml:6`.
2. Matriz paralela `[build, lint, test, typecheck]` (`ci.yml:16`).
3. En `test`: `pnpm test:run` + `pnpm test:coverage` (`ci.yml:38-43`).
4. Artefactos publicados: `coverage/lcov` + `junit.xml` (`ci.yml:45`, retención 7 días).

**Entorno:** `ubuntu-latest`.

**Criterio de salida:** thresholds `vitest.config.ts:32` cumplidos (70/70/65/70); si `typecheck` o `build` fallan, PR bloqueado.

## P-03 — Verificación de nivel sistema (manual)

1. `pnpm build` OK local.
2. Smoke de rutas en preview de Vercel (200 para `/`, `/servicios`, `/sobre-mi`, `/contacto`, `/portafolio`, `/gracias`, legales).
3. Lighthouse mobile 1 run en producción: registrar CLS/LCP/TBT.
4. Auditoría a11y: atajo `axe-core` vía devtools si está disponible.

## P-04 — Release a producción (deploy `main`)

1. Merge `develop → main` (vía PR).
2. Registrar [05-transmision.md](05-transmision.md) con commit + artefactos.
3. Smoke post-deploy (P-03 pasos 2-3).
4. Cerrar [08-resumen.md](08-resumen.md) con veredicto.

## Orden de ejecución sugerido

```mermaid
flowchart TD
  A[P-01 local] --> B[P-02 CI]
  B --> C{P-03 sistema manual}
  C --> D[Release main]
  D --> E[P-04 post-deploy]
```