"use client"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/Container"
import { TypeWriter } from "@/components/ui/TypeWriter"
import { HeroDecor } from "@/components/sections/HeroDecor"
import { track } from "@/lib/analytics"
import Link from "next/link"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent py-16 md:py-24 lg:py-28">
      {/* Orbs: aislados en contenedor overflow-hidden para evitar CLS 0.303 — ver CHANGELOG 1.2.0 */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-primary/15 rounded-full blur-[60px] motion-safe:animate-pulse-glow max-sm:blur-[40px] max-sm:opacity-60" />
        <div className="absolute top-1/3 left-[-5%] w-[320px] h-[320px] bg-primary/10 rounded-full blur-[50px] max-sm:hidden" />
      </div>

      <Container className="relative z-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 items-center max-w-full overflow-hidden">
        <div className="max-w-2xl space-y-8">
          <Badge>
            <Sparkles className="size-3.5 text-primary" />
            Desarrollo web & sistemas para PyMEs en Chile
          </Badge>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Haz que tu negocio destaque y <span className="text-primary">venda más online</span>.
            </h1>

          <p className="max-w-2xl min-h-[4.2rem] sm:min-h-[3.6rem] text-base sm:text-lg text-muted-foreground font-sans leading-relaxed">
            <TypeWriter text="Creamos páginas web profesionales, tiendas online y software a medida rápidos, modernos y adaptados a la realidad de tu PyME. Sin suscripciones abusivas ni dolores de cabeza." />
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 min-h-[56px]">
            <Link href="/contacto" onClick={() => track("cta_agendar_asesoria")}>
              <Button size="lg" className="gap-2 group shadow-md shadow-primary/20 w-full sm:w-auto justify-center">
                Agendar asesoría gratis
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/servicios" onClick={() => track("cta_explorar_servicios")}>
              <Button size="lg" variant="ghost" className="gap-2 w-full sm:w-auto justify-center text-sm">
                Explorar servicios
                <ArrowRight className="size-4 opacity-60" />
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground -mt-2">Respuesta en &lt;24h hábiles · Sin compromiso</p>

          <div className="pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-muted-foreground">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <span><strong className="text-foreground">5-10 días hábiles</strong> — Resultados rápidos sin meses de espera</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <span><strong className="text-foreground">Aparece en Google Chile</strong> — SEO local incluido desde el día 1</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <span><strong className="text-foreground">Tú controlas todo</strong> — Panel simple, sin depender de un programador</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex justify-center items-center">
          <HeroDecor />
        </div>
      </Container>
      <div id="hero-sentinel" aria-hidden="true" className="h-px" />
    </section>
  )
}
