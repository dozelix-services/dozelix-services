import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  className?: string
}

// Anti-SLOP: tag plano y rectangular, sin píldora teñida ni sombra.
// La monoespaciada se reserva para datos (stack, categorías); el glass se
// limita al cromo fijo, no a cada etiqueta.
export function Badge({ children, className = '' }: BadgeProps) {
  return <span className={`inline-flex items-center gap-1.5 border border-border bg-card px-2.5 py-1 rounded-md font-mono text-xs uppercase tracking-wider text-primary-strong ${className}`}>{children}</span>
}
