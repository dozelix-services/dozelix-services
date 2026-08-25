"use client"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/Container"
import { CalPopup } from "@/components/ui/CalEmbed"
import { track } from "@/lib/analytics"
import { Calendar, ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-transparent">
      <Container>
        <div className="relative overflow-hidden bg-card/40 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:bg-card/30 dark:border-white/10 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[60px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 backdrop-blur-md border border-primary/20 text-primary font-bold text-xs uppercase tracking-wider">
              Comienza hoy mismo
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              ¿Listo para llevar tu PyME al siguiente nivel?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Hablemos de tu proyecto sin compromiso. Diseñamos soluciones a la medida de tu negocio en Chile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <CalPopup>
                <Button size="lg" className="w-full sm:w-auto gap-2" onClick={() => track("cta_cal_click")}>
                  <Calendar className="size-4" />
                  Agendar llamada
                  <ArrowRight className="size-4" />
                </Button>
              </CalPopup>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
