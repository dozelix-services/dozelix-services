import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'
import { TypeWriter } from '@/components/ui/TypeWriter'

export function Hero() {
  return (
    <section className="bg-background">
      <Container className="py-20 md:py-32">
        <div className="space-y-6">
          <Badge>Servicios web</Badge>
          <h1 className="font-mono text-5xl font-bold tracking-tight sm:text-7xl text-foreground">
            Soluciones digitales claras, rápidas y escalables.
          </h1>
          <p className="max-w-xl text-base text-muted-foreground font-mono">
            <TypeWriter text="Diseño, desarrollo y acompañamiento para marcas que necesitan una web profesional y preparada para crecer." />
          </p>
          <div className="flex flex-wrap gap-3">
            <Button>Ver servicios</Button>
            <Button variant="outline">Hablemos</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
