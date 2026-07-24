import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { siteConfig } from '@/data/site'
import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { Mail, MapPin, Code2, Globe, Calendar } from 'lucide-react'

export function Contacto() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: 'reunion' })
      cal('ui', {
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  const contactItems = [
    {
      icon: Mail,
      label: 'Enviar Correo',
      href: `mailto:${siteConfig.contactEmail}`,
      isLink: true,
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: siteConfig.location,
      isLink: false,
    },
    {
      icon: Code2,
      label: 'GitHub',
      href: `https://github.com/${siteConfig.socials.github}`,
      isLink: true,
    },
    {
      icon: Globe,
      label: 'Instagram',
      href: `https://instagram.com/${siteConfig.socials.instagram}`,
      isLink: true,
    },
  ]

  return (
    <section>
      <Container className="py-16 md:py-20">
        <SectionTitle>Contacto</SectionTitle>
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <p className="text-sm text-muted-foreground font-mono leading-relaxed font-bold">
              ¿Tienes un proyecto en mente? Hablemos por correo o agenda una llamada directamente en mi calendario.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all outline-none select-none h-8 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:opacity-85 font-bold"
              >
                Enviar mensaje
              </a>
              <button
                data-cal-namespace="reunion"
                data-cal-link="dozelix/reunion"
                data-cal-config='{"layout":"month_view"}'
                className="inline-flex shrink-0 items-center justify-center border border-border font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all outline-none select-none h-8 gap-1.5 px-2.5 bg-card text-foreground hover:border-primary font-bold"
              >
                <Calendar className="size-4 text-primary" />
                Agendar llamada
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon
              const Component = item.isLink ? 'a' : 'div'
              return (
                <Component
                  key={item.label}
                  href={item.href}
                  target={item.isLink ? '_blank' : undefined}
                  rel={item.isLink ? 'noopener noreferrer' : undefined}
                  className="border border-border p-6 hover:border-primary transition-colors bg-card flex flex-col items-center text-center justify-center gap-3 group"
                >
                  <div className="p-3 border border-border group-hover:border-primary transition-colors">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-foreground font-mono font-bold">{item.label}</p>
                    {item.value && (
                      <p className="mt-1 text-xs text-muted-foreground font-mono font-bold">{item.value}</p>
                    )}
                  </div>
                </Component>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
