"use client"

import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/Container"
import { TypeWriter } from "@/components/ui/TypeWriter"
import Link from "next/link"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      <Container className="relative z-10">
        <div className="max-w-3xl space-y-8">
          <Badge>
            <Sparkles className="size-3.5 text-primary" />
            Desarrollo web & sistemas para PyMEs en Chile
          </Badge>

          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Haz que tu negocio destaque y <span className="text-primary underline decoration-primary/40 decoration-wavy">venda más online</span>.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground font-sans leading-relaxed">
            <TypeWriter text="Creamos páginas web profesionales, tiendas online y software a medida rápidos, modernos y adaptados a la realidad de tu PyME. Sin suscripciones abusivas ni dolores de cabeza." />
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link href="/servicios">
              <Button size="lg" className="gap-2 group">
                Explorar servicios
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" variant="outline" className="gap-2">
                Agendar asesoría gratis
              </Button>
            </Link>
          </div>

          <div className="pt-8 border-t border-border/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-muted-foreground">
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
      </Container>
    </section>
  )
}
