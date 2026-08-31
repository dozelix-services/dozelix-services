"use client"

import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ContactBlock } from "@/components/sections/ContactBlock"
import { CalPopup } from "@/components/ui/CalEmbed"
import { siteConfig } from "@/data/site"
import { track } from "@/lib/analytics"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const mailIcon = "/icons/mail.svg"
const mapPinIcon = "/icons/map-pin.svg"
const githubIcon = "/icons/github.svg"

export function ContactoClient() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <Container>
        <div className="max-w-2xl mx-auto space-y-16">
          <div className="space-y-4">
            <SectionTitle>Contacto Directo</SectionTitle>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Hablemos de tu próximo proyecto
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Sin formularios complejos ni esperas eternas. Elige el canal que te resulte más
              cómodo y respondo en menos de 24 horas hábiles.
            </p>
          </div>

          <div className="space-y-4">
            <ContactBlock
              icon={mailIcon}
              title="Correo Electrónico"
              value="Enviar mensaje directo"
              href={`mailto:${siteConfig.contactEmail}`}
              isLink
            />
            <ContactBlock
              icon={mapPinIcon}
              title="Ubicación"
              value={siteConfig.location}
            />
            <ContactBlock
              icon={githubIcon}
              title="GitHub"
              value="Ver repositorios y proyectos"
              href={`https://github.com/${siteConfig.socials.github}`}
              isLink
            />
          </div>

          <div className="bg-card/40 backdrop-blur-xl border border-border/40 p-8 sm:p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] space-y-6 dark:bg-card/30 dark:border-white/10">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-foreground">Agenda una reunión</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                30 minutos para conocernos, entender tu proyecto y ver cómo puedo ayudarte. Sin
                compromiso.
              </p>
            </div>

            <CalPopup>
              <Button size="lg" className="w-full gap-2" onClick={() => track("cta_cal_click")}>
                <Calendar className="size-4" />
                Agendar llamada
              </Button>
            </CalPopup>

            <p className="text-xs text-muted-foreground/70 text-center">
              Respondo confirmación por correo en menos de 24h hábiles
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
