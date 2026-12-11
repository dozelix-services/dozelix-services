import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CheckCircle2, ArrowRight, Calendar, Mail } from "lucide-react"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "¡Gracias! Reserva confirmada",
  description:
    "Tu solicitud fue recibida. Te contactaremos pronto desde Concepción, Chile para impulsar tu proyecto web. Revisa tu correo para la confirmación de Cal.com.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${siteConfig.url}/gracias` },
  openGraph: {
    title: `¡Gracias! | ${siteConfig.name}`,
    description: "Reserva recibida. Nos pondremos en contacto pronto.",
    url: `${siteConfig.url}/gracias`,
  },
  twitter: {
    card: "summary_large_image",
    title: `¡Gracias! | ${siteConfig.name}`,
    description: "Reserva recibida. Nos pondremos en contacto pronto.",
  },
}

export default function Gracias() {
  return (
    <section className="py-20 md:py-28 bg-transparent min-h-[70vh] min-h-[70dvh] flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-green-500/15 border border-green-500/20 text-green-700 dark:text-green-400 shadow-sm">
            <CheckCircle2 className="size-10" />
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              ¡Gracias por tu interés!
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Hemos recibido tu solicitud. Si agendaste vía Cal.com, revisa tu correo para la confirmación. Te responderemos desde{" "}
              <span className="font-semibold text-foreground">Concepción, Chile</span> en menos de 24h hábiles.
            </p>
          </div>

          <div className="bg-card/80 border border-border/40 rounded-3xl p-6 sm:p-8 text-left space-y-4 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <h2 className="font-bold text-foreground">Próximos pasos</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <Calendar className="size-4 text-primary-strong mt-0.5 shrink-0" />
                <span>Revisa tu bandeja (y spam) por el correo de Cal.com con el link de la reunión.</span>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 text-primary-strong mt-0.5 shrink-0" />
                <span>
                  ¿Prefieres escribir directo?{" "}
                  <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary-strong hover:underline font-medium">
                    {siteConfig.contactEmail}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="size-4 text-primary-strong mt-0.5 shrink-0" />
                <span>Prepara 2-3 referencias de sitios que te gusten y objetivos de tu PyME.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/" className={cn(buttonVariants({ size: "lg", className: "gap-2 w-full sm:w-auto" }))}>
              Volver al inicio
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/servicios" className={cn(buttonVariants({ size: "lg", variant: "outline", className: "w-full sm:w-auto" }))}>
              Explorar servicios
            </Link>
          </div>

          <p className="text-xs text-muted-foreground">
            Conversión registrada. Sede: Concepción, Biobío, Chile.
          </p>
        </div>
      </Container>
      {/* lightweight conversion ping for plausible */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{window.plausible&&window.plausible('conversion-gracias-view')}catch(e){}`,
        }}
      />
    </section>
  )
}
