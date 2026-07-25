import type { ReactNode } from "react"

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

type Props = {
  children: ReactNode
  as?: HeadingTag
}

export function SectionTitle({ children, as: Tag = "h2" }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6 md:mb-8">
      <div className="w-8 h-1 rounded-full bg-primary" />
      <Tag className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-primary">
        {children}
      </Tag>
    </div>
  )
}
