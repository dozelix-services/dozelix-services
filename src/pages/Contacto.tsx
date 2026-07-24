import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { Mail, MapPin, Code2, Instagram, Calendar } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'

const contactItems = [
  { icon: Mail, label: 'Email', value: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}` },
  { icon: MapPin, label: 'Ubicación', value: siteConfig.location },
  { icon: Code2, label: 'GitHub', value: siteConfig.socials.github, href: `https://github.com/${siteConfig.socials.github}` },
  { icon: Instagram, label: 'Instagram', value: `@${siteConfig.socials.instagram}`, href: `https://instagram.com/${siteConfig.socials.instagram}` },
]

export function Contacto() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: 'reunion' })
      cal('ui', {
        styles: { branding: { brandColor: '#00ff41' } },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  return (
    <section>
      <Container className="py-16 md:py-20">
        <SectionTitle>Contacto</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <p className="text-sm text-muted-foreground font-mono leading-relaxed">
              ¿Tienes un proyecto en mente? Hablemos por correo o agenda una llamada directamente en mi calendario.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all outline-none select-none h-8 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:opacity-85"
              >
                Enviar mensaje
              </a>
              <button
                data-cal-namespace="reunion"
                data-cal-link="dozelix/reunion"
                data-cal-config='{"layout":"month_view"}'
                className="inline-flex shrink-0 items-center justify-center border border-border font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all outline-none select-none h-8 gap-1.5 px-2.5 bg-card text-foreground hover:border-primary"
              >
                <Calendar className="size-3.5 text-primary" />
                Agendar llamada
              </button>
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
                  className="border border-border p-5 hover:border-primary transition-colors bg-card"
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
