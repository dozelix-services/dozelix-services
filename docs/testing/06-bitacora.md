# 06 — Diario de Pruebas (Test Log)

---
id: TEST-LOG-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.5)
version: 1.0.0
estado: plantilla (los logs reales NO se versionan)
autor: dozelix
fecha: 2026-09-12
---

> **Decisión:** el diario de pruebas real se genera como **artefacto de CI**, no se commitea al repositorio (evita ruido y diffs eternos). Este archivo queda como plantilla e instrucciones.

## Generación del log (Instrucciones)

El log real se obtiene de la ejecución de CI o local con reporter JSON/JUnit:

```bash
# Local (misma salida que analiza CI)
pnpm vitest run --reporter=json --reporter=junit --outputFile.junit=coverage/junit.xml
# Coverage
pnpm test:coverage
```

**Artefactos consumibles:**

- `coverage/lcov-report/index.html` — visor HTML de cobertura.
- `junit.xml` — resultado por suite en formato JUnit (CI agregará cuando `test:ci` exista).
- `coverage/` subido en `ci.yml:45` con retención 7 días.

## Formato de bitácora (por run)

| Run | Fecha/Hora | Suites | Tests | PASS | FAIL | Cobertura stmts | Cobertura lines | Entorno |
|---|---|---|---|---|---|---|---|---|
| CI | 2026-09-12 20:54 | 24 | 91 | 91 | 0 | 86.73% | 88.54% | `ubuntu-latest` |

## Reglas

- Cada ejecución de `ci.yml` genera una línea equivalente en la bitácora de GitHub Actions (Jobs→Test→Summary).
- Los desvíos detectados se escalan a [07-incidentes.md](07-incidentes.md) con `INC-00n`.
- El resumen consolidado del ciclo se escribe en [08-resumen.md](08-resumen.md).