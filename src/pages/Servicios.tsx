import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'
import { caseStudies } from '@/data/caseStudies'

export function Servicios() {
  return (
    <section>
      <Container className="py-16 md:py-20 space-y-20">
        <div>
          <SectionTitle>Servicios</SectionTitle>
          <p className="text-sm text-muted-foreground font-mono mb-8 font-bold">
            Soluciones digitales claras, directas y sin rodeos para tu negocio.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="border border-border p-6 bg-card flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground font-mono">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground font-mono font-bold">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle>Trabajos y Ejemplos</SectionTitle>
          <p className="text-sm text-muted-foreground font-mono mb-8 font-bold">
            Algunos de los sistemas y herramientas que he desarrollado.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((c) => (
              <div key={c.title} className="border border-border p-6 bg-card">
                <h3 className="text-base font-bold text-foreground font-mono">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground font-mono font-bold">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
