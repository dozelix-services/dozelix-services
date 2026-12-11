import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { Reveal } from "@/components/ui/Reveal"
import { services } from "@/data/services"
import { Globe, ShoppingCart, Code2, Zap, CalendarCheck, ShieldCheck, ArrowRight } from "lucide-react"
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
        alt: "Servicios — dozelix Services en Concepción, Chile",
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

const icons = [Globe, ShoppingCart, Code2, Zap, CalendarCheck, ShieldCheck]

export default function Servicios() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <Container>
        <Reveal>
          <div className="max-w-3xl mb-16">
            <SectionTitle>Nuestros Servicios</SectionTitle>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
              Soluciones web diseñadas para PyMEs exigentes
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
              Desarrollo web profesional sin rodeos. Te entregamos herramientas digitales rápidas, modernas y listas para generar resultados en Chile.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {services.map((s, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <Reveal key={s.title} delay={idx * 80}>
                <ServiceCard
                  title={s.title}
                  description={s.description}
                  example={s.example}
                  icon={Icon}
                />
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <div className="bg-card/80 border border-border/40 p-8 sm:p-12 rounded-3xl text-center flex flex-col items-center justify-center gap-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">¿Necesitas un proyecto a la medida?</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Cuéntanos qué tienes en mente y te entregamos una propuesta clara y sin compromisos.
            </p>
            <Link href="/contacto" className={cn(buttonVariants({ size: "lg", className: "gap-2" }))}>
              Solicitar cotización
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
