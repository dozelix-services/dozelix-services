import { Hero } from '@/components/sections/Hero'
import { FAQ } from '@/components/sections/FAQ'
import { CTA } from '@/components/sections/CTA'
import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function Home() {
  return (
    <>
      <Hero />
      
      <section className="border-t border-border bg-card/50 py-16">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <SectionTitle>Servicios Principales</SectionTitle>
              <p className="text-sm text-muted-foreground font-mono font-bold mt-2">
                Soluciones digitales diseñadas para acelerar el crecimiento de tu negocio.
              </p>
            </div>
            <Link
              to="/servicios"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-mono font-bold text-primary hover:underline"
            >
              Ver todos los servicios <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="border border-border p-6 bg-card flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-foreground font-mono">{s.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground font-mono font-bold leading-relaxed">{s.description}</p>
                </div>
                <div className="border-t border-border pt-3">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-primary font-mono font-bold block mb-1">Enfoque</span>
                  <p className="text-[11px] text-foreground font-mono font-bold">{s.example}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FAQ />
      <CTA />
    </>
  )
}
