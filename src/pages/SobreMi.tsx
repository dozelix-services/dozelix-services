import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { siteConfig } from '@/data/site'

export function SobreMi() {
  return (
    <section>
      <Container className="py-20">
        <SectionTitle>Sobre mí</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm text-[#999999] font-mono leading-relaxed">{siteConfig.bio}</p>
          </div>
          <div>
            <div className="border-b border-[#2d2d2d] py-3">
              <span className="text-xs text-[#999999] font-mono uppercase tracking-[0.2em]">Email</span>
              <p className="mt-1 text-sm text-[#e8e8e8] font-mono">{siteConfig.contactEmail}</p>
            </div>
            <div className="border-b border-[#2d2d2d] py-3">
              <span className="text-xs text-[#999999] font-mono uppercase tracking-[0.2em]">Ubicación</span>
              <p className="mt-1 text-sm text-[#e8e8e8] font-mono">{siteConfig.location}</p>
            </div>
            <div className="border-b border-[#2d2d2d] py-3">
              <span className="text-xs text-[#999999] font-mono uppercase tracking-[0.2em]">Rol</span>
              <p className="mt-1 text-sm text-[#e8e8e8] font-mono">{siteConfig.role}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
