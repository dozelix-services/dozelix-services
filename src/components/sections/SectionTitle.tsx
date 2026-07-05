import type { ReactNode } from 'react'

type Props = { children: ReactNode; accent?: string }

export function SectionTitle({ children, accent = '#00ff41' }: Props) {
  return (
    <div className="flex items-center gap-4 mb-6 md:mb-10">
      <div className="w-6 md:w-8 h-0.5" style={{ backgroundColor: accent }} />
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
        {children}
      </span>
    </div>
  )
}
