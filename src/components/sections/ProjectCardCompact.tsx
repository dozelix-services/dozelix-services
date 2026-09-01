import Link from "next/link"
import { ExternalLink } from "lucide-react"
import type { Proyecto } from "@/types/portfolio"

interface ProjectCardCompactProps {
  proyecto: Proyecto
}

export function ProjectCardCompact({ proyecto }: ProjectCardCompactProps) {
  return (
    <Link
      href={proyecto.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between p-4 bg-card/20 backdrop-blur-xl border border-border/20 rounded-2xl hover:border-primary/20 hover:bg-card/30 transition-all duration-300 dark:bg-card/15 dark:border-white/10"
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-mono text-sm uppercase tracking-[0.1em] text-foreground group-hover:text-primary transition-colors">
          {proyecto.title}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-1">{proyecto.description}</p>
      </div>
      <ExternalLink className="size-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
    </Link>
  )
}
