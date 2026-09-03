# 04 — Vista Procesos

> Dueño: runtime, concurrencia, temas y consentimiento.

## Secuencia de conversión Cal.com

```mermaid
sequenceDiagram
    actor V as Visitante<br/>(Móvil/Desktop)
    participant H as Hero
    participant SMC as StickyMobileCTA
    participant CTA as CTA final
    participant Cal as CalPopup
    participant CalAPI as Cal.com
    participant PL as Plausible
    participant Gracias as /gracias

    V->>H: GET / (SSR Next.js)
    H->>Cal: mount CalPopup data-cal-link=dozelix/reunion
    Cal->>CalAPI: getCalApi namespace=reunion

    alt Móvil - sticky
        V->>SMC: tap Agendar asesoría gratis
        SMC->>PL: track cta_cal_click
    else Desktop - hero
        V->>H: click Agendar asesoría gratis
        H->>PL: track cta_agendar_asesoria
    else Scroll - CTA final
        V->>CTA: click Agendar llamada
        CTA->>PL: track cta_cal_click
    end

    Cal->>CalAPI: open popup month_view
    V->>CalAPI: fecha/hora + confirma
    CalAPI->>Cal: event bookingSuccessful
    Cal->>PL: plausible conversion-cal-booking
    Cal->>Gracias: location.href=/gracias (300ms)
    Gracias->>PL: plausible conversion-gracias-view
```

## Estados del popup

```mermaid
stateDiagram-v2
    [*] --> idle: page load
    idle --> loading: useEffect getCalApi
    loading --> ready: cal ui configurado
    loading --> error: fallo red (silencioso)
    ready --> open: click data-cal-link
    open --> selecting: usuario elige fecha
    selecting --> booking: confirma
    booking --> success: bookingSuccessful
    success --> redirect: /gracias
    open --> closed: cierra sin booking
    closed --> ready
    redirect --> [*]
```

## Sistema de temas

```mermaid
stateDiagram-v2
    [*] --> init: themeScript pre-pintado<br/>(stored ?? sistema, sin animar)
    init --> light: clase sin .dark
    init --> dark: clase .dark
    light --> dark: toggle (theme-anim 450ms)
    dark --> light: toggle (theme-anim 450ms)
    note right of dark
        200ms en móvil.
        Sin animación con
        prefers-reduced-motion.
    end note
```

Reglas: `lib/theme.ts` centraliza `localStorage dozelix:theme` + `matchMedia`. Estructura idéntica en ambos modos; el color lo aportan los tokens. Contraste en texto, no en fondos.

## Consentimiento (E4)

`CookieBanner` (delay 800ms anti-CLS) → `consent.ts` persiste `dozelix:consent` → evento `dozelix:consent` → `Analytics` activa Plausible solo con consentimiento. Banner móvil: `max-h-85dvh` con scroll + safe-area.

## Concurrentes

- Sin backend propio: edge static + Cal + Plausible + Vercel.
- Sticky CTA observa `#hero-sentinel` (`IntersectionObserver`).
