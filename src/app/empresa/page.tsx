import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Empresa — Desarrollo web y software en Concepción",
  description:
    "Dozelix services es una empresa chilena de desarrollo web y software con sede en Concepción. Tienda de servicios: catálogo, cotización con precio cerrado y pago por hitos.",
  openGraph: {
    title: `Empresa | ${siteConfig.name}`,
    description:
      "Tienda de servicios de desarrollo web y software de Dozelix services, Concepción, Chile. Precio cerrado tras cotización, sin suscripciones.",
    url: `${siteConfig.url}/empresa`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Dozelix services — Empresa de desarrollo web en Concepción, Chile",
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
  { etiqueta: "Pago", valor: "Por hitos: anticipo al iniciar · saldo contra entregas acordadas" },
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
            Dozelix services es una sociedad por acciones chilena que vende servicios de desarrollo web y software. Eliges del catálogo, cotizas con precio cerrado y pagas por hitos contra entregas acordadas, sin suscripciones.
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

            {/* Mapa estático autogenerado (tiles OSM, marcador en el centro
                de Concepción): mismo activo reciclado en la página de
                Contacto. Sin embed externo — la CSP bloquea iframes fuera
                de Cal/Vercel y el mapa viaja con el repo. */}
            <figure className="overflow-hidden rounded-lg border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element -- imagen estática local autogenerada */}
              <img
                src="/mapa-concepcion.jpg"
                alt="Mapa de Concepción, Chile, con un marcador al centro de la ciudad"
                className="h-52 w-full object-cover dark:brightness-90 sm:h-56"
                loading="lazy"
                width={768}
                height={768}
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-background px-4 py-3 text-xs text-muted-foreground">
                <span>
                  {siteConfig.location} · Mapa ©{" "}
                  <a
                    href="https://www.openstreetmap.org/copyright"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-primary-strong"
                  >
                    colaboradores de OpenStreetMap
                  </a>
                </span>
                <a
                  href="https://www.openstreetmap.org/?mlat=-36.8201&mlon=-73.0443#map=13/-36.8201/-73.0443"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary-strong underline-offset-4 hover:underline"
                >
                  Abrir mapa interactivo
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  )
}
