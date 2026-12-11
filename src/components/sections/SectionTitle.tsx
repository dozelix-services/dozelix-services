import type { ReactNode } from "react"

const levelMap: Record<string, number> = {
  h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6,
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

type Props = {
  children: ReactNode
  as?: HeadingTag
}

export function SectionTitle({ children, as = "h2" }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6 md:mb-8">
      <div className="w-8 h-1 rounded-full bg-primary" />
      <p
        role="heading"
        aria-level={levelMap[as]}
        className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-primary-strong"
      >
        {children}
      </p>
    </div>
  )
}
