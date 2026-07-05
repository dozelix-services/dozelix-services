import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/button'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { Mail, MapPin, Code2, Globe } from 'lucide-react'
import { siteConfig } from '@/data/site'

const contactItems = [
  { icon: Mail, label: 'Email', value: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}` },
  { icon: MapPin, label: 'Ubicación', value: siteConfig.location },
  { icon: Code2, label: 'GitHub', value: siteConfig.socials.github, href: `https://github.com/${siteConfig.socials.github}` },
  { icon: Globe, label: 'LinkedIn', value: siteConfig.socials.linkedin, href: `https://linkedin.com/in/${siteConfig.socials.linkedin}` },
]

export function Contacto() {
  return (
    <section>
      <Container className="py-16 md:py-20">
        <SectionTitle>Contacto</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <p className="text-sm text-muted-foreground font-mono leading-relaxed">
              ¿Tenés un proyecto en mente? Hablemos y veamos cómo puedo ayudarte a llevarlo adelante.
            </p>
            <div className="mt-6">
              <a href={`mailto:${siteConfig.contactEmail}`}>
                <Button>Enviar mensaje</Button>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon
              const Component = item.href ? 'a' : 'div'
              return (
                <Component
                  key={item.label}
                  href={item.href}
                  target={item.href ? '_blank' : undefined}
                  rel={item.href ? 'noopener noreferrer' : undefined}
                  className="border border-border p-5 hover:border-primary transition-colors"
                >
                  <Icon className="size-5 text-primary" />
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono">{item.label}</p>
                  <p className="mt-1 text-sm text-foreground font-mono truncate">{item.value}</p>
                </Component>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
