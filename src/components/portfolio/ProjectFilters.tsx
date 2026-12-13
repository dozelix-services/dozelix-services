import { cn } from "@/lib/utils"
import type { ProyectoCategory } from "@/types/portfolio"

export type CategoriaFiltro = ProyectoCategory | "all"

interface ProjectFiltersProps {
  categorias: Array<{ value: CategoriaFiltro; label: string; count: number }>
  value: CategoriaFiltro
  onChange: (categoria: CategoriaFiltro) => void
}

export function ProjectFilters({ categorias, value, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filtrar proyectos por categoría"
      className="flex flex-wrap items-center gap-2"
    >
      {categorias.map((categoria) => {
        const activo = categoria.value === value
        return (
          <button
            key={categoria.value}
            type="button"
            aria-pressed={activo}
            onClick={() => onChange(categoria.value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-[background-color,border-color,color] duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              activo
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            {categoria.label}
            <span
              className={cn(
                "rounded px-1.5 text-xs tabular-nums",
                activo ? "bg-primary-foreground/15" : "bg-foreground/5"
              )}
            >
              {categoria.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
