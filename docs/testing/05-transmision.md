# 05 — Informe de Transmisión de Elementos (Test Item Transmittal Report)

---
id: TEST-TRANSMIT-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.1)
version: 1.0.0
estado: plantilla
autor: dozelix
fecha: 2026-09-12
---

> **Un informe por cada deploy a `main`** (release Vercel producción). No se genera por PR/preview. Al deployar, crear copia con `TEST-TRANSMIT-00n` y completar.

## Plantilla

### 1. Identificacion (Identifier)

| Campo | Valor |
|---|---|
| ID | `TEST-TRANSMIT-002` |
| Release | `1.x.y` |
| Fecha | `YYYY-MM-DD` |
| Rama/commit | `<hash>` |

### 2. Elemento transmitido (Item Being Transmitted)

- Build `next build` generado desde commit `<hash>`.
- Rutas afectadas: listar páginas modificadas desde la transmisión anterior.
- Config: `vercel.json`, `middleware.ts`, `next.config.ts`, `tailwind.config.js`.

### 3. Ubicación e instalación (Location and Installation)

- Previa: PR `develop → main` mergeado (`AGENTS.md` release flow).
- Deploy automático Vercel → `web-services-orcin.vercel.app` → `dozelix.cl`.

### 4. Estado del item (Status)

| Verificación | Estado |
|---|---|
| Tests 24 suites / 91 | PASS |
| Coverage (stmts/lines) | 86.73% / 88.54% |
| `pnpm build` | OK |
| Lint | OK |
| Typecheck | OK |

### 5. Referencias (References)

- [test:ci](package.json) salida `junit.xml`, `coverage/lcov-report/index.html` (artefacto `coverage-report` de `ci.yml:45`).
- Comunicaciones/PR: enlace del PR `develop → main`.