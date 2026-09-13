# Testing — dozelix Services

> Dueño: proceso de pruebas estandarizado según **ISO/IEC/IEEE 29119-3:2021** (compatible con **IEEE 829-2008**). Español con campos ISO en inglés entre paréntesis. Diagramas en Mermaid.

## Decisión normativa

Se adopta la norma **vigente** `ISO/IEC/IEEE 29119-3:2021` (Software and systems engineering — Software testing — Part 3: Test documentation), que reemplaza y subsumee a `IEEE 829-2008`. Los nombres de los 8 documentos clásicos 829 se conservan como alias para trazabilidad académica. Ver [ADR-09](../modulos/09-decisiones.md).

## Correspondencia 829-2008 ↔ 29119-3 ↔ archivo

| # | Doc 829-2008 | Doc 29119-3 | Archivo |
|---|---|---|---|
| 1 | Plan de Pruebas (Maestro) | `Test Plan` (maestro) | [01-plan-maestro.md](01-plan-maestro.md) |
| — | Planes de nivel | `Level Test Plan` (unit/integración/sistema) | [02a-nivel-unit.md](02a-nivel-unit.md) · [02b-nivel-integracion.md](02b-nivel-integracion.md) · [02c-nivel-sistema.md](02c-nivel-sistema.md) |
| 2 | Especificación de Diseño de Pruebas | `Test Design Specification` (por nivel, embebida) | ver 02a/b/c |
| 3 | Especificación de Casos de Prueba | `Test Case Specification` | [03-casos-prueba.md](03-casos-prueba.md) |
| 4 | Especificación de Procedimientos | `Test Procedure Specification` | [04-procedimientos.md](04-procedimientos.md) |
| 5 | Informe de Transmisión de Elementos | `Test Item Transmittal Report` | [05-transmision.md](05-transmision.md) |
| 6 | Diario de Pruebas | `Test Log` | [06-bitacora.md](06-bitacora.md) |
| 7 | Informe de Incidentes | `Test Incident Report` | [07-incidentes.md](07-incidentes.md) |
| 8 | Informe Resumen | `Test Summary Report` | [08-resumen.md](08-resumen.md) |
| — | Trazabilidad | `Traceability Matrix` | [trazabilidad.md](trazabilidad.md) |

## Flujo del proceso

```mermaid
flowchart LR
  R[Requisitos REQ/E] --> Plan[01 Plan Maestro]
  Plan --> N[02 Niveles unit/integración/sistema]
  N --> C[03 Casos de prueba]
  C --> P[04 Procedimientos]
  P --> T[05 Transmisión]
  T --> L[06 Bitácora CI]
  L --> I[07 Incidentes]
  I --> S[08 Resumen]
  S --> R
```

## Niveles de prueba

| Nivel | Entorno | Herramienta | Documento |
|---|---|---|---|
| Unit | `happy-dom 20` | Vitest | [02a](02a-nivel-unit.md) |
| Integración | `happy-dom 20` + Testing Library | Vitest | [02b](02b-nivel-integracion.md) |
| Sistema | `next build` + navegador | Build + Lighthouse + axe-core | [02c](02c-nivel-sistema.md) |

## Estado actual (2026-09-12)

| Métrica | Valor |
|---|---|
| Suites | 24 |
| Tests | 91 |
| Cobertura | stmts 86.73% · branches 77.39% · funcs 84.88% · lines 88.54% |
| Thresholds | lines 70 · functions 70 · branches 65 · statements 70 |
| CI | `.github/workflows/ci.yml` matriz `build/lint/test/typecheck` |

## Reglas

- Un dato vive en un solo documento; los demás enlazan.
- Todo PR que toque `src/` actualiza [03-casos-prueba.md](03-casos-prueba.md) o [trazabilidad.md](trazabilidad.md).
- Cada deploy a `main` registra [05-transmision.md](05-transmision.md) y cierra con [08-resumen.md](08-resumen.md).
- Todo fallo detectado se registra en [07-incidentes.md](07-incidentes.md) con `INC-00n` antes de corregir.