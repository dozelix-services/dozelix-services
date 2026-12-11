import type { MouseEvent } from "react"

/**
 * Click en un link a la página actual: en vez de no hacer nada (quedas
 * scrolleado donde estabas), sube al inicio. Desde otra ruta no intercepta:
 * el router navega y sube solo. Respeta ctrl/cmd/shift/alt (nueva pestaña).
 */
export function handleSameRouteClick(
  e: MouseEvent,
  currentPath: string | null,
  targetPath: string,
): void {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (currentPath !== targetPath) return
  e.preventDefault()
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
}
