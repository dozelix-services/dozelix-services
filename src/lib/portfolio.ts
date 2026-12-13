import type { Proyecto, ProyectoCategory, ProyectoStatus } from "@/types/portfolio"

export const CATEGORY_LABELS: Record<ProyectoCategory, string> = {
  web: "Web",
  iot: "IoT",
  cli: "CLI",
  infra: "Infraestructura",
  servicios: "Servicios",
}

/** Orden de presentación de los filtros. */
export const CATEGORY_ORDER: ProyectoCategory[] = ["web", "iot", "cli", "infra", "servicios"]

export const STATUS_LABELS: Record<ProyectoStatus, string> = {
  ACTIVE: "Activo",
  WIP: "En curso",
  ARCHIVED: "Archivado",
  PAUSED: "Pausado",
}

export function ordenarProyectos(proyectos: readonly Proyecto[]) {
  return [...proyectos].sort((a, b) => a.order - b.order)
}

export function contarPorCategoria(proyectos: readonly Proyecto[]) {
  const counts = new Map<ProyectoCategory, number>()
  for (const proyecto of proyectos) {
    counts.set(proyecto.category, (counts.get(proyecto.category) ?? 0) + 1)
  }
  return counts
}
