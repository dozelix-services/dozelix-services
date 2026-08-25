"use client"

import Image from "next/image"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { CalPopup } from "@/components/ui/CalEmbed"
import { siteConfig } from "@/data/site"
import { track } from "@/lib/analytics"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const mailIcon = "/icons/mail.svg"
const mapPinIcon = "/icons/map-pin.svg"
const githubIcon = "/icons/github.svg"

export function ContactoClient() {
  const contactItems = [
    {
      label: "Correo Electrónico",
      value: "Enviar mensaje directo",
      href: `mailto:${siteConfig.contactEmail}`,
      isLink: true,
      iconSrc: mailIcon,
    },
    {
      label: "Ubicación",
      value: siteConfig.location,
      isLink: false,
      iconSrc: mapPinIcon,
    },
    {
      label: "GitHub",
      value: "Ver repositorios y proyectos",
      href: `https://github.com/${siteConfig.socials.github}`,
      isLink: true,
      iconSrc: githubIcon,
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-transparent">
      <Container>
        <div className="max-w-3xl mb-16">
          <SectionTitle>Contacto Directo</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Hablemos de tu próximo proyecto
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            Sin formularios complejos ni esperas eternas. Agenda una llamada o escríbenos directamente.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="bg-card/40 backdrop-blur-xl border border-white/15 p-8 sm:p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] space-y-8 dark:bg-card/30 dark:border-white/10">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Canales oficiales</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Elige el medio que te resulte más cómodo. Respondemos con rapidez a todas las consultas de PyMEs.
              </p>
            </div>

            <CalPopup>
              <Button size="lg" className="w-full sm:w-auto gap-2" onClick={() => track("cta_cal_click")}>
                <Calendar className="size-4" />
                Agendar reunión
              </Button>
            </CalPopup>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => {
              const Component = item.isLink ? "a" : "div"
              return (
                <Component
                  key={item.label}
                  href={item.href}
                  target={item.isLink ? "_blank" : undefined}
                  rel={item.isLink ? "noopener noreferrer" : undefined}
                  className="bg-card/30 backdrop-blur-xl border border-white/15 p-6 rounded-3xl hover:border-primary/20 hover:bg-card/40 transition-all duration-300 flex flex-col items-center text-center justify-center gap-4 group shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 dark:bg-card/20 dark:border-white/10"
                >
                  <div className="size-12 rounded-2xl bg-primary/10 backdrop-blur-md border border-primary/15 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors shadow-sm p-2.5">
                    <Image
                      src={item.iconSrc}
                      alt={item.label}
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                      className="size-6 object-contain dark:invert transition-all"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-1">{item.label}</h3>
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
