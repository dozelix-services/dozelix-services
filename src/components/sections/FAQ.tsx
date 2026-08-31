import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { Reveal } from '@/components/ui/Reveal'
import { HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: '¿Cuánto tiempo toma desarrollar una página web o sistema?',
    answer: 'Una landing page o sitio corporativo suele estar listo entre 5 y 10 días hábiles. Proyectos más complejos o e-commerce varían entre 2 y 4 semanas, dependiendo de los requerimientos y entrega de contenidos.',
  },
  {
    question: '¿Cuáles son las formas de pago disponibles?',
    answer: 'Trabajamos con transferencia bancaria (pesos chilenos - CLP), tarjetas de crédito/débito y pasarelas integradas (Mercado Pago / WebPay). Por lo general se solicita un 50% al iniciar y 50% al finalizar el proyecto.',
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

export function FAQ() {
  return (
    <section className="relative py-20 md:py-28 bg-card/20 backdrop-blur-md dark:bg-card/10">
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
      <Container>
        <Reveal>
          <div className="max-w-2xl mb-12">
            <SectionTitle>Preguntas Frecuentes</SectionTitle>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl mt-2">
              Todo lo que necesitas saber
            </h2>
            <p className="text-base text-muted-foreground mt-3">
              Resolvemos tus dudas para que dar el salto digital con tu PyME en Chile sea un proceso simple y transparente.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 80}>
              <article
                className="bg-card/30 backdrop-blur-xl border border-border/40 p-8 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:border-primary/20 hover:bg-card/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between group dark:bg-card/20 dark:border-white/10 h-full"
              >
                <div>
                  <div className="size-10 rounded-2xl bg-primary/10 backdrop-blur-md border border-primary/15 text-primary flex items-center justify-center mb-5 font-bold group-hover:scale-110 transition-transform">
                    <HelpCircle className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
