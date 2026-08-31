import type { Metadata } from "next"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { Reveal } from "@/components/ui/Reveal"
import { siteConfig } from "@/data/site"
import { MapPin, Briefcase, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Sobre Mí — Desarrollo Pragmático en Concepción",
  description:
    "Conoce a Samuel Mendoza, desarrollador de páginas web y sistemas en Concepción, Chile. Filosofía pragmática, código limpio y enfoque en conversión para PyMEs.",
  openGraph: {
    title: `Sobre Mí | ${siteConfig.name}`,
    description:
      "Desarrollo pragmático y directo al grano para PyMEs en Concepción, Chile. Sin intermediarios.",
    url: `${siteConfig.url}/sobre-mi`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Sobre Mí — Samuel Mendoza, dozelix Services en Concepción",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Sobre Mí | ${siteConfig.name}`,
    description: "Desarrollo pragmático directo con el dev — sin agencias infladas.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/sobre-mi`,
  },
}

export default function SobreMi() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <Container>
        <Reveal>
          <div className="max-w-3xl mb-16">
            <SectionTitle>Sobre Mí</SectionTitle>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
              Desarrollo pragmático y directo al grano
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
              Sin intermediarios ni agencias infladas. Trabajas directamente con el desarrollador que construye tu solución.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-2 items-start">
          <Reveal delay={80}>
            <div className="bg-card/40 backdrop-blur-xl border border-border/40 p-8 sm:p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] space-y-6 dark:bg-card/30 dark:border-white/10">
              <h2 className="text-2xl font-bold text-foreground">Filosofía de trabajo</h2>
              <p className="text-base text-muted-foreground leading-relaxed">{siteConfig.bio}</p>
              <div className="space-y-3 pt-4 border-t border-border/20">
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
          </Reveal>

          <Reveal delay={160}>
            <div className="bg-card/40 backdrop-blur-xl border border-border/40 p-8 sm:p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] space-y-6 dark:bg-card/30 dark:border-white/10">
              <h2 className="text-2xl font-bold text-foreground">Información general</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-card/30 backdrop-blur-md border border-border/20">
                  <div className="size-10 rounded-xl bg-primary/10 backdrop-blur-md border border-primary/15 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold block">Ubicación</span>
                    <p className="text-sm font-semibold text-foreground">{siteConfig.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-card/30 backdrop-blur-md border border-border/20">
                  <div className="size-10 rounded-xl bg-primary/10 backdrop-blur-md border border-primary/15 text-primary flex items-center justify-center shrink-0">
                    <Briefcase className="size-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold block">Especialidad</span>
                    <p className="text-sm font-semibold text-foreground">{siteConfig.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
