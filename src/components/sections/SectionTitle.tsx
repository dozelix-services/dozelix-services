import type { ReactNode } from 'react'

type Props = { children: ReactNode; accent?: string }

export function SectionTitle({ children }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6 md:mb-8">
      <div className="w-8 h-1 rounded-full bg-primary" />
      <span className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-primary">
        {children}
      </span>
    </div>
  )
}
