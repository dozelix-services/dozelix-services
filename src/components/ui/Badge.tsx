import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return <span className={`inline-flex items-center gap-1.5 border border-primary/30 bg-primary/10 px-4 py-1.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-primary shadow-sm ${className}`}>{children}</span>
}
