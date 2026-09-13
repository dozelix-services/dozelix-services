# 02a — Plan de Pruebas de Nivel: Unit (Level Test Plan + Test Design)

---
id: TEST-PLAN-LEVEL-UNIT-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.1-4.3)
version: 1.0.0
estado: vigente
autor: dozelix
aproba: dozelix
fecha: 2026-09-12
---

## 1. Foco del nivel (Scope)

Verificar la **unidad mínima en aislamiento**: funciones de `src/lib/`, datos de `src/data/` y componentes renderizados sin interacción externa real.

## 2. Diseño de pruebas (Test Design)

**Técnica:** caja blanca (`branch/statement coverage`) para lógica, y caja negra por comportamiento para componentes.

**Herramientas/entorno:**

- Vitest 4 (`vitest.config.ts:5`), entorno `happy-dom 20`, `globals: true`.
- Mocks globales en `vitest.setup.ts:1`: `next/font`, `next/image`, `next/link`, `next/navigation`, `@vercel/og`, `@calcom/embed-react`, `matchMedia`, `IntersectionObserver`, `ResizeObserver`, `localStorage`.

**Agrupación por módulo (data del glob `src/**/__tests__/*.{test,spec}.{ts,tsx}`):**

| Dominio | Suites | Cobertura de técnica |
|---|---|---|
| `lib/utils` (cn) | `utils.test.ts` (8) | Ramas de `clsx`/`tailwind-merge` |
| `lib/analytics` | `analytics.test.ts` (6) | Flujo eventos Plausible |
| `lib/consent` | `consent.test.ts` (5) | `readConsent`/`writeConsent` + evento |
| `data/site, services, portfolio` | 3 suites (14) | Shape + invariantes de contenido |
| Componentes UI aislados | `Button, Card, TypeWriter, SkipLink, CookieBanner` | Rendering/estados |

## 3. Datos de prueba (Test Data)

- `localStorage` mockeado (Map en memoria) para consentimiento.
- `Date.now`, timers con `vi.useFakeTimers()` donde aplica (`TypeWriter`).
- Fixtures del contenido real de `src/data/`.

## 4. Criterios específicos

- **Entrada:** sin state global roto; mock de `next/*` presente en setup.
- **Salida:** coverage ≥ 70% global (`vitest.config.ts:32`); 100% PASS de suites de nivel.

## 5. Casos aplicables (usar índice en [03](03-casos-prueba.md))

`TC-002`, `TC-009` a `TC-013`, `TC-018`, `TC-019` (filtro `nivel: unit`).