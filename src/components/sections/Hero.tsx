import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'

export function Hero() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <Badge>Servicios web</Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Soluciones digitales claras, rápidas y escalables.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Diseño, desarrollo y acompañamiento para marcas que necesitan una web profesional y preparada para crecer.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button>Ver servicios</Button>
            <Button variant="secondary">Hablemos</Button>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Enfoque</p>
          <ul className="mt-4 space-y-3 text-slate-200">
            <li>• Estrategia y arquitectura de contenido</li>
            <li>• Desarrollo moderno con React y TypeScript</li>
            <li>• Optimización para SEO y rendimiento</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
