# 02 — Escenarios (+1)

> Dueño: casos de uso y métricas. Todo el modelo debe justificarse por la conversión.

## Actores

- **Visitante PyME** (dueño/gerente, 80% móvil)
- **Sistema** (Next.js + Cal.com + Plausible + Vercel)
- **Samuel (dozelix)** (recibe booking)

## Casos de uso

```mermaid
flowchart LR
    V([Visitante PyME]) --> UC1((Navegar Landing /))
    V --> UC2((Explorar Servicios /servicios))
    V --> UC3((Resolver dudas FAQ))
    V --> UC4((Validar confianza /sobre-mi + /portafolio))
    V --> UC5((Agendar cita Cal.com))
    V --> UC7((Consentir cookies))
    UC5 --> UC6((Confirmar en /gracias))

    UC1 -. incluye .-> UC2
    UC1 -. incluye .-> UC5
    UC2 -. extiende .-> UC5
    UC3 -. extiende .-> UC5
    UC4 -. extiende .-> UC5

    UC5 --> S1[(Cal.com API)]
    UC6 --> S2[(Plausible event)]
    UC7 --> S2
    S1 --> D([Samuel recibe email Cal])
```

## Escenarios

| ID | Escenario | Flujo principal | Métrica |
| :--- | :--- | :--- | :--- |
| **E1** | **Móvil frío → booking** (70% del valor) | `/` Hero → Servicios → `Agendar asesoría gratis` (Hero/Sticky/CTA) → Cal popup → `/gracias` | `cta_cal_click` → `conversion-cal-booking` |
| **E2** | **Desktop comparativo** | `/` → `/servicios` → `/portafolio` → `/contacto` → Cal | `nav_click` + `conversion-gracias-view` |
| **E3** | **Retorno dudoso** | FAQ → Sobre mí → Contacto `mailto:` | `nav_click` |
| **E4** | **Consentimiento** | Primera visita → `CookieBanner` (delay 800ms) → aceptar/rechazar/personalizar → evento `dozelix:consent` → Plausible solo si acepta | `cookie_accept` / `cookie_reject` |

> E1 debe resolverse en ≤3 taps móviles.
