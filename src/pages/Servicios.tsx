import { Container } from '@/components/ui/Container'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { services } from '@/data/services'

export function Servicios() {
  return (
    <Container className="py-16 md:py-20">
      <SectionTitle>Servicios</SectionTitle>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s) => (
          <ServiceCard key={s.title} title={s.title} description={s.description} />
        ))}
      </div>
    </Container>
  )
}
