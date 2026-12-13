import type { SkillItem } from "@/types/portfolio"

interface SkillBadgeProps {
  skill: SkillItem
}

// Sin insignia de nivel («Avanzado/Intermedio»): sonaba a presentación
// personal/CV, no a catálogo de tienda (decisión del negocio, 2026-12-12).
// Sin logos de marca (2026-12-13): solo el nombre de la tecnología, en
// texto. El dato `level` sigue en los datos por si se usa en otra superficie.
export function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <div className="list-row -my-1.5 flex items-center py-1.5">
      <span className="font-mono text-sm text-foreground">{skill.name}</span>
    </div>
  )
}
