import type { ReactNode } from "react"

const levelMap: Record<string, number> = {
  h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6,
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

type Props = {
  children: ReactNode
  as?: HeadingTag
}

// Anti-SLOP: línea fina regleada en vez de barra gruesa tipo píldora.
// El guion va en ámbar (accent, el 10% de la paleta 60 azul rey / 30 jade /
// 10 ámbar): la única chispa cálida por sección, el resto manda el azul.
export function SectionTitle({ children, as = "h2" }: Props) {
  return (
    <div className="flex items-center gap-3 mb-6 md:mb-8">
      <span aria-hidden="true" className="h-px w-10 bg-accent" />
      <p
        role="heading"
        aria-level={levelMap[as]}
        className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-primary-strong"
      >
        {children}
      </p>
    </div>
  )
}
