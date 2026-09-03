# 01 — Negocio (Canvas + Propuesta de Valor)

> Dueño: modelo de negocio. Fuente de segmentos, ingresos y métricas.

## Canvas

| Bloque | dozelix Services |
| :--- | :--- |
| **Segmentos** | PyMEs Chile: clínicas, constructoras, retail local, servicios profesionales, consultores (Concepción + RM). Con web obsoleta o sin web. E-commerce y sistemas con datos sensibles (pentesting). |
| **Propuesta de Valor** | Webs ultrarrápidas en **5-10 días hábiles**, SEO local día 1, panel autoadministrable **sin suscripciones abusivas**. Trato directo con el dev. Auditorías de seguridad (pentesting) para operar con confianza. |
| **Canales** | Landing SEO (`sitemap.ts`), Google local, Cal.com (`ui/CalEmbed.tsx`), GitHub/portafolio. WhatsApp flotante eliminado (código removido 2026-09). |
| **Relación Cliente** | Asesoría gratis Cal.com → diagnóstico → propuesta 50/50 CLP (transferencia/WebPay/Mercado Pago) → capacitación. |
| **Flujo Ingresos** | Proyecto único (landing 350-600k CLP, e-commerce 800k-1.5M estimado) + mantención/hosting opcional + upsell SEO + auditorías pentesting. |
| **Recursos Clave** | Código propio Next.js, Vercel, dominio `.cl`, Cal.com, Plausible cookieless (`lib/analytics.ts`). |
| **Actividades Clave** | 4 pasos `ProcessSection.tsx`: Análisis → Planificación → Desarrollo ágil → QA/Lanzamiento. |
| **Socios Clave** | Vercel, Cal.com, proveedores dominio/host, pasarelas pago. |
| **Estructura Costos** | Horas dev + Vercel + dominio + Cal.com Pro (si aplica). Costo marginal ~0 por lead. |
| **Métricas** | `cta_cal_click`, `cta_agendar_asesoria`, `conversion-cal-booking`, `conversion-gracias-view`. Pendiente: `{ source }` en eventos para funnel por origen. |

## Propuesta vs competencia

```
dozelix:    Velocidad (5-10d) + SEO local + Sin suscripción + Trato directo + Pentesting
Agencia:    30-45d + SEO extra + Mensualidad + Intermediarios
Freelance genérico: Variable + Sin SEO + Sin panel + Comunicación irregular
```
