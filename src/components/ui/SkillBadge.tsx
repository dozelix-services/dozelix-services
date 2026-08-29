import type { SkillItem } from "@/types/portfolio"

const levelConfig: Record<SkillItem["level"], { label: string; className: string }> = {
  avanzado: {
    label: "Avanzado",
    className:
      "bg-primary/15 backdrop-blur-md text-primary border-primary/25 dark:bg-primary/20 dark:border-primary/30",
  },
  intermedio: {
    label: "Intermedio",
    className:
      "bg-secondary/50 backdrop-blur-md text-muted-foreground border-secondary dark:bg-secondary/30 dark:border-white/15",
  },
  basico: {
    label: "Básico",
    className:
      "bg-muted/50 backdrop-blur-md text-muted-foreground/70 border-border dark:bg-white/5 dark:border-white/10",
  },
}

interface SkillBadgeProps {
  skill: SkillItem
}

export function SkillBadge({ skill }: SkillBadgeProps) {
  const config = levelConfig[skill.level]

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-sm text-foreground">{skill.name}</span>
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${config.className}`}
      >
        {config.label}
      </span>
    </div>
  )
}
