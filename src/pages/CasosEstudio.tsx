import { BaseLayout } from '../components/layout/BaseLayout';
import { Container } from '../components/ui/Container';
import { CaseStudyPreview } from '../components/sections/CaseStudyPreview';

export function CasosEstudio() {
  return (
    <BaseLayout>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold text-slate-900">Casos de estudio</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <CaseStudyPreview title="E-commerce premium" summary="Aumento del 38% en conversiones tras una nueva experiencia de compra." />
          <CaseStudyPreview title="Landing para servicio" summary="Rediseño enfocado en generación de leads y mejor posicionamiento." />
        </div>
      </Container>
    </BaseLayout>
  );
}
