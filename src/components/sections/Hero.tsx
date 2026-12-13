import { Container } from "@/components/ui/Container"
import { TrackLink } from "@/components/ui/TrackLink"
import { HeroDecor } from "@/components/sections/HeroDecor"
import { ArrowRight } from "lucide-react"

// Anti-SLOP: sin orbes con blur ni badges con brillo. La tienda se presenta
// como catálogo: qué se vende, en qué plazo y con qué pago — datos, no
// adjetivos. A la derecha vuelve la web embebida en CSS (HeroDecor),
// restaurada por decisión del negocio (2026-12-12): es la primera impresión
// que él quiere para el hero.
const datos = [
  { etiqueta: "Plazo", valor: "5–10 días hábiles" },
  { etiqueta: "Pago", valor: "50% + 50%, sin suscripción" },
  { etiqueta: "Alcance", valor: "Web, tienda online o sistema a medida" },
]

export function Hero() {
  return (
    <section className="hero-section relative py-10 md:py-16 lg:py-14 xl:py-16">
      <Container className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 items-center">
        <div className="max-w-2xl space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-strong">
            Desarrollo web &amp; sistemas para PyMEs en Chile
          </p>

          <h1 className="hero-title font-sans text-4xl sm:text-5xl lg:text-[2.9rem] xl:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
            Páginas web y tiendas online que ayudan a tu PyME a vender más
          </h1>

          {/* Texto completo en SSR, visible en el primer paint */}
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground font-sans leading-relaxed">
            Creamos tu web, tienda online o sistema a medida en 5 a 10 días hábiles. Catálogo de servicios con precio cerrado tras una llamada de 30 minutos, sin suscripciones.
          </p>

          {/* Sin CTA «Agendar» en el hero: duplicaba al botón fijo móvil de
              Cal.com y al de la navbar (decisión del negocio, 2026-12-12).
              El único «Agendar asesoría gratis» visible es el fijo. */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 min-h-[56px]">
            <TrackLink href="/servicios" event="cta_explorar_servicios" size="lg" variant="ghost" className="gap-2 w-full sm:w-auto justify-center text-sm">
              Explorar servicios
              <ArrowRight className="size-4 opacity-60" />
            </TrackLink>
          </div>
          <p className="text-xs text-muted-foreground -mt-2">Respuesta en &lt;24h hábiles · Sin compromiso</p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 border-t border-border pt-6">
            {datos.map((dato) => (
              <div key={dato.etiqueta}>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {dato.etiqueta}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{dato.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Web embebida en CSS solo en escritorio: en móvil suma HTML/paint
            sin aportar al mensaje (restaurada por decisión del negocio). */}
        <div className="hidden lg:flex justify-center items-center">
          <HeroDecor />
        </div>
      </Container>
      <div id="hero-sentinel" aria-hidden="true" className="h-px" />
    </section>
  )
}
