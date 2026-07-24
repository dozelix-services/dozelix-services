import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'
import { Link } from 'react-router-dom'

export function CTA() {
  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <Container className="border border-border bg-card p-6 md:p-10 text-center">
        <h2 className="font-mono text-xl sm:text-2xl md:text-3xl font-bold text-foreground">¿Listo para impulsar tu proyecto?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground font-mono font-bold">
          Construyamos una web que te ayude a convertir visitantes en clientes.
        </p>
        <div className="mt-8 flex justify-center">
          <Link to="/contacto" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto">Contactar</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
