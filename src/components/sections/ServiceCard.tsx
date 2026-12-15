import Link from "next/link"
import { ArrowRight } from "lucide-react"

type ServiceCardProps = {
  title: string;
  description: string;
  example: string;
  /** Posición en el catálogo (1-based). Se muestra como SKU SERV-01. */
  index?: number;
};

/**
 * Ancla de la ficha en el catálogo (`/servicios#servicio-…`), derivada del
 * título. La usan las fichas del hero (HeroDecor) para enlazar directo al
 * servicio: fuente única acá para que título y ancla no se desincronicen.
 */
export function serviceAnchorId(title: string): string {
  const slug = title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return `servicio-${slug}`
}

// Anti-SLOP: ficha de producto de tienda, no caja con icono teñido.
// SKU + título + descripción + público, con enlace de cotización al final.
// Hover-reveal (2026-12-13): la fila se lava y desplaza apenas, y la flecha
// de cotización se revela al hover/foco en escritorio (en táctil siempre
// visible). Solo-flecha visible (2026-12-14): la palabra «Cotizar» se
// repetía en cada fila; queda en el aria-label por servicio.
export function ServiceCard({ title, description, example, index }: ServiceCardProps) {
  const sku = index !== undefined ? `SERV-${String(index).padStart(2, "0")}` : undefined

  return (
    <article
      id={serviceAnchorId(title)}
      className="group list-row grid scroll-mt-24 gap-3 border-t border-border py-7 sm:grid-cols-[92px_1fr_auto] sm:gap-6"
    >
      <div className="list-row-shift">
        {sku && (
          <p className="font-mono text-sm font-bold tracking-wider text-primary-strong">{sku}</p>
        )}
      </div>
      <div className="list-row-shift">
        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground leading-snug">
          {title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed text-foreground">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary-strong">Ideal para:</span>{" "}
          {example.replace(/^Ideal para:\s*/i, "")}
        </p>
      </div>
      <Link
        href="/contacto"
        aria-label={`Cotizar ${title}`}
        className="hover-reveal inline-flex min-h-10 min-w-10 items-center justify-center self-start rounded-sm border border-border bg-background text-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:mt-1"
      >
        <ArrowRight className="size-5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
