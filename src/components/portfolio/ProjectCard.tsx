import { IconBox } from "@/components/ui/IconBox"
import { Badge } from "@/components/ui/Badge"
import { CATEGORY_LABELS } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import { Info } from "lucide-react"
import type { Proyecto } from "@/types/portfolio"
import { CATEGORY_ICONS } from "./category"
import { ProjectLinks } from "./ProjectLinks"
import { ProjectStatusBadge } from "./ProjectStatusBadge"

interface ProjectCardProps {
  proyecto: Proyecto
  /** Fuerza el tratamiento destacado; por defecto sigue `proyecto.featured`. */
  destacado?: boolean
}

export function ProjectCard({ proyecto, destacado = proyecto.featured }: ProjectCardProps) {
  const Icon = CATEGORY_ICONS[proyecto.category]

  return (
    <article
      className={cn(
        // Hover-reveal (2026-12-13): barra superior que se despliega +
        // borde que toma el color primario; los links se revelan al
        // hover/foco en escritorio (en táctil siempre visibles).
        "group card-reveal relative flex h-full flex-col border bg-card transition-[border-color] duration-150 hover:border-primary-strong",
        destacado
          ? "border-primary-strong border-t-4"
          : "border-border"
      )}
    >

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <IconBox className="size-10 rounded-md">
              <Icon className="size-5" aria-hidden="true" />
            </IconBox>
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-strong">
                {CATEGORY_LABELS[proyecto.category]}
              </p>
              <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground sm:text-xl">
                {proyecto.title}
              </h3>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            {destacado && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-primary-strong">
                <span aria-hidden="true" className="size-2 bg-primary" />
                Destacado
              </span>
            )}
            <ProjectStatusBadge status={proyecto.status} />
          </div>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground">{proyecto.description}</p>

        {proyecto.context && (
          <p className="flex gap-2 border border-border bg-background px-3 py-2 text-xs leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-3.5 shrink-0 text-primary-strong" aria-hidden="true" />
            {proyecto.context}
          </p>
        )}

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <dt className="font-mono text-xs uppercase tracking-[0.15em] text-primary-strong">
              Problema
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{proyecto.problem}</dd>
          </div>
          <div className="space-y-1.5">
            <dt className="font-mono text-xs uppercase tracking-[0.15em] text-primary-strong">
              Resultado
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{proyecto.result}</dd>
          </div>
        </dl>

        <ul className="flex flex-wrap gap-2" aria-label="Stack tecnológico">
          {proyecto.stack.map((tech) => (
            <li key={tech}>
              <Badge className="px-2.5 py-1 text-xs tracking-normal">{tech}</Badge>
            </li>
          ))}
        </ul>

        {/* «Ejecución» de la empresa, no «Rol» de una persona: la tienda
            habla como SpA, no como portafolio personal. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-primary-strong">Ejecución: </span>
            {proyecto.role}
          </p>
          <ProjectLinks githubUrl={proyecto.githubUrl} demoUrl={proyecto.demoUrl} />
        </div>
      </div>
    </article>
  )
}
