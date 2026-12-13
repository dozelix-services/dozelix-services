import type { ReactNode } from "react"
import { IconBox } from "@/components/ui/IconBox"

interface ContactBlockProps {
  /** Nodo del icono ya renderizado (`<Mail className="size-6" />`, etc.),
      opcional: sin icono la fila va solo con texto. El bloque no impone
      la librería. */
  icon?: ReactNode
  title: string
  value: string
  href?: string
  isLink?: boolean
}

// Anti-SLOP: fila plana de canal de contacto. El icono identifica el
// canal (funcional), sin elevación ni relleno teñido al hover.
export function ContactBlock({ icon, title, value, href, isLink = false }: ContactBlockProps) {
  const Component = isLink ? "a" : "div"

  return (
    <Component
      href={href}
      target={isLink ? "_blank" : undefined}
      rel={isLink ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 border border-border bg-card p-5"
    >
      {icon && <IconBox className="p-2.5">{icon}</IconBox>}
      <div>
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-0.5">{value}</p>
      </div>
    </Component>
  )
}
