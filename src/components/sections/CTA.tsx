import { TrackingButton } from "@/components/ui/TrackingButton"
import { Container } from "@/components/ui/Container"
import { CalPopup } from "@/components/ui/CalEmbed"
import { Calendar, ArrowRight } from "lucide-react"

// Anti-SLOP: panel claro alineado a la izquierda, mismo fondo que el resto
// de la página (el bloque oscuro de tinta hacía ruido visual y se retiró,
// 2026-12-13). Sin orbes con glow ni titular de entusiasmo vacío: dice qué
// pasa después de agendar, como las condiciones de la marca personal.
export function CTA() {
  return (
    <section className="py-20">
      <Container>
        <div className="border border-border bg-card px-6 py-10 sm:px-10 sm:py-12 md:p-16">
          <div className="max-w-2xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-strong">
              Compra con precio cerrado
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Elige un servicio y agenda tu cotización
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Llamada de 30 minutos, sin compromiso. Sales con propuesta, plazo y precio cerrados. Pago por hitos: anticipo al iniciar y saldo contra entregas acordadas.
            </p>
            <div className="pt-2">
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
      </Container>
    </section>
  )
}
