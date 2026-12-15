import Link from 'next/link'
import { Calendar, Clock, Send } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { CalPopup } from '@/components/ui/CalEmbed'
import { TrackingButton } from '@/components/ui/TrackingButton'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: '¿Cuánto tiempo toma desarrollar una página web o sistema?',
    answer: 'Una landing page o sitio corporativo suele estar listo entre 5 y 10 días hábiles. Proyectos más complejos o e-commerce varían entre 2 y 4 semanas, dependiendo de los requerimientos y entrega de contenidos.',
  },
  {
    question: '¿Cuáles son las formas de pago disponibles?',
    answer: 'Trabajamos con transferencia bancaria (pesos chilenos - CLP), tarjetas de crédito/débito y pasarelas integradas (Mercado Pago / WebPay). El pago se estructura por hitos acordados en la propuesta: un anticipo al iniciar y el saldo contra entregas verificables, hasta la publicación y entrega final.',
  },
  {
    question: '¿Tendré acceso para editar mi propia web o necesito programador?',
    answer: 'Entregamos las páginas con paneles autoadministrables sencillos si lo requieres, o bien realizamos actualizaciones directas. Te capacitamos para que tengas autonomía total sobre tu contenido.',
  },
  {
    question: '¿Incluyen hosting y dominio?',
    answer: 'Te asesoramos en la compra de tu dominio (.cl o .com) y configuramos el hosting de alta velocidad en Vercel o servidores optimizados, garantizando máxima seguridad (SSL) y rendimiento.',
  },
]

// Anti-SLOP: lista regleada numerada. Sin cajas con icono de interrogante
// repetidas ni divisores de gradiente.
// Hover-reveal (2026-12-13): lavado suave + borde primario + desplazamiento
// leve parejo. Derecha (2026-12-13): panel lateral con las dos salidas
// reales (agendar / formulario) en vez de dejar la columna vacía — los
// iconos viven en los botones, no son decoración suelta.
export function FAQ() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div className="min-w-0">
            <div className="max-w-2xl mb-12">
              <SectionTitle>Preguntas Frecuentes</SectionTitle>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl mt-2">
                Antes de comprar
              </h2>
              <p className="text-base text-muted-foreground mt-3">
                Plazos, pagos y autonomía sobre tu web: lo que todo cliente pregunta antes de cotizar.
              </p>
            </div>

            <div className="max-w-3xl">
              {faqs.map((faq, i) => (
                <article
                  key={faq.question}
                  className="list-row grid gap-2 border-t border-border py-7 last:border-b sm:grid-cols-[64px_1fr] sm:gap-6"
                >
                  <p className="list-row-shift font-mono text-sm font-bold text-primary-strong">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="list-row-shift">
                    <h3 className="text-lg font-bold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-lg border border-border bg-background p-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-bold text-foreground">¿No está tu duda?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Agenda una llamada de 30 minutos y sales con propuesta, plazo y precio cerrados — o cuéntanos tu proyecto por el formulario.
            </p>
            <div className="mt-5 space-y-3">
              {/* Móvil (<lg): el aside se apila sobre el CTA grande que sigue
                  en la home (<FAQ/><CTA/>), repetir Cal ahí duplicaba la
                  acción. Abajo de lg queda solo el formulario (y la nota);
                  en desktop el aside sticky conserva ambas salidas. */}
              <div className="hidden lg:block">
                <CalPopup>
                  <TrackingButton
                    event="cta_cal_click"
                    className="w-full gap-2"
                    aria-label="Agendar llamada de 30 minutos con Cal.com"
                  >
                    <Calendar className="size-4" aria-hidden="true" />
                    Agendar llamada
                  </TrackingButton>
                </CalPopup>
              </div>
              <Link
                href="/contacto"
                className={cn(buttonVariants({ variant: "outline", className: "w-full gap-2" }))}
              >
                <Send className="size-4" aria-hidden="true" />
                Ir al formulario de cotización
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <Clock className="size-4 shrink-0 text-primary-strong" aria-hidden="true" />
              Respondemos en menos de 24 horas hábiles, sin compromiso.
            </p>
          </aside>
        </div>
      </Container>
    </section>
  )
}
