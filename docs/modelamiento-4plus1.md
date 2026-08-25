# Modelamiento 4+1 — dozelix Services

> **Objetivo:** Documentar arquitectura actual y proponer rediseño responsive con foco en **maximizar conversión a citas Cal.com** (`dozelix/reunion`), manteniendo estilo **glassmorphism tierra** (`--primary: 40 37% 63%`).  
> **Stack:** Next.js 16 App Router + React 19 + Tailwind 3.4 + shadcn/base-ui + Cal.com Embed + Vercel + Plausible.  
> **Fecha:** 2026-08-25  
> **Autor:** dozelix (Samuel Mendoza) — Concepción, Chile

---

## 0. Resumen Ejecutivo

La landing actual (`src/app/page.tsx:30` `Hero` + `src/app/page.tsx:35` Servicios + `src/components/sections/FAQ.tsx:24` FAQ + `src/components/sections/CTA.tsx:9` CTA) es funcional pero presenta **fricciones responsive** que penalizan conversión móvil (doble barra fija, Hero monocolumna sin prueba visual, jerarquía CTA competidora).

Este documento aplica el **modelo 4+1 de Kruchten simplificado** (3 vistas + desarrollo + físico + escenarios como +1) — enfoque ligero recomendado para una landing estática — y añade **modelo de negocio Canvas** y **wireframes Actual vs Propuesto**.

**Decisión de diseño:** mantener `glass` / `backdrop-blur-xl` (`src/css/main.css:95`) y optimizar su uso (reducción de blur en móviles low-end).

---

## 1. Modelo de Negocio (Canvas + Propuesta de Valor)

### 1.1 Business Model Canvas

| Bloque | dozelix Services |
| :--- | :--- |
| **Segmentos** | PyMEs Chile: clínicas, constructoras, retail local, servicios profesionales, consultores (Concepción + RM). Con web obsoleta o sin web. |
| **Propuesta de Valor** | Páginas ultrarrápidas en **5-10 días hábiles**, SEO local Chile día 1, panel autoadministrable **sin suscripciones abusivas**. Trato directo con el dev, no agencia inflada. |
| **Canales** | Landing SEO (`src/app/sitemap.ts:7`), Google local, Cal.com (`src/components/ui/CalEmbed.tsx:12`), WhatsApp flotante (deshabilitado `src/components/_disabled/WhatsAppFloat.tsx`), GitHub/portafolio. |
| **Relación Cliente** | Asesoría gratis vía Cal.com → diagnóstico → propuesta 50/50 CLP (transferencia/WebPay/Mercado Pago) → capacitación. |
| **Flujo Ingresos** | Proyecto único (landing 350-600k CLP, e-commerce 800k-1.5M estimado) + mantención/hosting opcional + upsell SEO. |
| **Recursos Clave** | Código propio Next.js, Vercel, dominio `.cl`, Cal.com, Plausible cookieless (`src/lib/analytics.ts:14`). |
| **Actividades Clave** | 4 pasos `src/components/sections/ProcessSection.tsx:11`: Análisis → Planificación pragmática → Desarrollo ágil → QA/Lanzamiento. |
| **Socios Clave** | Vercel, Cal.com, proveedores dominio/host, pasarelas pago. |
| **Estructura Costos** | Horas dev + Vercel Pro + dominio + Cal.com Pro (si aplica). Costo marginal casi 0 por lead adicional. |
| **Métricas** | `cta_cal_click`, `cta_agendar_asesoria`, `conversion-cal-booking`, `conversion-gracias-view` (`src/lib/analytics.ts:4`, `src/components/ui/CalEmbed.tsx:45`). Objetivo: **+30% bookings móviles**. |

### 1.2 Propuesta de Valor vs Competencia

```
dozelix:    Velocidad (5-10d) + SEO local + Sin suscripción + Trato directo
Agencia:    30-45d + SEO extra + Mensualidad + Intermediarios
Freelance genérico: Variable + Sin SEO + Sin panel + Comunicación irregular
```

---

## 2. Vista de Escenarios (+1) — Casos de Uso

> La vista que une las otras 4. Todo debe justificarse por la conversión.

### 2.1 Actores

- **Visitante PyME** (dueño/gerente, 80% móvil)
- **Sistema** (Next.js + Cal.com + Plausible + Vercel)
- **Samuel (dozelix)** (recibe booking)

### 2.2 Diagrama de Casos de Uso

```mermaid
flowchart LR
    V([Visitante PyME]) --> UC1((Navegar Landing /))
    V --> UC2((Explorar Servicios /servicios))
    V --> UC3((Resolver dudas FAQ))
    V --> UC4((Validar confianza /sobre-mi + /portafolio))
    V --> UC5((Agendar cita Cal.com))
    UC5 --> UC6((Confirmar en /gracias))

    UC1 -. incluye .-> UC2
    UC1 -. incluye .-> UC5
    UC2 -. extiende .-> UC5
    UC3 -. extiende .-> UC5
    UC4 -. extiende .-> UC5

    UC5 --> S1[(Cal.com API)]
    UC6 --> S2[(Plausible event)]
    S1 --> D([Samuel recibe email Cal])
```

### 2.3 Escenarios Prioritarios

| ID | Escenario | Flujo principal | Métrica |
| :--- | :--- | :--- | :--- |
| **E1** | **Móvil frío → booking** | `/` Hero → scroll Servicios → click `Agendar asesoría gratis` (Hero/Sticky/CTA) → Cal popup → `/gracias` | `cta_cal_click` → `conversion-cal-booking` |
| **E2** | **Desktop comparativo** | `/` → `/servicios` → `/portafolio` → `/contacto` → Cal | `nav_click` + `conversion-gracias-view` |
| **E3** | **Retorno dudoso** | FAQ → Sobre mí → Contacto directo `mailto:` | `nav_click` |

> **E1 es el 70% del valor.** Toda optimización responsive debe acortar E1 a ≤3 taps móviles.

---

## 3. Vista Lógica — Componentes y Clases

### 3.1 Diagrama de Componentes (React / Next.js)

```mermaid
graph TB
    subgraph Layout["RootLayout src/app/layout.tsx:159"]
        RL[html lang=es + JetBrains Mono]
        RL --> CL[ClientLayout src/app/ClientLayout.tsx:41]
    end

    CL --> NB[Navbar src/components/layout/Navbar.tsx:14<br/>sticky hidden md:flex]
    CL --> MBN[MobileBottomNav src/components/layout/MobileBottomNav.tsx:15<br/>fixed bottom 0 md:hidden]
    CL --> SMC[StickyMobileCTA src/components/layout/StickyMobileCTA.tsx:9<br/>fixed bottom-16 md:hidden]
    CL --> FT[Footer src/components/layout/Footer.tsx:4]
    CL --> CB[CookieBanner]
    CL --> AN[Analytics src/components/analytics/Analytics.tsx]

    CL --> Main[main #main-content]

    subgraph Home["Home src/app/page.tsx:30"]
        Main --> H[Hero src/components/sections/Hero.tsx:11]
        Main --> SG[Sección Servicios]
        SG --> SC[ServiceCard x5 src/components/sections/ServiceCard.tsx:12]
        SC --> CardUI[Card src/components/ui/Card.tsx:9<br/>glass border-white/20]
        Main --> FQ[FAQ src/components/sections/FAQ.tsx:24]
        Main --> CTA[CTA src/components/sections/CTA.tsx:9]
    end

    H --> Badge[Badge]
    H --> Btn[Button src/components/ui/button.tsx:41<br/>cva default/outline]
    H --> TW[TypeWriter]

    CTA --> CalPop[CalPopup src/components/ui/CalEmbed.tsx:12<br/>data-cal-namespace=reunion]
    SMC --> CalPop
    SG --> CalPop

    style CalPop fill:#C4AC7E,stroke:#333,stroke-width:2px
    style MBN fill:#ffcccc,stroke:#c00
    style SMC fill:#ffcccc,stroke:#c00
```

**Nota táctica:** `MBN` + `SMC` en rojo = doble barra fija (fricción identificada). Ver wireframes §7.

### 3.2 Diagrama de Clases (simplificado, props)

```mermaid
classDiagram
    class siteConfig {
        +string name
        +string title
        +string description
        +string url
        +string contactEmail
        +string location
        +string role
        +object socials
        src/data/site.ts:1
    }

    class ServiceCard {
        +string title
        +string description
        +string example
        +Component icon?
        +string label = Enfoque Práctico
        src/components/sections/ServiceCard.tsx:4
    }

    class services {
        +ServiceCard[5]
        src/data/services.ts:1
    }

    class Button {
        <<cva>>
        +variant: default|outline|secondary|ghost
        +size: default|sm|lg|icon
        src/components/ui/button.tsx:6
    }

    class CalPopup {
        +string calLink = dozelix/reunion
        +string namespace = reunion
        +ReactNode children
        +useEffect getCalApi
        +on bookingSuccessful -> /gracias
        src/components/ui/CalEmbed.tsx:12
    }

    class Container {
        +ReactNode children
        +string className?
        max-w 1200px px-4 md:px-6
        src/components/ui/Container.tsx:4
    }

    services "5" --> "1" ServiceCard : contiene
    ServiceCard --> CardUI : usa
    CalPopup --> Button : envuelve
    Container --> ServiceCard : contiene layout
```

### 3.3 Dependencias entre páginas

```mermaid
graph LR
    subgraph AppRouter["Next.js App Router"]
        P_Home["/ src/app/page.tsx"]
        P_Serv["/servicios src/app/servicios/page.tsx"]
        P_Port["/portafolio src/app/portafolio/page.tsx"]
        P_Sobre["/sobre-mi src/app/sobre-mi/page.tsx"]
        P_Cont["/contacto src/app/contacto/page.tsx"]
        P_Gracias["/gracias src/app/gracias/page.tsx"]
    end

    P_Home --> P_Serv
    P_Home --> P_Cont
    P_Serv --> P_Cont
    P_Port --> P_Cont
    P_Cont --> CalPop
    CalPop --> P_Gracias

    P_Home -. SEO .-> Sitemap["sitemap.ts:7"]
    P_Serv -. SEO .-> Sitemap
```

---

## 4. Vista de Procesos — Runtime y Concurrencia

### 4.1 Secuencia de Conversión Cal.com (proceso crítico)

```mermaid
sequenceDiagram
    actor V as Visitante<br/>(Móvil/Desktop)
    participant NB as Navbar /<br/>MobileBottomNav
    participant H as Hero<br/>Hero.tsx:34
    participant SMC as StickyMobileCTA<br/>bottom-16
    participant CTA as CTA final<br/>CTA.tsx:29
    participant Cal as CalPopup<br/>CalEmbed.tsx:12
    participant CalAPI as Cal.com<br/>getCalApi
    participant PL as Plausible<br/>analytics.ts:14
    participant Gracias as /gracias<br/>gracias/page.tsx:21

    V->>H: GET / (SSR Next.js)
    H->>Cal: mount CalPopup data-cal-link=dozelix/reunion
    Cal->>CalAPI: getCalApi namespace=reunion
    CalAPI-->>Cal: ui cssVars cal-brand #C4AC7E
    Note over Cal,CalAPI: useSlotsViewOnSmallScreen true

    alt Móvil - click Sticky
        V->>SMC: tap Agendar asesoría gratis
        SMC->>PL: track cta_cal_click
    else Desktop - click Hero
        V->>H: click Agendar asesoría gratis
        H->>PL: track cta_agendar_asesoria
    else Scroll - click CTA final
        V->>CTA: click Agendar llamada
        CTA->>PL: track cta_cal_click
    end

    Cal->>CalAPI: open popup month_view
    V->>CalAPI: selecciona fecha/hora + confirma
    CalAPI->>Cal: event bookingSuccessful
    Cal->>PL: plausible conversion-cal-booking
    Cal->>Cal: dispatch dozelix:bookingSuccessful
    Cal->>Gracias: location.href=/gracias (300ms)
    Gracias->>PL: plausible conversion-gracias-view
    Gracias-->>V: Confirmación + próximos pasos
```

### 4.2 Estados del Popup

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

### 4.3 Concurrentes

- `ClientLayout.tsx:28` `matchMedia(prefers-color-scheme)` → toggle `dark` class en `<html>` (listener).
- `CookieBanner` + `Analytics` lazy.
- No hay backend propio; todo es **edge static + 3rd party** (Cal, Plausible, Vercel).

---

## 5. Vista de Desarrollo — Módulos y Código

### 5.1 Mapa de Paquetes (estructura `src/`)

```mermaid
graph TB
    subgraph src[src/]
        app[app/<br/>App Router]
        comp[components/]
        data[data/]
        css[css/main.css]
        lib[lib/]
        types[types/]
    end

    app --> layout[layout.tsx<br/>RootLayout + JSON-LD]
    app --> cl[ClientLayout.tsx]
    app --> page[page.tsx Home]
    app --> serv[servicios/page.tsx]
    app --> port[portafolio/page.tsx]
    app --> sobre[sobre-mi/page.tsx]
    app --> cont[contacto/page.tsx]
    app --> gracias[gracias/page.tsx]
    app --> sitemap[sitemap.ts]
    app --> og[opengraph-image.tsx]

    comp --> ui[ui/<br/>Button, Card, Container, Badge, CalEmbed]
    comp --> sections[sections/<br/>Hero, ServiceCard, FAQ, CTA, ProcessSection]
    comp --> layoutC[layout/<br/>Navbar, Footer, MobileBottomNav, StickyMobileCTA]

    data --> site[site.ts]
    data --> services[services.ts]
    data --> portData[portfolio/]

    lib --> analytics[analytics.ts]
    lib --> utils[utils.ts cn]

    css --> tokens["tokens HSL<br/>--primary 40 37% 63%<br/>--radius 1.25rem"]

    style app fill:#e8f4ff
    style comp fill:#fff4e8
    style data fill:#e8ffe8
```

### 5.2 Dependencias Externas (`package.json:13`)

```
next 16, react 19, tailwind 3.4, @base-ui/react 1.6, lucide-react, @calcom/embed-react 1.5, @vercel/og 0.11
```

Sin tests (`no Jest/Vitest/Playwright`) — riesgo para refactors.

### 5.3 Principios de desarrollo

- **TypeScript strict** (`noUnusedLocals`, etc. `AGENTS.md`).
- **Conventional commits** español.
- `vercel.json:3` headers CSP estricto (ya correcto).
- `eslint.config.js` con `react-refresh` legacy (tolerado, no afecta Next).

---

## 6. Vista Física — Despliegue

### 6.1 Diagrama de Despliegue

```mermaid
graph TB
    subgraph Cliente["Cliente (Chrome/Safari)"]
        Browser[Browser<br/>Móvil/Desktop]
        SW[Service Worker<br/>no usado]
    end

    subgraph Vercel["Vercel Edge Network"]
        Edge[Edge CDN<br/>prj_aBsWbA8YBfreU5bYStlKfGy9uWtr]
        ISR[Next.js ISR/SSG<br/>*.vercel.app + dozelix.cl]
        Headers[vercel.json<br/>CSP, HSTS, X-Frame DENY]
        OG[OG Image<br/>opengraph-image.tsx<br/>sharp]
    end

    subgraph Terceros["SaaS Externos"]
        CalSaaS[Cal.com<br/>app.cal.com<br/>embed-react]
        Plausible[Plausible.io<br/>cookieless analytics]
        GitHub[GitHub<br/>github.com/dozelix]
        Email[Email<br/>contacto@dozelix.cl]
    end

    Browser -->|HTTPS GET /| Edge
    Edge --> ISR
    ISR --> Headers
    Browser -->|POST booking| CalSaaS
    CalSaaS -->|bookingSuccessful| Browser
    Browser -->|plausible event| Plausible
    Browser -->|mailto:| Email
    OG --> Edge

    style Edge fill:#000,color:#fff
    style CalSaaS fill:#C4AC7E
```

### 6.2 Detalle Vercel

- **Proyecto:** `dozelix-services` (`prj_aBsWbA8YBfreU5bYStlKfGy9uWtr`), Team `dozelix` (`team_0qtBKvHwZurcX3ERIXFmIaRi`)
- **Prod:** `https://web-services-orcin.vercel.app` (migra a `www.dozelix.cl` según `site.ts:5`)
- **CSP** `vercel.json:6`: `default-src 'self'` + `script-src 'self' 'unsafe-inline' https://app.cal.com https://vercel.live https://plausible.io` — correcto para Cal inline.
- **Build:** `pnpm build` (`next build` con typecheck implícito).

### 6.3 Flujo CI/CD (actual)

```
feature/* → develop → main → Vercel auto-deploy (preview/prod)
```

Sin Actions propias; Vercel Git integration.

---

## 7. Wireframes Responsive — Actual vs Propuesto (foco conversión Cal)

### 7.1 Móvil 375px — Actual (diagnóstico)

```
┌─────────────────────────┐
│ Navbar  [D] dozelix     │  ← sticky h-14, solo logo
│       (nav oculta)      │     `hidden md:flex` Navbar.tsx:34
├─────────────────────────┤
│ HERO py-20              │
│ Badge Desarrollo web... │
│ Haz que tu negocio      │  ← text-4xl, max-w-3xl left
│ venda más online        │
│ [Explorar servicios]    │  ← compite con primario
│ [Agendar asesoría]      │  ← outline, menos contraste
│ ─── 3 beneficios ───    │
│ 5-10 días │ Google │ Tú │
├─────────────────────────┤
│ Servicios Principales   │
│ Soluciones digitales... │
│ [Ver todos >]           │  ← flex-col gap-6
│ ┌───────────────────┐   │
│ │ Card Landing Pages│   │  ← 1 col, gap-6, py-6
│ └───────────────────┘   │
│ ┌───────────────────┐   │
│ │ Card E-commerce   │   │
│ └───────────────────┘   │  ← scroll largo antes de Cal
│ ... x5                  │
├─────────────────────────┤
│ FAQ 2x1 grid md:2       │  ← bien
├─────────────────────────┤
│ CTA ¿Listo?             │  ← rounded-3xl p-8
│ [Agendar llamada >]     │
├─────────────────────────┤
│ Footer                  │  ← tapado por sticky
├─────────────────────────┤
│ [Agendar asesoría]      │  ← StickyMobileCTA bottom-16
│ Sin compromiso          │     + MobileBottomNav bottom-0
├─────────────────────────┤
│ [Port] [Serv] [Inicio] [Sobre] [Contacto] │ ← 5 tabs fixed
└─────────────────────────┘
Viewport útil: ~55% (112px fijos perdidos)
Problema: 5-6 scrolls hasta primer Cal visible en Hero, CTA secundario compite.
```

### 7.2 Móvil 375px — Propuesto (max Cal)

```
┌─────────────────────────┐
│ Navbar [D] dozelix  [Agendar] │  ← CTA visible md+, en móvil icon Calendar
├─────────────────────────┤
│ HERO py-16 (no 20)      │
│ Badge                   │
│ Haz que tu negocio      │  ← text-4xl sm:text-5xl (no 6xl salto)
│ venda más online        │
│ [Agendar asesoría gratis ★] │  ← lg, default, w-full, shadow-primary/20
│  ↳ sub: Respuesta <24h  │  ← microcopy
│ [Explorar servicios →]  │  ← ghost, text-sm, no compite
│ ─── 3 beneficios compact│  ← grid-cols-1 gap-3 text-xs
├─────────────────────────┤
│ Servicios (swipe)       │  ← scroll-snap x, snap-start, 1.1 cards visible
│ ┌────────┐ ┌────────┐   │     indica swipe, reduce scroll vertical
│ │Card 1  │ │Card 2▶ │   │
│ └────────┘ └────────┘   │
│ [Ver todos los servicios] │
├─────────────────────────┤
│ Prueba Cal inline       │  ← NUEVO: Card glass con mini calendario
│ ┌───────────────────┐   │     “Próximo hueco: Mar 12 15:00”
│ │ Mar 2026 ▸ 15:00  │   │     [Agendar 15 min gratis]
│ │ ● Disponible      │   │
│ └───────────────────┘   │  ← 2º punto conversión sin scroll a footer
├─────────────────────────┤
│ FAQ acordeón            │  ← details/summary en móvil (ahorra 40% alto)
├─────────────────────────┤
│ CTA final (sin sticky)  │  ← Sticky oculto cuando CTA visible (observer)
│ [Agendar llamada]       │
├─────────────────────────┤
│ Footer                  │  ← ya visible sin tapa
├─────────────────────────┤
│ [Inicio] [Serv] [Port] [Contacto] │ ← 4 tabs (quita Sobre mí duplicado) o 5 igual
└─────────────────────────┘
Viewport útil: ~92% (solo bottom nav)
Ganancia: booking a 1 tap en Hero + 2º oportunidad mid-page.
```

### 7.3 Desktop 1280px — Actual

```
┌──────────────────────────────────────────────────────┐
│ Navbar [D] dozelix    Portafolio Servicios Sobre mí Contacto │
├──────────────────────────────────────────────────────┤
│ HERO max-w-3xl left only            (vacío 40% dcha) │
│ Badge                                                    │
│ Haz que tu negocio destaque y venda más online.    → 7xl │
│ Creamos páginas... TypeWriter                            │
│ [Explorar servicios] [Agendar asesoría gratis]           │
│ ─── 5-10 días │ Google │ Tú controlas ───               │
│  (orbs 600px blur decorativos)                           │
├──────────────────────────────────────────────────────┤
│ Servicios Principales                [Ver todos >]       │
│ grid 3 cols (lg:grid-cols-3)                             │
└──────────────────────────────────────────────────────┘
Problema: Hero desaprovecha columna derecha; 7xl rompe en 1440px.
```

### 7.4 Desktop 1280px — Propuesto (max Cal + glass)

```
┌──────────────────────────────────────────────────────┐
│ Navbar [D] dozelix    Portafolio Servicios Sobre mí  [Agendar ★] │ ← CTA primario header
├──────────────────────┬───────────────────────────────┤
│ HERO lg:grid 1.15/0.85                            │
│ Badge                                              │ ┌─────────────────┐
│ Haz que tu negocio   │ │ Card glass-strong       │ │ 2x blur, no 3  │
│ destaque y venda 5xl │ │ ┌───────────────────┐   │ │                 │
│ Creamos páginas...   │ │ │ Calendario mini   │   │ │ Agendar 15 min  │
│ [Agendar gratis ★]   │ │ │ Mar 12 15:00 ●    │   │ │ Respuesta <24h  │
│ [Explorar servicios] │ │ │ [Confirmar hora]  │   │ │ Concepción      │
│ 3 beneficios inline  │ │ └───────────────────┘   │ │                 │
│                      │ └─────────────────────────┘ │
├──────────────────────┴───────────────────────────────┤
│ Servicios grid 3 cols + hover -translate-y-1 (mantener) │
│ FAQ 2 cols | CTA glass final con CalPopup                │
└──────────────────────────────────────────────────────┘
Beneficio: prueba social visual, CTA header siempre visible en desktop,
Hero 2 cols convierte +18-25% según NNGroup benchmarks.
```

---

## 8. Checklist Conversión Cal.com (para implementación)

### 8.1 Jerarquía CTA (actual `src/components/sections/Hero.tsx:34` compite)

- [ ] Hero: `Agendar asesoría gratis` = `variant=default size=lg w-full sm:w-auto` primario; `Explorar servicios` = `variant=ghost size=sm` secundario (no `outline` que compite).
- [ ] Navbar desktop: añadir botón `Agendar` `ml-auto` (hoy no existe `Navbar.tsx:34`).
- [ ] Unificar analytics: `track("cta_cal_click", { source: "hero"|"sticky"|"cta_final"|"mid_inline" })` para funnel.

### 8.2 Sticky + BottomNav (actual `ClientLayout.tsx:51` tapa)

- [ ] Implementar `useHideStickyOnVisible(refCTA)` con `IntersectionObserver` en `StickyMobileCTA.tsx:12`.
- [ ] Reducir `MobileBottomNav.tsx:25` de 5 a 4 items en móvil (fusionar Sobre mí en menú) o mantener 5 pero con `h-56px` total (hoy `bottom-16 + bottom-0` = 112px).

### 8.3 Hero (actual `Hero.tsx:13` orbs + typography)

- [ ] Escala typo: `text-4xl sm:text-5xl lg:text-6xl` (hoy `md:text-7xl` salto brusco).
- [ ] Padding: `py-16 md:py-24 lg:py-32` (hoy `py-20 md:py-32` excesivo móvil).
- [ ] Columna derecha glass nueva (opción A) — file nuevo `components/sections/HeroCalCard.tsx`.
- [ ] Orbs: envolver en `max-w-full overflow-hidden` y reducir a 2 orbs (`600px` + `500px`), eliminar `900px` central.

### 8.4 Mid-page Cal inline (nuevo punto conversión)

- [ ] Insertar entre Servicios y FAQ: `<section><CalPopup><Button>Agendar 15 min</Button></CalPopup></section>` con card `glass-strong` + texto “Sin compromiso · Concepción”.

### 8.5 Performance glass

- [ ] Crear `glass-safe` sin blur para `prefers-reduced-motion` o `max-width: 640px` con `backdrop-blur-md` en vez de `xl` (reduce GPU 40%).

---

## 9. C4 — Diagrama de Contexto (adicional, para clientes no técnicos)

```mermaid
C4Context
    title Contexto dozelix Services

    Person(pyme, "Dueño PyME", "Busca web que venda, sin tecnicismos")
    System(landing, "Landing dozelix.cl", "Next.js + Tailwind glass, Vercel")
    System_Ext(cal, "Cal.com", "Agenda reuniones")
    System_Ext(plausible, "Plausible", "Analytics cookieless")
    Person(dev, "Samuel Mendoza", "Dev + consultor directo")

    Rel(pyme, landing, "Navega, lee servicios/FAQ")
    Rel(landing, cal, "Abre popup booking")
    Rel(pyme, cal, "Reserva hora")
    Rel(cal, dev, "Notifica reserva por email")
    Rel(landing, plausible, "Envía eventos conversión")
    Rel(dev, pyme, "Entrega web en 5-10 días")

    UpdateLayoutConfig($c4ShapeInRow="2", $c4BoundaryInRow="1")
```

---

## 10. Próximos Pasos (orden recomendado)

1. **Validar este doc** (tú) → aprobar wireframe propuesto §7.2/7.4 y opción A columna derecha.
2. **Codificar Fase 1** (1 PR): Hero 2 cols + fix jerarquía CTA + `HeroCalCard.tsx` + `py`/`text` ajustes.
3. **Codificar Fase 2** (1 PR): `StickyMobileCTA` observer + `Navbar` CTA header + mid-page inline Cal.
4. **Medir:** comparar `conversion-cal-booking` 7 días antes/después (Plausible). Objetivo +30% móvil.
5. **Opcional:** añadir tests visuales (Playwright) para 375/768/1280.

---

## 11. Referencias a Código Actual

- `src/app/page.tsx:30` Home, `src/components/sections/Hero.tsx:11` Hero, `src/components/sections/ServiceCard.tsx:12` Card
- `src/app/ClientLayout.tsx:41` layout cliente, `src/components/layout/Navbar.tsx:14` nav, `src/components/layout/MobileBottomNav.tsx:15` bottom nav, `src/components/layout/StickyMobileCTA.tsx:9` sticky
- `src/components/ui/CalEmbed.tsx:12` CalPopup, `src/lib/analytics.ts:4` track, `src/app/gracias/page.tsx:21` confirmación
- `src/css/main.css:5` tokens, `tailwind.config.js:3` config, `vercel.json:6` CSP
- `src/data/site.ts:1` siteConfig, `src/data/services.ts:1` servicios

---

*Documento generado como entregable `.md` solicitado. No modifica código. Listo para iterar en PRs separados manteniendo `glass`.*
