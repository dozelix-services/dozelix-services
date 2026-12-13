import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'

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

// Anti-SLOP: lista regleada numerada. Sin cajas con icono de interrogante
// repetidas ni divisores de gradiente.
// Hover-reveal (2026-12-13): lavado + barra de acento + desplazamiento leve.
export function FAQ() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-28">
      <Container>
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
              <p className="font-mono text-sm font-bold text-primary-strong">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="list-row-shift">
                <h3 className="text-lg font-bold text-foreground mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
