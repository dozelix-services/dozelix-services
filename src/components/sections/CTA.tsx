import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/Container'

export function CTA() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20">
      <Container className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <h2 className="text-3xl font-semibold text-slate-900">¿Listo para impulsar tu proyecto?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Construyamos una web que te ayude a convertir visitantes en clientes.
        </p>
        <div className="mt-8 flex justify-center">
          <Button>Contactar</Button>
        </div>
      </Container>
    </section>
  );
}
