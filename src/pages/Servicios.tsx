import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'

export function Servicios() {
  return (
    <section>
      <Container className="py-12 md:py-20">
        <SectionTitle>Servicios & Proyectos</SectionTitle>
        <p className="text-sm text-muted-foreground font-mono mb-8 font-bold">
          Soluciones digitales claras, directas y sin rodeos, respaldadas por sistemas reales desarrollados a medida.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="border border-border p-6 bg-card flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-foreground font-mono">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground font-mono font-bold">{s.description}</p>
              </div>
              <div className="border-t border-border pt-4 mt-2">
                <span className="text-xs uppercase tracking-[0.2em] text-primary font-mono font-bold block mb-1">Caso aplicado</span>
                <p className="text-xs text-foreground font-mono font-bold">{s.example}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
