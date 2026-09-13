# 02c — Plan de Pruebas de Nivel: Sistema (Level Test Plan + Test Design)

---
id: TEST-PLAN-LEVEL-SIST-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.1-4.3)
version: 1.0.0
estado: vigente
autor: dozelix
aprobador: dozelix
fecha: 2026-09-12
---

## 1. Foco del nivel (Scope)

Verificar el **sistema completo**: build de producción, rutas servidas, accesibilidad y salud de rendimiento. Cobertura manual (no automatizada en CI).

## 2. Diseño de pruebas (Test Design)

**Técnica:** smoke funcional + a11y automática en componentes + Lighthouse lab manual.

| Área | Verificación | Herramienta |
|---|---|---|
| Build | `next build` sin errores, rutas prerenderizadas | `pnpm build` (`ci.yml:31`) |
| Rutas | Respuesta 200 para las 10 rutas de `docs/modulos/10-referencias.md` | `pages.test.tsx` + smoke deploy |
| Middleware | CSP + redirecciones de `middleware.ts:16` | `middleware.test.ts` |
| Imagen OG | `opengraph-image` generado | `opengraph-image.test.tsx` |
| Accesibilidad | Contraste/reestructura por componentes | `axe-core` (HTML `jsx-a11y`) en lint |
| Rendimiento | CLS, LCP, TBT, INP | Lighthouse manual en browser |

## 3. Datos de prueba (Test Data)

- Entorno `production` de Vercel (`web-services-orcin.vercel.app` → `dozelix.cl`).
- Perfil mobile emulado (N4100 acota a 1 run, servicios third-party dinámicos).

## 4. Criterios específicos

- **Entrada:** niveles unit e integración en verde; `main` deployable.
- **Salida:** build OK; sin `bloqueante` a11y; perf sin regresión CLS ≥ 0.1 respecto a línea base.

## 5. Casos aplicables (índice en [03](03-casos-prueba.md))

`TC-004`, `TC-005`, `TC-014`, `TC-015`, `TC-016` (filtro `nivel: sistema`).