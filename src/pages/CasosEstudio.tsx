import { Container } from '@/components/ui/Container'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { caseStudies } from '@/data/caseStudies'

export function CasosEstudio() {
  return (
    <Container className="py-16 md:py-20">
      <SectionTitle>Casos de estudio</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((c) => (
          <ServiceCard key={c.title} title={c.title} description={c.description} />
        ))}
      </div>
    </Container>
  )
}
