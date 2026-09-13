# Documentación — dozelix Services

> Índice central. Cada módulo es dueño de su tema; este README solo enlaza y fija el estado global.
> Código en español. Diagramas en Mermaid.

## Estado (2026-09-12)

| Dato | Valor |
|---|---|
| Stack | Next.js 16 App Router + React 19 + TS 5 + Tailwind 3.4 + `cva`/`cn` + Cal.com + Plausible |
| Servicios | 6 (incluye Pentesting & Hackeo Ético) |
| Tests | 91 (24 suites Vitest, threshold 70%), cobertura stmts 86.73% |
| Testing ISO | [docs/testing/](testing/README.md) — ISO/IEC/IEEE 29119-3 (compat. 829), 8 docs |
| Temas | Claro/oscuro idénticos en estructura, transición animada 450ms |
| Rama trabajo | `feature/docs-iso829` |

## Documentación

| Área | Contenido |
|---|---|
| [Modelamiento 4+1](modelamiento-4plus1.md) | Arquitectura y diseño (módulos 00-10) |
| [Testing ISO/IEC 29119-3](testing/README.md) | Proceso de pruebas estándar (8 documentos) |

## Módulos

| # | Módulo | Contenido |
|---|---|---|
| 00 | [Resumen](modulos/00-resumen.md) | Objetivo, decisiones de diseño, estado del wireframe propuesto |
| 01 | [Negocio](modulos/01-negocio.md) | Canvas + propuesta de valor vs competencia |
| 02 | [Escenarios](modulos/02-escenarios.md) | Actores, casos de uso (E1–E4), diagrama Mermaid |
| 03 | [Vista lógica](modulos/03-logica.md) | Componentes, clases/props, dependencias entre páginas |
| 04 | [Vista procesos](modulos/04-procesos.md) | Secuencia Cal.com, estados popup, temas, consentimiento |
| 05 | [Vista desarrollo](modulos/05-desarrollo.md) | Mapa `src/`, dependencias, principios |
| 06 | [Vista física](modulos/06-fisica.md) | Despliegue Vercel, CSP, CI/CD |
| 07 | [Wireframes](modulos/07-wireframes.md) | Actual vs propuesto + móvil real implementado |
| 08 | [Checklist conversión](modulos/08-checklist.md) | Ítems §8 con estado real verificado |
| 09 | [Decisiones (ADR)](modulos/09-decisiones.md) | Registro de decisiones con motivo y fecha |
| 10 | [Referencias](modulos/10-referencias.md) | Mapa código actual (rutas de archivos) |

## Reglas

- Un dato vive en un solo módulo. Los demás enlazan.
- Al cambiar código, actualizar el módulo dueño en el mismo PR.
- Al cambiar `src/`, actualizar [testing/03-casos-prueba.md](testing/03-casos-prueba.md) o [testing/trazabilidad.md](testing/trazabilidad.md) en el mismo PR.
- `modelamiento-4plus1.md` (raíz de `docs/`) es hub histórico: resume y enlaza a los módulos.
