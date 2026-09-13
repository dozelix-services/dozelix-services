# 02b — Plan de Pruebas de Nivel: Integración (Level Test Plan + Test Design)

---
id: TEST-PLAN-LEVEL-INTEG-001
norma: ISO/IEC/IEEE 29119-3 (compat. 829-2008 §4.1-4.3)
version: 1.0.0
estado: vigente
autor: dozelix
aprobador: dozelix
fecha: 2026-09-12
---

## 1. Foco del nivel (Scope)

Verificar la **interacción entre componentes y servicios**, manteniendo mockeados los terceros (Cal.com y Plausible) para aislar el flujo interno.

## 2. Diseño de pruebas (Test Design)

**Técnica:** caja negra funcional mediante Testing Library (`render`, `userEvent`, jest-dom).

**Piezas integradas:**

| Suite | Qué integra | Servicio mockeado |
|---|---|---|
| `CalEmbed.test.tsx` | `@calcom/embed-react` lazy + `getCalApi` | Cal.com (`vitest.setup.ts:61`) |
| `Analytics.test.tsx` | `Analytics` + `lib/analytics` + consent | Plausible (`afterInteractive`) |
| `CookieBanner.test.tsx` | `CookieBanner` ↔ `lib/consent` (evento `dozelix:consent`) | `localStorage` |
| `ContactoClient.test.tsx` | Formulario + CTA Cal.com + WhatsApp | Cal.com |
| `Navbar / MobileBottomNav / StickyMobileCTA` | Navegación + tema + CTA sticky | `next/navigation` |

**Flujo de consentimiento (núcleo de integración):**

```mermaid
sequenceDiagram
  participant U as Usuario
  participant CB as CookieBanner
  participant LS as localStorage
  participant A as Analytics
  U->>CB: acepta analytics
  CB->>LS: writeConsent(dozelix:consent)
  LS-->>A: evento dozelix:consent
  A->>A: carga Plausible (mock en CI)
```

## 3. Datos de prueba (Test Data)

- Consent preseteado/limpio vía `localStorage.clear()` en `beforeEach`.
- Navegación mockeada (`usePathname` → rutas reales `/`, `/contacto`, …).

## 4. Criterios específicos

- **Entrada:** unidades del módulo en verde.
- **Salida:** eventos disparados en orden correcto; sin fugas de mocks entre suites (`vi.clearAllMocks()`).

## 5. Casos aplicables (índice en [03](03-casos-prueba.md))

`TC-001`, `TC-003`, `TC-006`, `TC-007`, `TC-008`, `TC-017` (filtro `nivel: integracion`).