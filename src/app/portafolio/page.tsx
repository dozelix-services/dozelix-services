import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { SkillsGrid } from "@/components/sections/SkillsGrid"
import { ProcessSection } from "@/components/sections/ProcessSection"
import { ProjectGrid } from "@/components/portfolio/ProjectGrid"
import { proyectos } from "@/data/portfolio/proyectos"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Portafolio de Proyectos y Casos de Éxito",
  description:
    "Descubre los proyectos, páginas web, tiendas online y sistemas digitales desarrollados por dozelix Services en Chile. Soluciones reales de código limpio y pragmático.",
  openGraph: {
    title: `Portafolio de Proyectos | ${siteConfig.name}`,
    description:
      "Descubre los proyectos y sistemas digitales construidos por dozelix Services en Chile.",
    url: `${siteConfig.url}/portafolio`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Portafolio — Proyectos dozelix Services en Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Portafolio | ${siteConfig.name}`,
    description: "Proyectos reales: landing, e-commerce y sistemas a medida.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/portafolio`,
  },
}

const stats = [
  { value: proyectos.length, label: "Proyectos" },
  { value: proyectos.filter((p) => p.status === "ACTIVE").length, label: "En producción" },
  { value: new Set(proyectos.map((p) => p.category)).size, label: "Categorías" },
]

export default function Portafolio() {
  return (
    <>
      <section className="py-20 md:py-32">
        <Container>
          <div className="max-w-3xl space-y-8">
            <SectionTitle>Portafolio</SectionTitle>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Proyectos que <span className="text-primary-strong">resuelven problemas</span>
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Cada proyecto nace de una necesidad real. No se trata de agregar por agregar, sino
              de construir soluciones que funcionan y se sostienen en el tiempo.
            </p>

            <dl className="grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border bg-card px-4 py-3 transition-colors duration-150 hover:border-primary-strong"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-bold tabular-nums text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-card py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionTitle>Proyectos</SectionTitle>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Los destacados aparecen primero. Filtra por tipo de solución para ver solo lo que
                te interesa.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <ProjectGrid proyectos={proyectos} />
          </div>
        </Container>
      </section>

      <SkillsGrid />
      <ProcessSection />

      <section className="bg-transparent py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-center">
            <SectionTitle>Trabajemos Juntos</SectionTitle>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              ¿Tienes un problema similar? Hablemos y descubramos cómo podemos ayudarte a
              resolverlo.
            </p>
            <Link href="/contacto" className={cn(buttonVariants({ size: "lg", className: "mx-auto gap-2" }))}>
              Contactarme
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
