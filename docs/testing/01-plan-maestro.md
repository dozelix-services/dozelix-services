# 01 — Plan de Pruebas Maestro (Master Test Plan)

---
id: TEST-PLAN-MASTER-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.1)
version: 1.0.0
estado: vigente
autor: dozelix
aprobador: dozelix (QA único)
fecha: 2026-09-12
---

## 1. Identificación (Test Plan Identifier)

`TEST-PLAN-MASTER-001` — Plan maestro de pruebas del proyecto **dozelix Services** (Next.js 16 App Router, React 19, TypeScript 5).

## 2. Alcance (Scope)

Gama cubierta por el plan, alineada a los niveles de `docs/modulos/00-resumen.md`:

| Fuera de alcance | Motivo |
|---|---|
| E2E con Playwright/Cypress y navegadores reales headless | Hardware N4100 4GB; sin Playwright instalado (`docs/modulos/05-desarrollo.md`) |
| Rendimiento en campo (INP, TBT con usuarios reales) | Solo Lighthouse lab manual en sistema (nivel sistema) |
| Servicios terceros (Cal.com scheduler, Plausible) | Solo smoke de integración, no funcional completo |

## 3. Referencias (References)

- `AGENTS.md` — convenciones, ramas, comandos.
- `docs/README.md`, `docs/modulos/02-escenarios.md` (E1–E4), `docs/modulos/06-fisica.md` (CSP/deploy).
- `package.json` scripts, `vitest.config.ts`, `vitest.setup.ts`, `.github/workflows/ci.yml`.
- Norma ISO/IEC/IEEE 29119-3:2021 (compat. IEEE 829-2008).

## 4. Objetivos de calidad (Quality Objective)

| Objetivo | Métrica | Umbral |
|---|---|---|
| Cobertura de sentencias | `pnpm test:coverage` | ≥ 70% |
| Cobertura de líneas | `pnpm test:coverage` | ≥ 70% |
| Cobertura de funciones | `pnpm test:coverage` | ≥ 70% |
| Cobertura de ramas | `pnpm test:coverage` | ≥ 65% |
| Compilación TypeScript | `pnpm build` | OK sin errores |
| Lint | `pnpm lint` | OK sin errores |

Umbrales definidos en `vitest.config.ts:32`. Estado actual supera el objetivo (ver [08](08-resumen.md)).

## 5. Estrategia de prueba (Test Strategy)

Tres niveles, detallados cada uno en su `Level Test Plan`:

1. **Unit** ([02a](02a-nivel-unit.md)) — `lib/`, `data/`, componentes aislados con mocks (`vitest.setup.ts`).
2. **Integración** ([02b](02b-nivel-integracion.md)) — Testing Library, componentes que interactúan (`CalEmbed`, `Analytics`, `ContactoClient`).
3. **Sistema** ([02c](02c-nivel-sistema.md)) — `next build`, smoke de rutas, accesibilidad con `axe-core`, salud de rendimiento con Lighthouse.

## 6. Criterios de entrada y salida (Entry / Exit Criteria)

**Entrada (Entry) a un nivel:**

- Código compila y pasa `pnpm lint`.
- `test:run` previo en verde sin incidentes `bloqueante` abiertos.
- Plantillas/casos del nivel actualizados en [03](03-casos-prueba.md).

**Salida (Exit) de un nivel:**

- 100% de casos del nivel ejecutados con `PASS` (o `FAIL` con `INC` registrado).
- Cobertura ≥ threshold de `vitest.config.ts:32`.
- Sin incidentes `bloqueante` abiertos.

## 7. Recursos (Resources)

| Recurso | Detalle |
|---|---|
| Personas | 1 (dozelix: desarrollador + QA) |
| Herramientas | Vitest, happy-dom 20, Testing Library, axe-core, Lighthouse (manual) |
| Entornos | Local (happy-dom), CI (ubuntu-latest), Vercel (production) |
| Hardware | Intel Celeron N4100, 4GB RAM — limitación documentada para E2E |

## 8. Riesgos y mitigaciones (Risks & Mitigations)

| Riesgo | Impacto | Mitigación |
|---|---|---|
| N4100 4GB → runs lentos | Tiempo CI/local | `pool:forks maxConcurrency:2` (`vitest.config.ts:12`) |
| Docs desincronizadas con código | Trazabilidad inválida | Regla: PR con `src/` actualiza `03`/`trazabilidad` |
| Dependencia de Cal.com/Plausible | Smoke en rojo sin culpa propia | Separar mocks (`vitest.setup.ts:61`) y marcar como integración externa |
| Norma obsoleta 829 | Confusión académica | Alias 829 ↔ 29119-3 en este plan |

## 9. Entregables (Deliverables)

Los 8 documentos de esta carpeta + `trazabilidad.md` + artefactos CI (`coverage/`, junit).

## 10. Aprobación (Approvals)

| Rol | Nombre | Firma |
|---|---|---|
| Autor + QA + Aprobador | dozelix | 2026-09-12 |