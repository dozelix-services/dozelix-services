import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'
import { TypeWriter } from '@/components/ui/TypeWriter'
import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section className="bg-background">
      <Container className="py-16 md:py-32">
        <div className="space-y-6">
          <Badge>Servicios web</Badge>
          <h1 className="font-mono text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl text-foreground">
            Soluciones digitales claras, rápidas y escalables.
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-muted-foreground font-mono font-bold">
            <TypeWriter text="Diseño, desarrollo y acompañamiento para marcas que necesitan una web profesional y preparada para crecer." />
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link to="/servicios" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto">Ver servicios</Button>
            </Link>
            <Link to="/contacto" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">Hablemos</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
