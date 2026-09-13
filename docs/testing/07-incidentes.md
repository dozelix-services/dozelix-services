# 07 — Informes de Incidentes (Test Incident Report)

---
id: TEST-INCIDENT-SUM-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.6-4.7)
version: 1.0.0
estado: vigente
autor: dozelix
aprobador: dozelix
fecha: 2026-09-12
---

> Modelo **híbrido ligero** (una persona dev+QA): tabla acumulativa versionada, sin GitHub Issues. Cada fila es un `INC-00n`; se cierra con commit `fix:` que lo referencia. Plantilla granular en [plantillas/incidente.tpl.md](plantillas/incidente.tpl.md).

## Tabla acumulativa

| ID | Origen | Severidad | Prioridad | Entorno | Descripción corta | Esperado vs Observado | Estado | Resolución |
|---|---|---|---|---|---|---|---|---|
| INC-001 | Lighthouse manual (regresión CLS) | mayor | media | local prod build | CLS 0.452 por orbs Hero + CTA sin `min-h` | 0 → 0.45 shift móvil | cerrado | `1.2.0` `CHANGELOG.md:44` (overflow-hidden + `min-h-[56px]`) |
| INC-002 | CI `test` job | menor | media | CI ubuntu-latest | `next/dynamic` skeleton mismatch en TBT | — | cerrado | revertido `dynamic` CTA, `CHANGELOG.md:15` |

### Cómo registrar un incidente nuevo

1. Detectar desvío en P-01 local / P-02 CI / P-03 sistema.
2. Añadir fila con el **siguiente `INC-0nn`** y campos de la tabla.
3. Si amerita detalle (>1 si necesita repro/pasos), crear archivo `docs/testing/incidentes/INC-0nn.md` usando la plantilla y enlazar la fila.
4. Corregir y cerrar con commit `fix: ... (INC-0nn)`.

## Campos (ISO/español)

| Campo | ISO | Reglas |
|---|---|---|
| `ID` | `Incident Identifier` | `INC-001`, secuencial |
| `Origen` | `Origin` | `TC-0nn` / `CI` / `manual` + suite:línea |
| `Severidad` | `Severity` | `bloqueante` / `mayor` / `menor` / `cosmético` |
| `Prioridad` | `Priority` | `alta` / `media` / `baja` |
| `Entorno` | `Environment` | `local happy-dom 20` / `CI ubuntu-latest` / `Vercel production` |
| `Esperado vs Observado` | `Expected / Actual` | Oráculo del TC |
| `Estado` | `Status` | `abierto` / `en curso` / `cerrado` / `diferido` |
| `Resolución` | `Resolution` | commit(s) `fix:` + fecha |

## Criterio de cierre de ciclo

Un nivel/release no se considera cerrado con incidentes `bloqueante` abiertos (ver `01-plan-maestro.md`, Criterios de salida).