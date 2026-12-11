import type { SkillItem } from "@/types/portfolio"

const levelConfig: Record<SkillItem["level"], { label: string; className: string }> = {
  avanzado: {
    label: "Avanzado",
    className:
      "bg-primary/15 text-primary-strong border-primary/25",
  },
  intermedio: {
    label: "Intermedio",
    className:
      "bg-secondary/15 text-secondary-strong border-secondary/40",
  },
  basico: {
    label: "Básico",
    className:
      "bg-muted/50 text-muted-foreground border-border",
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
