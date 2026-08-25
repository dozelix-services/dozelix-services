import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return <span className={`inline-flex items-center gap-1.5 border border-primary/20 bg-primary/10 backdrop-blur-md px-4 py-1.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-primary shadow-sm dark:bg-primary/15 dark:border-primary/20 ${className}`}>{children}</span>
}
