import { TrackingButton } from "@/components/ui/TrackingButton"
import { Container } from "@/components/ui/Container"
import { CalPopup } from "@/components/ui/CalEmbed"
import { Reveal } from "@/components/ui/Reveal"
import { Calendar, ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-transparent">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden bg-card/80 border border-border/50 rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
            <div className="absolute -top-24 -right-24 w-56 h-56 bg-primary/15 rounded-full blur-3xl pointer-events-none motion-safe:animate-pulse-glow max-sm:hidden" />
            <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none max-sm:hidden" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/15 border border-primary/20 text-primary-strong font-bold text-xs uppercase tracking-wider">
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
                  <TrackingButton event="cta_cal_click" size="lg" className="w-full sm:w-auto gap-2">
                    <Calendar className="size-4" />
                    Agendar llamada
                    <ArrowRight className="size-4" />
                  </TrackingButton>
                </CalPopup>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
