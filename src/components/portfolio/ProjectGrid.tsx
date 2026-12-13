"use client"

import { useMemo, useState } from "react"
import { CATEGORY_LABELS, CATEGORY_ORDER, contarPorCategoria, ordenarProyectos } from "@/lib/portfolio"
import type { Proyecto } from "@/types/portfolio"
import { ProjectCard } from "./ProjectCard"
import { ProjectFilters, type CategoriaFiltro } from "./ProjectFilters"

interface ProjectGridProps {
  proyectos: Proyecto[]
}

export function ProjectGrid({ proyectos }: ProjectGridProps) {
  const [categoria, setCategoria] = useState<CategoriaFiltro>("all")

  const ordenados = useMemo(() => ordenarProyectos(proyectos), [proyectos])
  const counts = useMemo(() => contarPorCategoria(ordenados), [ordenados])

  const categorias = useMemo(
    () => [
      { value: "all" as const, label: "Todos", count: ordenados.length },
      ...CATEGORY_ORDER.filter((value) => counts.has(value)).map((value) => ({
        value,
        label: CATEGORY_LABELS[value],
        count: counts.get(value) ?? 0,
      })),
    ],
    [counts, ordenados.length]
  )

  const visibles = useMemo(
    () =>
      categoria === "all" ? ordenados : ordenados.filter((p) => p.category === categoria),
    [categoria, ordenados]
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ProjectFilters categorias={categorias} value={categoria} onChange={setCategoria} />
        <p
          role="status"
          className="font-mono text-xs uppercase tracking-wider text-muted-foreground"
        >
          {visibles.length} {visibles.length === 1 ? "proyecto" : "proyectos"}
        </p>
      </div>

      {visibles.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibles.map((proyecto) => (
            <ProjectCard
              key={proyecto.slug}
              proyecto={proyecto}
              destacado={categoria === "all" && proyecto.featured}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
          Todavía no hay proyectos en esta categoría.
        </p>
      )}
    </div>
  )
}
