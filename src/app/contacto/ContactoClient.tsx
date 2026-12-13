import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ContactBlock } from "@/components/sections/ContactBlock"
import { CalPopup } from "@/components/ui/CalEmbed"
import { TrackingButton } from "@/components/ui/TrackingButton"
import { siteConfig } from "@/data/site"
import { Calendar, ExternalLink, MapPin } from "lucide-react"
import { siGithub } from "simple-icons"
import { ContactoForm } from "./ContactoForm"

// Dos columnas en escritorio (2026-12-13): el formulario a la izquierda y
// los canales + agenda a la derecha en columna sticky. Antes todo iba en
// una columna angosta centrada (max-w-2xl) y en desktop se veía vacía a
// los lados. En móvil el orden se mantiene: formulario, canales, agenda.
export function ContactoClient() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <Container>
        <div className="max-w-2xl space-y-4">
          <SectionTitle>Contacto Directo</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Hablemos de tu próximo proyecto
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Sin formularios complejos ni esperas eternas. Elige el canal que te resulte más
            cómodo y respondemos en menos de 24 horas hábiles.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          <div className="bg-card border border-border p-8 sm:p-10 rounded-lg">
            <ContactoForm />
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            {/* Sin tarjeta de correo: repetiría el canal del formulario
                de al lado (feedback 2026-12-13). El email directo sigue
                en el footer. */}
            {/* Ubicación como mapa reciclado (mismo activo que en Empresa):
                reemplaza la tarjeta de texto — muestra, no solo dice. */}
            <figure className="overflow-hidden border border-border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element -- imagen estática local autogenerada */}
              <img
                src="/mapa-concepcion.jpg"
                alt="Mapa de Concepción, Chile, con un marcador al centro de la ciudad"
                className="h-44 w-full object-cover dark:brightness-90"
                loading="lazy"
                width={768}
                height={768}
              />
              <figcaption className="space-y-1 px-4 py-3">
                <span className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                    <MapPin className="size-4 shrink-0 text-primary-strong" aria-hidden="true" />
                    {siteConfig.location}
                  </span>
                  <a
                    href="https://www.openstreetmap.org/?mlat=-36.8201&mlon=-73.0443#map=13/-36.8201/-73.0443"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary-strong underline-offset-4 hover:underline"
                  >
                    Abrir mapa
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  Mapa © colaboradores de OpenStreetMap
                </span>
              </figcaption>
            </figure>
            <ContactBlock
              icon={
                // Logo oficial de GitHub (simple-icons, mismo criterio que
                // SkillBadge); en foreground para que se lea en ambos temas.
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 text-foreground" aria-hidden="true">
                  <path d={siGithub.path} />
                </svg>
              }
              title="GitHub"
              value="Ver repositorios y proyectos"
              href={`https://github.com/${siteConfig.socials.github}`}
              isLink
            />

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
        </div>
      </Container>
    </section>
  )
}
