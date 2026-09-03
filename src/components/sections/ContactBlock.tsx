import Image from "next/image"
import type { StaticImageData } from "next/image"
import { IconBox } from "@/components/ui/IconBox"

interface ContactBlockProps {
  icon: StaticImageData | string
  title: string
  value: string
  href?: string
  isLink?: boolean
}

export function ContactBlock({ icon, title, value, href, isLink = false }: ContactBlockProps) {
  const Component = isLink ? "a" : "div"

  return (
    <Component
      href={href}
      target={isLink ? "_blank" : undefined}
      rel={isLink ? "noopener noreferrer" : undefined}
      className="bg-card/30 backdrop-blur-xl border border-border/40 p-6 rounded-3xl hover:border-primary/20 hover:bg-card/40 transition-all duration-300 flex items-center gap-4 group shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1"
    >
      <IconBox className="p-2.5 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
        <Image
          src={icon}
          alt={title}
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          className="size-6 object-contain dark:invert transition-all"
        />
      </IconBox>
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">{title}</h3>
        <p className="text-xs font-medium text-muted-foreground mt-0.5">{value}</p>
      </div>
    </Component>
  )
}
