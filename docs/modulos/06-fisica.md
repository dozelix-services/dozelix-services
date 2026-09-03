# 06 — Vista Física

> Dueño: despliegue, red y CI/CD.

```mermaid
graph TB
    subgraph Cliente["Cliente (Chrome/Safari)"]
        Browser[Browser<br/>Móvil/Desktop]
    end

    subgraph Vercel["Vercel Edge Network"]
        Edge[Edge CDN]
        ISR[Next.js SSG<br/>*.vercel.app + www.dozelix.cl]
        Headers[CSP, HSTS, X-Frame DENY]
        OG[OG Image<br/>opengraph-image.tsx]
    end

    subgraph Terceros["SaaS Externos"]
        CalSaaS[Cal.com<br/>embed-react]
        Plausible[Plausible.io<br/>cookieless + consentimiento]
        GitHub[github.com/dozelix]
        Email[contacto@dozelix.cl]
    end

    Browser -->|HTTPS GET /| Edge
    Edge --> ISR
    Browser -->|POST booking| CalSaaS
    CalSaaS -->|bookingSuccessful| Browser
    Browser -->|plausible event| Plausible
    Browser -->|mailto:| Email
```

## Detalle

- Proyecto `dozelix-services` (`prj_PwazpBC4RBH527MpbRG43KZq1ung`), Team `dozelix`. Producción: `web-services-orcin.vercel.app` → `www.dozelix.cl`.
- Build `pnpm build` (typecheck implícito). Sin Actions propias; deploy automático Vercel.
- Avisos Next 16 (no bloqueantes): convención `middleware` → `proxy`, Edge runtime deprecado. Migrar pronto.
