import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'
import { Globe, ShoppingCart, Code2, Zap, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const icons = [Globe, ShoppingCart, Code2, Zap]

export function Servicios() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>Nuestros Servicios</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Soluciones web diseñadas para PyMEs exigentes
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Desarrollo web profesional sin rodeos. Te entregamos herramientas digitales rápidas, modernas y listas para generar resultados en Chile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((s, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <div
                key={s.title}
                className="bg-card border border-border/80 p-8 sm:p-10 rounded-3xl shadow-sm hover:border-primary/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-sm">
                    <Icon className="size-7" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                </div>
                <div className="border-t border-border/60 pt-6 mt-4">
                  <span className="text-xs uppercase tracking-wider text-primary font-bold block mb-1">Enfoque práctico</span>
                  <p className="text-xs font-medium text-foreground">{s.example}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="bg-card border border-border/80 p-8 sm:p-12 rounded-3xl text-center flex flex-col items-center justify-center gap-6 shadow-md">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">¿Necesitas un proyecto a la medida?</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            Cuéntanos qué tienes en mente y te entregamos una propuesta clara y sin compromisos.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="gap-2">
              Solicitar cotización
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
