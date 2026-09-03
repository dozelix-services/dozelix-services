# 03 — Vista Lógica

> Dueño: componentes, props y dependencias entre páginas.

## Componentes

```mermaid
graph TB
    subgraph Layout["RootLayout app/layout.tsx"]
        RL[html lang=es + JetBrains Mono + themeScript anti-FOUC]
        RL --> CL[ClientLayout]
    end

    CL --> NB[Navbar<br/>sticky, marca texto, ThemeToggle]
    CL --> MBN[MobileBottomNav<br/>fixed bottom, 5 tabs, safe-area]
    CL --> SMC[StickyMobileCTA<br/>bottom var(--sticky-cta-bottom)]
    CL --> TT[ThemeToggle + lib/theme.ts]
    CL --> FT[Footer]
    CL --> CB[CookieBanner]
    CL --> AN[Analytics]

    CL --> Main[main #main-content]

    subgraph Home["Home app/page.tsx"]
        Main --> H[Hero]
        H --> HDecor[HeroDecor mock browser<br/>móvil + desktop]
        Main --> SG[Sección Servicios]
        SG --> SC[ServiceCard x6]
        SC --> CardUI[Card glass tokens]
        SC --> IconBox[IconBox icono unificado]
        Main --> FQ[FAQ]
        Main --> CTA[CTA]
    end

    H --> Badge[Badge]
    H --> Btn[Button cva: default/outline/secondary/ghost/destructive/link]
    H --> TW[TypeWriter]

    CTA --> CalPop[CalPopup ui/CalEmbed<br/>namespace=reunion]
    SMC --> CalPop
```

## Clases / props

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
    }

    class ServiceCard {
        +string title
        +string description
        +string example
        +Component icon?
        +string label = Enfoque Práctico
    }

    class services {
        +ServiceCard[6]
    }

    class Button {
        <<cva>>
        +variant: default|outline|secondary|ghost|destructive|link
        +size: default|xs|sm|lg|icon|icon-xs|icon-sm|icon-lg
    }

    class IconBox {
        +ReactNode children
        +string className?
    }

    class Theme {
        <<lib/theme.ts>>
        +THEME_STORAGE_KEY = dozelix:theme
        +applyTheme(theme, animate?)
        +writeTheme(theme)
    }

    class CalPopup {
        +string calLink = dozelix/reunion
        +ReactNode children
        +on bookingSuccessful -> /gracias
    }

    services "6" --> "1" ServiceCard : contiene
    ServiceCard --> CardUI : usa
    ServiceCard --> IconBox : usa
    CalPopup --> Button : envuelve
```

## Dependencias entre páginas

```mermaid
graph LR
    P_Home["/"] --> P_Serv["/servicios"]
    P_Home --> P_Cont["/contacto"]
    P_Serv --> P_Cont
    P_Port["/portafolio"] --> P_Cont
    P_Cont --> CalPop[CalPopup]
    CalPop --> P_Gracias["/gracias"]
    P_Home -. SEO .-> Sitemap["sitemap + robots + llms.txt"]
```

Legales `/privacidad` y `/terminos` cuelgan del Footer y del `CookieBanner`.
