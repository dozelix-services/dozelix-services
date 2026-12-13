import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Empresa — Desarrollo web y software en Concepción",
  description:
    "dozelix Services es una empresa chilena de desarrollo web y software con sede en Concepción. Tienda de servicios: catálogo, cotización con precio cerrado y pago 50/50.",
  openGraph: {
    title: `Empresa | ${siteConfig.name}`,
    description:
      "Tienda de servicios de desarrollo web y software de dozelix Services, Concepción, Chile. Precio cerrado tras cotización, sin suscripciones.",
    url: `${siteConfig.url}/empresa`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "dozelix Services — Empresa de desarrollo web en Concepción, Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Empresa | ${siteConfig.name}`,
    description: "Empresa chilena de desarrollo web y software. Catálogo de servicios con cotización y precio cerrado.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/empresa`,
  },
}

// Página de empresa (reemplaza a la antigua página personal, 2026-12-12):
// la web representa a la compañía que vende los servicios, no a una
// persona. La ruta antigua redirige aquí desde next.config.ts.
const principios = [
  "Código limpio, mantenible y de alto rendimiento",
  "Comunicación transparente y directa con la empresa",
  "Enfoque en conversión y usabilidad de cada entrega",
]

const datos = [
  { etiqueta: "Ubicación", valor: siteConfig.location },
  { etiqueta: "Servicios", valor: siteConfig.role },
  { etiqueta: "Formato", valor: "Tienda de servicios — cotización con precio cerrado" },
  { etiqueta: "Pago", valor: "50% al iniciar · 50% al entregar" },
]

export default function Empresa() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>La empresa</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Una tienda de servicios web, operada como empresa
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            dozelix Services es una sociedad por acciones chilena que vende servicios de desarrollo web y software. Eliges del catálogo, cotizas con precio cerrado y pagas 50% + 50%, sin suscripciones.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 items-start">
          <div className="border border-border bg-card p-8 sm:p-10 space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Cómo trabajamos</h2>
            <p className="text-base text-muted-foreground leading-relaxed">{siteConfig.bio}</p>
            <ul className="border-t border-border">
              {principios.map((principio) => (
                <li key={principio} className="list-row border-b border-border py-3 text-sm font-medium text-foreground">
                  {principio}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-border bg-card p-8 sm:p-10 space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Datos de la empresa</h2>
            <dl>
              {datos.map((dato) => (
                <div key={dato.etiqueta} className="list-row flex items-baseline justify-between gap-6 border-b border-border py-4 first:pt-0 last:border-b-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground shrink-0">
                    {dato.etiqueta}
                  </dt>
                  <dd className="text-right text-sm font-semibold text-foreground">{dato.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
