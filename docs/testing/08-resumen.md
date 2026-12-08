# 08 — Informe Resumen de Pruebas (Test Summary Report)

---
id: TEST-SUMMARY-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.8)
version: 1.0.0
estado: vigente
autor: dozelix
aprobador: dozelix
fecha: 2026-09-12
---

## 1. Resumen ejecutivo (Summary)

Estado actual de la rama `develop` medido el 2026-09-12. Torre de pruebas en verde y por encima de thresholds; build OK. Sin incidentes bloqueantes abiertos.

## 2. Alcance y items probados (Scope)

| Nivel | Resultado |
|---|---|
| Unit | 24 suites / 103 tests PASS |
| Integración | incluida en las 24 (Testing Library) |
| Sistema | build OK + rutas prerenderizadas (`pnpm build`) |
| Rendimiento | línea base documentada en `CHANGELOG.md` (perf 0.6-0.7); seguimiento manual |

## 3. Métricas reales (Métricas)

| Métrica | Valor | Threshold | Veredicto |
|---|---|---|---|
| Statement coverage | 86.73% (242/279) | ≥ 70% | PASS |
| Branch coverage | 77.39% (89/115) | ≥ 65% | PASS |
| Function coverage | 84.88% (73/86) | ≥ 70% | PASS |
| Line coverage | 88.54% (232/262) | ≥ 70% | PASS |
| Tests | 91/91 | 0 fallos | PASS |
| Build `/pnpm build` | OK | sin errores | PASS |
| Typecheck | OK | sin errores | PASS |

> Medición efectiva con `pnpm test:run` + `pnpm test:coverage`, `2026-09-12 20:54` (local, Node 20/happy-dom 20).

## 4. Desviaciones y accidentes (Incidents)

- `INC-001` (CLS) cerrado; `INC-002` (dynamic revert) cerrado. Ver [07](07-incidentes.md). 0 abiertos.

## 5. Evaluación del cumplimiento (Quality Assessment)

- **Objetivos 829 cumplidos:** los 8 documentos + trazabilidad existen; trazabilidad cubre 24/24 suites (100% ≥ 80% exigido).
- **Objetivos de negocio (E1-E4):** conversión Cal.com, consentimiento y navegación cubiertos por TC-001-E4.

## 6. Conclusiones y recomendaciones (Conclusions)

- **RECOMENDACIÓN:** pronto `release develop → main` es viable (1.1.0/1.4.0 en `CHANGELOG.md`).
- **Siguiente ciclo:** vigilar perf (TC-016) y ampliar casos sistema manuales.