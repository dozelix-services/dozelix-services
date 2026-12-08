import { IconBox } from "@/components/ui/IconBox"
import { Badge } from "@/components/ui/Badge"
import { CATEGORY_LABELS } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import { Info, Sparkles } from "lucide-react"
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
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card/30 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-card/40",
        "shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]",
        destacado
          ? "border-primary/30 hover:border-primary/50"
          : "border-border/40 hover:border-primary/25"
      )}
    >
      {destacado && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />
      )}

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <IconBox className="size-10 rounded-xl">
              <Icon className="size-5" aria-hidden="true" />
            </IconBox>
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                {CATEGORY_LABELS[proyecto.category]}
              </p>
              <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground sm:text-xl">
                {proyecto.title}
              </h3>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            {destacado && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                <Sparkles className="size-3" aria-hidden="true" />
                Destacado
              </span>
            )}
            <ProjectStatusBadge status={proyecto.status} />
          </div>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground">{proyecto.description}</p>

        {proyecto.context && (
          <p className="flex gap-2 rounded-xl border border-border/40 bg-background/30 px-3 py-2 text-xs leading-relaxed text-muted-foreground/90">
            <Info className="mt-0.5 size-3.5 shrink-0 text-primary/70" aria-hidden="true" />
            {proyecto.context}
          </p>
        )}

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary/80">
              Problema
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground/85">{proyecto.problem}</dd>
          </div>
          <div className="space-y-1.5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary/80">
              Resultado
            </dt>
            <dd className="text-sm leading-relaxed text-muted-foreground/85">{proyecto.result}</dd>
          </div>
        </dl>

        <ul className="flex flex-wrap gap-2" aria-label="Stack tecnológico">
          {proyecto.stack.map((tech) => (
            <li key={tech}>
              <Badge className="px-2.5 py-1 text-[10px] tracking-normal">{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-4">
          <p className="text-xs text-muted-foreground/80">
            <span className="font-mono uppercase tracking-wider text-primary/80">Rol: </span>
            {proyecto.role}
          </p>
          <ProjectLinks githubUrl={proyecto.githubUrl} demoUrl={proyecto.demoUrl} />
        </div>
      </div>
    </article>
  )
}
