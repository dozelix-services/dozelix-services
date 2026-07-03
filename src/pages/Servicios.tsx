import { BaseLayout } from '../components/layout/BaseLayout';
import { Container } from '../components/ui/Container';
import { ServiceCard } from '../components/sections/ServiceCard';

export function Servicios() {
  return (
    <BaseLayout>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold text-slate-900">Servicios</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <ServiceCard title="Diseño de marca" description="Identidad visual coherente y atractiva para tu negocio." />
          <ServiceCard title="Desarrollo web" description="Sitios rápidos, modernos y pensados para conversiones." />
        </div>
      </Container>
    </BaseLayout>
  );
}
