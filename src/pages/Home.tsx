import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Hero } from '@/components/sections/Hero'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { CaseStudyPreview } from '@/components/sections/CaseStudyPreview'
import { CTA } from '@/components/sections/CTA'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'
import { caseStudies } from '@/data/caseStudies'

export function Home() {
  return (
    <>
      <Hero />
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionTitle>Servicios</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            {services.slice(0, 2).map((s) => (
              <ServiceCard key={s.title} title={s.title} description={s.description} />
            ))}
          </div>
          <div className="mt-6">
            <Link to="/servicios" className="font-mono text-xs uppercase tracking-[0.2em] text-primary hover:underline">
              Ver todos →
            </Link>
          </div>
        </Container>
      </section>
      <section className="border-t border-border bg-background py-16 md:py-20">
        <Container>
          <SectionTitle>Casos de estudio</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.slice(0, 2).map((c) => (
              <CaseStudyPreview key={c.title} title={c.title} summary={c.summary} />
            ))}
          </div>
          <div className="mt-6">
            <Link to="/casos" className="font-mono text-xs uppercase tracking-[0.2em] text-primary hover:underline">
              Ver todos →
            </Link>
          </div>
        </Container>
      </section>
      <CTA />
    </>
  )
}
