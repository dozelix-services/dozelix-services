import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'

export function CTA() {
  return (
    <section className="border-t border-[#2d2d2d] bg-[#0a0a0a] py-20">
      <Container className="border border-[#2d2d2d] bg-[#111111] p-10 text-center">
        <h2 className="font-mono text-3xl font-semibold text-[#e8e8e8]">¿Listo para impulsar tu proyecto?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[#999999] font-mono">
          Construyamos una web que te ayude a convertir visitantes en clientes.
        </p>
        <div className="mt-8 flex justify-center">
          <Button>Contactar</Button>
        </div>
      </Container>
    </section>
  );
}
