import { Badge } from "@/components/ui/Badge"
import { STATUS_LABELS } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import type { ProyectoStatus } from "@/types/portfolio"

const styles: Record<ProyectoStatus, string> = {
  ACTIVE: "bg-green-500/10 text-green-800 dark:text-green-400 border-green-500/20",
  WIP: "bg-yellow-500/10 text-yellow-800 dark:text-yellow-400 border-yellow-500/20",
  ARCHIVED: "bg-muted/60 text-muted-foreground border-border",
  PAUSED: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
}

interface ProjectStatusBadgeProps {
  status: ProyectoStatus
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  return (
    <Badge className={cn("px-2.5 py-1 text-[10px] tracking-widest", styles[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
