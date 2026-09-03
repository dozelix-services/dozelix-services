import { Badge } from "@/components/ui/Badge"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import type { Proyecto, ProyectoStatus } from "@/types/portfolio"

const statusColors: Record<ProyectoStatus, string> = {
  ACTIVE: "bg-green-500/10 backdrop-blur-md text-green-700 dark:text-green-400 border-green-500/20",
  ARCHIVED: "bg-gray-500/10 backdrop-blur-md text-gray-500 dark:text-gray-400 border-gray-500/20",
  WIP: "bg-yellow-500/10 backdrop-blur-md text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  PAUSED: "bg-red-500/10 backdrop-blur-md text-red-600 dark:text-red-400 border-red-500/20",
}

interface ProjectCardProps {
  proyecto: Proyecto
}

export function ProjectCard({ proyecto }: ProjectCardProps) {
  return (
    <div className="bg-card/30 backdrop-blur-xl border border-border/40 p-6 sm:p-8 rounded-3xl hover:border-primary/20 hover:bg-card/40 transition-all duration-300 flex flex-col space-y-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-foreground">
          {proyecto.title}
        </h3>
        <Badge className={statusColors[proyecto.status]}>{proyecto.status}</Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{proyecto.description}</p>

      <div className="space-y-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-primary/80">Problema</h4>
        <p className="text-sm text-muted-foreground/80 leading-relaxed">{proyecto.problem}</p>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-primary/80">Resultado</h4>
        <p className="text-sm text-muted-foreground/80 leading-relaxed">{proyecto.result}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {proyecto.stack.map((tech) => (
          <Badge key={tech} className="text-xs font-mono">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-2">
        <Link
          href={proyecto.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Repositorio
          <ExternalLink className="size-3.5" />
        </Link>
        {proyecto.demoUrl && (
          <Link
            href={proyecto.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Demo
            <ExternalLink className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  )
}
