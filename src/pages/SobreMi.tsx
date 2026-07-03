import { BaseLayout } from '../components/layout/BaseLayout';
import { Container } from '../components/ui/Container';

export function SobreMi() {
  return (
    <BaseLayout>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold text-slate-900">Sobre mí</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Soy un profesional dedicado a crear webs claras, funcionales y con enfoque comercial. Ayudo a marcas a comunicar mejor su valor.
        </p>
      </Container>
    </BaseLayout>
  );
}
