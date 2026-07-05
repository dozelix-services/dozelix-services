import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { siteConfig } from '@/data/site'

export function SobreMi() {
  return (
    <section>
      <Container className="py-16 md:py-20">
        <SectionTitle>Sobre mí</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground font-mono leading-relaxed">{siteConfig.bio}</p>
          </div>
          <div>
            <div className="border-b border-border py-3">
              <span className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em]">Email</span>
              <p className="mt-1 text-sm text-foreground font-mono">{siteConfig.contactEmail}</p>
            </div>
            <div className="border-b border-border py-3">
              <span className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em]">Ubicación</span>
              <p className="mt-1 text-sm text-foreground font-mono">{siteConfig.location}</p>
            </div>
            <div className="border-b border-border py-3">
              <span className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em]">Rol</span>
              <p className="mt-1 text-sm text-foreground font-mono">{siteConfig.role}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center">
          <a
            href="/portafolio"
            className="inline-flex items-center justify-center border border-primary font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all h-8 gap-1.5 px-2.5 text-primary bg-transparent hover:bg-primary/10"
          >
            Ver portafolio personal →
          </a>
        </div>
      </Container>
    </section>
  )
}
