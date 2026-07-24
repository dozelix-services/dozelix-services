import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/sections/SectionTitle'
import { siteConfig } from '@/data/site'
import { useEffect, useState } from 'react'
import { getCalApi } from '@calcom/embed-react'

// SVGs de alta resolución para cada plataforma
const icons = {
  email: (
    <svg className="size-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  location: (
    <svg className="size-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  github: (
    <svg className="size-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  instagram: (
    <svg className="size-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  calendar: (
    <svg className="size-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  ),
}

export function Contacto() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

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

  const toggleReveal = (key: string) => {
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const maskEmail = (email: string) => {
    const [name, domain] = email.split('@')
    return `${name.slice(0, 2)}••••••@${domain}`
  }

  const maskUser = (user: string) => {
    return `${user.slice(0, 2)}••••••`
  }

  const contactItems = [
    {
      key: 'email',
      icon: icons.email,
      label: 'Email',
      maskedValue: maskEmail(siteConfig.contactEmail),
      realValue: siteConfig.contactEmail,
      href: `mailto:${siteConfig.contactEmail}`,
    },
    {
      key: 'location',
      icon: icons.location,
      label: 'Ubicación',
      maskedValue: siteConfig.location,
      realValue: siteConfig.location,
    },
    {
      key: 'github',
      icon: icons.github,
      label: 'GitHub',
      maskedValue: maskUser(siteConfig.socials.github),
      realValue: siteConfig.socials.github,
      href: `https://github.com/${siteConfig.socials.github}`,
    },
    {
      key: 'instagram',
      icon: icons.instagram,
      label: 'Instagram',
      maskedValue: `@${maskUser(siteConfig.socials.instagram)}`,
      realValue: `@${siteConfig.socials.instagram}`,
      href: `https://instagram.com/${siteConfig.socials.instagram}`,
    },
  ]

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
                {icons.calendar}
                Agendar llamada
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => {
              const isRev = revealed[item.key]
              const displayVal = isRev ? item.realValue : item.maskedValue
              return (
                <div
                  key={item.key}
                  onClick={() => toggleReveal(item.key)}
                  className="border border-border p-5 hover:border-primary transition-colors bg-card cursor-pointer select-none"
                  title="Haz clic para revelar / ocultar"
                >
                  {item.icon}
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono font-bold">{item.label}</p>
                  <p className="mt-1 text-sm text-foreground font-mono truncate font-bold">
                    {displayVal}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-mono mt-1 block">
                    {isRev ? '(Ocultar)' : '(Click para ver)'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
