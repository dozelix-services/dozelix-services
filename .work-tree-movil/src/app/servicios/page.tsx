import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { services } from "@/data/services"
import { Globe, ShoppingCart, Code2, Zap, CalendarCheck, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Servicios de Desarrollo Web y E-Commerce",
  description:
    "Explora nuestros servicios de creación de páginas web modernas, tiendas online E-Commerce, desarrollo a medida y optimización SEO en Chile. Sin cuotas abusivas ni intermediarios.",
  openGraph: {
    title: `Servicios de Desarrollo Web y E-Commerce | ${siteConfig.name}`,
    description:
      "Explora nuestros servicios de creación de páginas web modernas, tiendas online E-Commerce y desarrollo a medida en Chile.",
    url: `${siteConfig.url}/servicios`,
  },
  alternates: {
    canonical: `${siteConfig.url}/servicios`,
  },
}

const icons = [Globe, ShoppingCart, Code2, Zap, CalendarCheck]

export default function Servicios() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>Nuestros Servicios</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Soluciones web diseñadas para PyMEs exigentes
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Desarrollo web profesional sin rodeos. Te entregamos herramientas digitales rápidas, modernas y listas para generar resultados en Chile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {services.map((s, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <ServiceCard
                key={s.title}
                title={s.title}
                description={s.description}
                example={s.example}
                icon={Icon}
              />
            )
          })}
        </div>

        <div className="bg-card border border-border/80 p-8 sm:p-12 rounded-3xl text-center flex flex-col items-center justify-center gap-6 shadow-md">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">¿Necesitas un proyecto a la medida?</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            Cuéntanos qué tienes en mente y te entregamos una propuesta clara y sin compromisos.
          </p>
          <Link href="/contacto">
            <Button size="lg" className="gap-2">
              Solicitar cotización
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
