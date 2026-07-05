# Diavel Services — Plan Integral

## Stack Tecnológico

- **Frontend**: React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Deploy**: Vercel (plan Hobby, 100 GB transferencia/mes)
- **Dominio actual**: `diavel.vercel.app`
- **Dominio futuro**: `diavel.dev` o `diavel.com` (Namecheap recomendado)
- **Formularios**: EmailJS (hasta 200/mes, sin backend)
- **Agendamiento**: Cal.com (`@calcom/embed-react`) o Calendly
- **Pagos (a futuro)**: Mercado Pago (Checkout Bricks) > Flow.cl > Webpay Plus

## Arquitectura (Opción A — recomendada hoy)

Solo frontend. Sin backend hasta que haya leads constantes.

```mermaid
graph TD
    A[diavel-web] --> B[public/]
    A --> C[src/]
    A --> D[.env.example]
    A --> E[index.html]
    A --> F[package.json]
    A --> G[vite.config.js]
    C --> H[assets/]
    H --> I[images/]
    C --> J[components/]
    J --> K[layout/]
    K --> L["Navbar, Footer"]
    J --> M[ui/]
    M --> N["Button, Badge, Card"]
    J --> O[sections/]
    O --> P["Hero, Services, CTA"]
    C --> Q[pages/]
    Q --> R["Home, Servicios, CasosEstudio, SobreMi, Contacto"]
    C --> S[lib/]
    S --> T["utilidades"]
    C --> U[styles/]
    U --> V[index.css]
    C --> W[App.jsx]
    C --> X[main.jsx]
```

## Estructura del Sitio (Rutas)

Hero → Servicios (3) → Case Studies (ALTAGAMA, EduPlatform) → Diferenciales → Contacto

## Posicionamiento de Marca

- **Headline**: "Desarrollo web pragmático para PyMEs. Funcional, seguro, presupuesto real."
- **Subtítulo**: "Analista Programador acreditado por INACAP. Ya validado en producción."
- **Rol**: Analista Programador | Pragmático | Validado en producción

## Servicios

| Servicio | Plazo | Precio |
| --- | --- | --- |
| Prototipado rápido | 3–7 días | 300–800 USD |
| Desarrollo web funcional | 3–6 semanas | 3k–5k USD |
| Modernización de sistemas | 6–12 semanas | 8k–15k USD |

## Roadmap

- **Mes 1**: Posicionamiento + web
- **Mes 2**: Validación local (outreach)
- **Mes 3**: Escala (plataformas + referrals)

## Decisiones Clave de Infraestructura

1. **Vercel > GitHub Pages**: Las SPAs con React Router necesitan rewrites. Vercel lo maneja nativo; GitHub Pages da error 404 en recargas de ruta.
2. **`diavel.vercel.app` > `diavel.is-a.dev`**: `.app` genera más confianza en clientes no técnicos. Vercel ofrece SSL automático, escalabilidad a serverless y transición comercial segura.
3. **Sin backend al inicio**: EmailJS basta. Cuando se necesite CRM/auth/dashboard, se agregan Vercel Serverless Functions con Hono.

## Serverless (a futuro)

```json
// vercel.json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "/api/index.ts" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Usar Hono + Vercel Edge/Serverless. Variable `NODEJS_HELPERS=0` requerida.

## SEO — Evitar contenido duplicado

```json
{
  "redirects": [
    { "source": "/:path*", "destination": "https://www.diavel.dev/:path*", "permanent": true }
  ]
}
```

Agregar `<link rel="canonical" href="https://diavel.dev/">` y `X-Robots-Tag: noindex` en el subdominio de Vercel.

## Mercado (Upwork)

- **Electron**: 150–350 ofertas activas, competencia baja-media
- **MERN (React + MongoDB)**: Junior 20–35 USD/h, Mid 35–60 USD/h, Senior 60–100+ USD/h
- **Media estimada**: 45–55 USD/h

## Tributación (Chile — Segunda Categoría)

- **RUT para clientes extranjeros**: 44.444.446-0
- **Opción B**: El emisor se hace cargo de la retención
- **Tasa 2026**: 15.25% (PPM, Código 152 en F29, Línea 76)
- **Moneda**: Siempre en CLP. Usar Dólar Observado del Banco Central del día de percepción en la pasarela (Wise/Stripe)
- **Gasto presunto**: 30% automático, tope 15 UTA (~$12.5M CLP año tributario 2026)
- **Límite 50 UTA**: Al superarlo, evaluar constituir Sociedad de Profesionales
- **Vencimiento F29**: Día 20 del mes siguiente (online) o día 12 (presencial)
- **Documentación requerida**: Contrato en USD, cartola Wise/Stripe, Dólar Observado, comprobante de remesa, hoja de conciliación cambiaria

## Guía Rápida (2–3 semanas, 2–4 hrs/día)

1. Setup inicial (Vite + React, Git, Tailwind, estructura)
2. Componentes base (Navbar, Hero, ServiceCard, Footer)
3. Páginas principales (Home, Servicios, Casos, Sobre mí, Contacto)
4. Integración EmailJS
5. Pulido + deploy (Vercel) + dominio

## Codespace + Flujo Plan

`.devcontainer/devcontainer.json` listo para GitHub Codespaces:
- Imagen `typescript-node:22`, Node 22, npm, pnpm
- Puerto 5173 (Vite) reenviado automáticamente
- Post-create: `npm install`

### Flujo de trabajo

1. Dices el objetivo del día (1 frase)
2. La IA genera checklist numerado
3. Apruebas el plan
4. Ejecuta paso a paso
5. Resumen + siguiente paso

Config: `.opencode/command/plan.md` + `default_agent: "plan"` en `opencode.json`

## Templates Recomendados

| Plantilla | Uso |
| --- | --- |
| `leoMirandaa/shadcn-landing-page` | Landing page servicios generales |
| `foxandhenllc/foxhen-local-service-site-builder` | SEO local, presupuestos |
| `turaling/vscode-portfolio` | Perfil técnico (VS Code UI) |
| `aluzed/vite-react-ts-supabase` | Plataforma con tickets/autenticación |
| `silicondeck/shadcn-dashboard-landing-template` | Portal corporativo + dashboard |
