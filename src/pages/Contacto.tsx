import { BaseLayout } from '../components/layout/BaseLayout';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export function Contacto() {
  return (
    <BaseLayout>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold text-slate-900">Contacto</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Escríbeme para hablar sobre tu proyecto y cómo podemos llevarlo adelante.
        </p>
        <div className="mt-8">
          <Button>Enviar mensaje</Button>
        </div>
      </Container>
    </BaseLayout>
  );
}
