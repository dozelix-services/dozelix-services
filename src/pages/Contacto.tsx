import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { siteConfig } from '@/data/site'
import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { Mail, Calendar, MessageSquare, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

import mailIcon from '@/assets/icons/mail.svg'
import mapPinIcon from '@/assets/icons/map-pin.svg'
import githubIcon from '@/assets/icons/github.svg'
import instagramIcon from '@/assets/icons/instagram.svg'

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
      label: 'Correo Electrónico',
      value: 'Enviar mensaje directo',
      href: `mailto:${siteConfig.contactEmail}`,
      isLink: true,
      iconSrc: mailIcon,
    },
    {
      label: 'Ubicación',
      value: siteConfig.location,
      isLink: false,
      iconSrc: mapPinIcon,
    },
    {
      label: 'GitHub',
      value: 'Ver repositorios y proyectos',
      href: `https://github.com/${siteConfig.socials.github}`,
      isLink: true,
      iconSrc: githubIcon,
    },
    {
      label: 'Instagram',
      value: 'Síguenos en redes',
      href: `https://instagram.com/${siteConfig.socials.instagram}`,
      isLink: true,
      iconSrc: instagramIcon,
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-background">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>Contacto Directo</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Hablemos de tu próximo proyecto
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Sin formularios complejos ni esperas eternas. Escríbenos, agenda una llamada o contáctanos por WhatsApp.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-start mb-16">
          <div className="bg-card border border-border/80 p-8 sm:p-10 rounded-3xl shadow-sm space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Canales oficiales</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Elige el medio que te resulte más cómodo. Respondemos con rapidez a todas las consultas de PyMEs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Mail className="size-4" />
                  Enviar correo
                  <ArrowRight className="size-4" />
                </Button>
              </a>
              <button
                data-cal-namespace="reunion"
                data-cal-link="dozelix/reunion"
                data-cal-config='{"layout":"month_view"}'
                className="w-full sm:w-auto"
              >
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                  <Calendar className="size-4 text-primary" />
                  Agendar llamada
                </Button>
              </button>
            </div>

            <div className="pt-6 border-t border-border/60">
              <a
                href="https://wa.me/56946620933"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-primary/10 border border-primary/30 hover:bg-primary/15 transition-colors group"
              >
                <div className="size-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="size-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-primary font-bold block">WhatsApp directo</span>
                  <p className="text-sm font-bold text-foreground group-hover:underline">Iniciar chat inmediato</p>
                </div>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => {
              const Component = item.isLink ? 'a' : 'div'
              return (
                <Component
                  key={item.label}
                  href={item.href}
                  target={item.isLink ? '_blank' : undefined}
                  rel={item.isLink ? 'noopener noreferrer' : undefined}
                  className="bg-card border border-border/80 p-6 rounded-3xl hover:border-primary/60 transition-all duration-300 flex flex-col items-center text-center justify-center gap-4 group shadow-sm hover:-translate-y-1"
                >
                  <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-sm p-2.5">
                    <img src={item.iconSrc} alt={item.label} className="size-full object-contain filter brightness-90 group-hover:brightness-200 transition-all" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-1">{item.label}</h4>
                    {item.value && (
                      <p className="text-xs font-medium text-muted-foreground">{item.value}</p>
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
