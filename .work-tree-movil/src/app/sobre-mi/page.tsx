import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"
import { MapPin, Briefcase, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Sobre Mí | Desarrollador Web Pragmático en Chile",
  description:
    "Conoce a Samuel Mendoza (dozelix), desarrollador de páginas web y sistemas en Chile. Enfoque pragmático, sin agencias infladas y directo a la solución.",
  openGraph: {
    title: `Sobre Mí - Samuel Mendoza | ${siteConfig.name}`,
    description:
      "Desarrollador web pragmático en Chile. Conoce mi filosofía de trabajo directo sin intermediarios.",
    url: `${siteConfig.url}/sobre-mi`,
  },
  alternates: {
    canonical: `${siteConfig.url}/sobre-mi`,
  },
}

export default function SobreMi() {

  return (
    <section className="py-20 md:py-28 bg-background">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>Sobre Mí</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Desarrollo pragmático y directo al grano
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Sin intermediarios ni agencias infladas. Trabajas directamente con el desarrollador que construye tu solución.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 items-start">
          <div className="bg-card border border-border/80 p-8 sm:p-10 rounded-3xl shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Filosofía de trabajo</h2>
            <p className="text-base text-muted-foreground leading-relaxed">{siteConfig.bio}</p>
            <div className="space-y-3 pt-4 border-t border-border/60">
              <div className="flex items-center gap-3 text-sm text-foreground font-medium">
                <CheckCircle2 className="size-5 text-primary shrink-0" />
                <span>Código limpio, mantenible y de alto rendimiento</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground font-medium">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <span>Comunicación transparente y directa</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground font-medium">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <span>Enfoque absoluto en conversión y usabilidad</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/80 p-8 sm:p-10 rounded-3xl shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Información general</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-border/60">
                <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold block">Ubicación</span>
                  <p className="text-sm font-semibold text-foreground">{siteConfig.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-background border border-border/60">
                <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Briefcase className="size-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold block">Especialidad</span>
                  <p className="text-sm font-semibold text-foreground">{siteConfig.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
