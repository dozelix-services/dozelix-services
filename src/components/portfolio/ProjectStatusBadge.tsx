import { Badge } from "@/components/ui/Badge"
import { STATUS_LABELS } from "@/lib/portfolio"
import { cn } from "@/lib/utils"
import type { ProyectoStatus } from "@/types/portfolio"

const styles: Record<ProyectoStatus, string> = {
  ACTIVE: "bg-green-500/10 text-green-800 border-green-500/20 dark:text-green-300",
  WIP: "bg-yellow-500/10 text-yellow-800 border-yellow-500/20 dark:text-yellow-200",
  ARCHIVED: "bg-muted/60 text-muted-foreground border-border",
  PAUSED: "bg-red-500/10 text-red-700 border-red-500/20 dark:text-red-300",
}

interface ProjectStatusBadgeProps {
  status: ProyectoStatus
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  return (
    <Badge className={cn("px-2.5 py-1 text-xs tracking-widest", styles[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
