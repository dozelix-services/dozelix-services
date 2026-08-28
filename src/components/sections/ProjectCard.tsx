import { Badge } from "@/components/ui/Badge"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

type ProyectoStatus = "ACTIVE" | "ARCHIVED" | "WIP" | "PAUSED"

interface ProjectCardProps {
  title: string
  status: ProyectoStatus
  description: string
  tags: string[]
  link: string
}

const statusColors: Record<ProyectoStatus, string> = {
  ACTIVE: "bg-green-500/10 backdrop-blur-md text-green-600 border-green-500/20",
  ARCHIVED: "bg-gray-500/10 backdrop-blur-md text-gray-500 border-gray-500/20",
  WIP: "bg-yellow-500/10 backdrop-blur-md text-yellow-600 border-yellow-500/20",
  PAUSED: "bg-red-500/10 backdrop-blur-md text-red-500 border-red-500/20",
}

export function ProjectCard({
  title,
  status,
  description,
  tags,
  link,
}: ProjectCardProps) {
  return (
    <div className="bg-card/30 backdrop-blur-xl border border-white/15 p-6 rounded-3xl hover:border-primary/20 hover:bg-card/40 transition-all duration-300 flex flex-col space-y-4 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 dark:bg-card/20 dark:border-white/10">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-foreground">
          {title}
        </h3>
        <Badge className={statusColors[status]}>{status}</Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} className="text-xs font-mono">
            {tag}
          </Badge>
        ))}
      </div>

      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        Ver repositorio
        <ExternalLink className="size-3.5" />
      </Link>
    </div>
  )
}