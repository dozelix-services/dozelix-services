import Link from "next/link"
import { Globe, ShoppingCart, Code2, Zap, CalendarCheck, Check } from "lucide-react"
import { serviceAnchorId } from "@/components/sections/ServiceCard"

/**
 * Fichas-botón del mockup (2026-12-13): Landing, E-commerce y Sistema son
 * links reales a su servicio en el catálogo — el click lleva directo a la
 * ficha con descripción y "Ideal para" (`/servicios#servicio-…`, ancla
 * generada desde el título en ServiceCard). El resto del mockup sigue
 * siendo decorativo: va marcado aria-hidden por bloque, porque el
 * contenedor ya no puede serlo (escondería los links a la tecnología
 * asistiva). `title` es el nombre completo del servicio en el catálogo.
 */
const fichas = [
  { etiqueta: "Landing", title: "Landing Pages & Sitios Corporativos", Icon: Globe },
  { etiqueta: "E-commerce", title: "E-commerce & Catálogos Online", Icon: ShoppingCart },
  { etiqueta: "Sistema", title: "Sistemas de Gestión a Medida", Icon: Code2 },
]

export function HeroDecor() {
  return (
    <div className="relative w-full max-w-[460px]">
      {/* Backdrop geométrico angular (ticket 0003): marco hexagonal y
          diagonales rectas en paleta marina, sin blob, textura ni gradiente */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 380"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="230,24 424,108 424,292 230,356 36,292 36,108"
          stroke="hsl(var(--primary) / 0.35)"
          strokeWidth="1.5"
        />
        <polygon
          points="230,62 384,130 384,262 230,322 76,262 76,130"
          stroke="hsl(var(--secondary) / 0.45)"
          strokeWidth="1.2"
        />
        <path d="M36 108 L424 292" stroke="hsl(var(--outline) / 0.4)" strokeWidth="1" />
        <path d="M424 108 L36 292" stroke="hsl(var(--outline) / 0.4)" strokeWidth="1" />
      </svg>

      {/* Card principal — simula browser mock */}
      <div className="relative rounded-lg border border-border bg-card p-3">
        {/* Browser header */}
        <div aria-hidden="true" className="flex items-center justify-between rounded-md bg-card border border-border px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="size-2.5 rounded-full bg-secondary" />
            <span className="size-2.5 rounded-full bg-outline" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">tudominio.cl — Preview</span>
          <span className="size-6 rounded-md bg-primary/15 border border-primary/20" />
        </div>

        {/* Fichas-botón: cada una lleva a su servicio en el catálogo.
            La primera va teñida como estado destacado; el hover sube la
            ficha y toma el borde primario (el foco de teclado trae el
            anillo global de *:focus-visible). */}
        <div className="mt-3 grid grid-cols-3 gap-3">
          {fichas.map(({ etiqueta, title, Icon }, i) => (
            <Link
              key={etiqueta}
              href={`/servicios#${serviceAnchorId(title)}`}
              aria-label={`Ver ${title} en el catálogo de servicios`}
              className={`flex flex-col items-center gap-2 rounded-md border p-4 transition-[background-color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-primary-strong hover:bg-primary/10 focus-visible:-translate-y-0.5 ${
                i === 0 ? "border-primary/15 bg-primary/10" : "border-border bg-card/50 hover:bg-primary/10"
              }`}
            >
              <div className="flex size-10 items-center justify-center rounded-md bg-card border border-border text-primary-strong">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-bold text-foreground">{etiqueta}</span>
              <span aria-hidden="true" className={`h-1.5 w-10 rounded-sm ${i === 0 ? "bg-foreground/15" : "bg-muted"}`} />
            </Link>
          ))}
        </div>

        {/* Skeleton bars */}
        <div aria-hidden="true" className="mt-3 space-y-2 rounded-md bg-card border border-border p-4">
          <div className="flex items-center gap-2">
            <Zap className="size-3.5 text-foreground" />
            <span className="h-2 w-24 rounded-sm bg-foreground/10" />
            <span className="ml-auto flex items-center gap-1 text-[11px] font-bold text-secondary-strong">
              <Check className="size-3" /> SEO ok
            </span>
          </div>
          <div className="h-2 w-full rounded-sm bg-muted" />
          <div className="h-2 w-3/4 rounded-sm bg-muted/70" />
          <div className="flex gap-1.5 pt-1">
            <span className="h-6 w-20 rounded-sm bg-primary/20 border border-primary/20" />
            <span className="h-6 w-16 rounded-sm bg-card border border-border" />
          </div>
        </div>

        {/* Footer mini */}
        <div aria-hidden="true" className="mt-3 flex items-center justify-between rounded-md bg-card border border-border px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <CalendarCheck className="size-3.5 text-primary-strong" /> 5-10 días hábiles
          </span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-foreground">
            <Check className="size-3 text-secondary-strong" /> Aparece en Google.cl
          </span>
        </div>
      </div>

      {/* Badge flotante secundario */}
      <div aria-hidden="true" className="absolute -bottom-3 -left-2 flex items-center gap-2 rounded-md bg-card border border-border px-3 py-2">
        <span className="size-2 rounded-full bg-secondary animate-pulse" />
        <span className="text-xs font-semibold text-foreground">Tú controlas todo</span>
      </div>
    </div>
  )
}
