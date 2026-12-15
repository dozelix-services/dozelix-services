import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { services } from "@/data/services"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Servicios de Desarrollo Web y E-Commerce",
  description:
    "Explora nuestros servicios de creación de páginas web modernas, tiendas online E-Commerce, desarrollo a medida, pentesting y optimización SEO en Chile. Sin cuotas abusivas ni intermediarios.",
  openGraph: {
    title: `Servicios de Desarrollo Web y E-Commerce | ${siteConfig.name}`,
    description:
      "Explora nuestros servicios de creación de páginas web modernas, tiendas online E-Commerce y desarrollo a medida en Chile.",
    url: `${siteConfig.url}/servicios`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Servicios — Dozelix services en Concepción, Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Servicios de Desarrollo Web y E-Commerce | ${siteConfig.name}`,
    description: "Páginas web, e-commerce y sistemas a medida sin suscripciones abusivas en Chile.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/servicios`,
  },
}

export default function Servicios() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-3xl mb-10">
          <SectionTitle>Catálogo</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Servicios web listos para cotizar
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Cada servicio se compra con plazo y condiciones publicadas: entrega en días hábiles, pago por hitos (anticipo al iniciar y saldo contra entregas acordadas), sin suscripción mensual. El precio cerrado lo recibes tras una llamada de 30 minutos.
          </p>
        </div>

        <div className="border-b border-border mb-16">
          {services.map((s, idx) => (
            <ServiceCard
              key={s.title}
              title={s.title}
              description={s.description}
              example={s.example}
              index={idx + 1}
            />
          ))}
        </div>

        <div className="border border-border bg-card p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-strong">
            Fuera de catálogo
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-foreground">¿Necesitas algo a la medida?</h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Cuéntanos el problema y cotizamos un servicio nuevo con el mismo formato: alcance, plazo y precio por escrito antes de pagar.
          </p>
          <Link href="/contacto" className={cn(buttonVariants({ size: "lg", className: "mt-6 gap-2" }))}>
            Solicitar cotización
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
