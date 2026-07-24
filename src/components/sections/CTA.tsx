import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'
import { Link } from 'react-router-dom'
import { Calendar, MessageSquare, ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="relative overflow-hidden bg-card border border-border/80 rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-xl">
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-wider">
              Comienza hoy mismo
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              ¿Listo para llevar tu PyME al siguiente nivel?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Hablemos de tu proyecto sin compromiso. Diseñamos soluciones a la medida de tu negocio en Chile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/contacto" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Calendar className="size-4" />
                  Agendar llamada
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <a
                href="https://wa.me/56946620933"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                  <MessageSquare className="size-4 text-emerald-500" />
                  Escribir por WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
