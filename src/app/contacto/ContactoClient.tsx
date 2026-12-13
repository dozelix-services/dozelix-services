import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ContactBlock } from "@/components/sections/ContactBlock"
import { CalPopup } from "@/components/ui/CalEmbed"
import { TrackingButton } from "@/components/ui/TrackingButton"
import { siteConfig } from "@/data/site"
import { Calendar, Mail, MapPin, FolderGit2 } from "lucide-react"
import { ContactoForm } from "./ContactoForm"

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
              cómodo y respondemos en menos de 24 horas hábiles.
            </p>
          </div>

          <div className="bg-card border border-border p-8 sm:p-10 rounded-lg">
            <ContactoForm />
          </div>

          <div className="space-y-4">
            <ContactBlock
              icon={Mail}
              title="Correo Electrónico"
              value="Enviar mensaje directo"
              href={`mailto:${siteConfig.contactEmail}`}
              isLink
            />
            <ContactBlock
              icon={MapPin}
              title="Ubicación"
              value={siteConfig.location}
            />
            <ContactBlock
              icon={FolderGit2}
              title="GitHub"
              value="Ver repositorios y proyectos"
              href={`https://github.com/${siteConfig.socials.github}`}
              isLink
            />
          </div>

          <div className="bg-card border border-border p-8 sm:p-10 rounded-lg space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-foreground">Agenda una reunión</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                30 minutos para entender tu proyecto y ver cómo podemos ayudarte. Sin
                compromiso.
              </p>
            </div>

            <CalPopup>
              <TrackingButton event="cta_cal_click" size="lg" className="w-full gap-2">
                <Calendar className="size-4" />
                Agendar llamada
              </TrackingButton>
            </CalPopup>

            <p className="text-xs text-muted-foreground text-center">
              Respondemos la confirmación por correo en menos de 24h hábiles
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
