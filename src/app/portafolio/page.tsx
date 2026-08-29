import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ProjectCard } from "@/components/sections/ProjectCard"
import { SkillsGrid } from "@/components/sections/SkillsGrid"
import { ProcessSection } from "@/components/sections/ProcessSection"
import { Button } from "@/components/ui/button"
import { proyectos } from "@/data/portfolio/proyectos"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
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

export default function Portafolio() {
  const destacados = proyectos.filter((p) => p.featured)

  return (
    <main>
      <section className="py-20 md:py-32 bg-transparent">
        <Container>
          <div className="max-w-3xl space-y-8">
            <SectionTitle>Portafolio</SectionTitle>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Proyectos que{" "}
              <span className="text-primary underline decoration-primary/40 decoration-wavy">
                resuelven problemas
              </span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Cada proyecto nace de una necesidad real. No se trata de agregar por agregar, sino
              de construir soluciones que funcionan.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28 bg-card/20 backdrop-blur-md border-y border-white/10 dark:bg-card/10">
        <Container>
          <SectionTitle>Proyectos Destacados</SectionTitle>

          <div className="grid gap-6 mt-8 md:grid-cols-2">
            {destacados.map((proyecto) => (
              <ProjectCard key={proyecto.slug} proyecto={proyecto} />
            ))}
          </div>
        </Container>
      </section>

      <SkillsGrid />
      <ProcessSection />

      <section className="py-20 md:py-28 bg-transparent">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <SectionTitle>Trabajemos Juntos</SectionTitle>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              ¿Tienes un problema similar? Hablemos y descubramos cómo puedo ayudarte a
              resolverlo.
            </p>
            <Link href="/contacto">
              <Button size="lg" className="gap-2 mx-auto">
                Contactarme
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}
