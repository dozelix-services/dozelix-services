import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'

export function CTA() {
  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <Container className="border border-border bg-card p-6 md:p-10 text-center">
        <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground">¿Listo para impulsar tu proyecto?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground font-mono">
          Construyamos una web que te ayude a convertir visitantes en clientes.
        </p>
        <div className="mt-8 flex justify-center">
          <Button>Contactar</Button>
        </div>
      </Container>
    </section>
  );
}
