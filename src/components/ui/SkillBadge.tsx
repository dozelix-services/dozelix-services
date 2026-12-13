import type { SkillItem } from "@/types/portfolio"
import type { SimpleIcon } from "simple-icons"
import {
  siGithub,
  siGitlab,
  siNextdotjs,
  siReact,
  siVite,
  siNestjs,
  siDjango,
  siPrisma,
  siTailwindcss,
  siShadcnui,
  siVercel,
  siCloudflare,
  siMongodb,
  siPostgresql,
  siMysql,
} from "simple-icons"

// Icono por tecnología (SVG local de simple-icons, sin CDN: la CSP solo
// permite img-src 'self'). Color de marca (icon.hex); los tonos demasiado
// claros sobre fondo claro se oscurecen a su equivalente legible.
// Sin mapeo → sin icono.
const coloresLegibles: Record<string, string> = {
  JavaScript: "#b78a00",
  React: "#0891b2",
  "Tailwind CSS": "#0e7490",
  MongoDB: "#2f7d32",
}
const iconos: Record<string, SimpleIcon> = {
  GitHub: siGithub,
  GitLab: siGitlab,
  "Next.js": siNextdotjs,
  React: siReact,
  Vite: siVite,
  NestJS: siNestjs,
  Django: siDjango,
  Prisma: siPrisma,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  Vercel: siVercel,
  "Cloudflare Workers": siCloudflare,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  "MySQL/Maria DB": siMysql,
}

// Oracle y SQL Server no están en simple-icons: SVG locales de devicon
// servidos desde el propio dominio (public/skills/), CSP-compatible.
const iconosImg: Record<string, string> = {
  Oracle: "/skills/oracle.svg",
  "SQL Server": "/skills/sqlserver.svg",
}

interface SkillBadgeProps {
  skill: SkillItem
}

// Sin insignia de nivel («Avanzado/Intermedio»): sonaba a presentación
// personal/CV, no a catálogo de tienda (decisión del negocio, 2026-12-12).
// El dato `level` sigue en los datos por si se usa en otra superficie.
export function SkillBadge({ skill }: SkillBadgeProps) {
  const icon = iconos[skill.name]
  const iconImg = iconosImg[skill.name]

  return (
    <div className="flex items-center gap-2.5">
      {iconImg && (
        // SVG local del propio dominio; next/image lo bloquearía sin config.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={iconImg} alt="" aria-hidden="true" width={24} height={24} className="size-6 shrink-0 object-contain" />
      )}
      {icon && (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={{ color: coloresLegibles[skill.name] ?? `#${icon.hex}` }}
          className="size-[18px] shrink-0"
        >
          <path d={icon.path} />
        </svg>
      )}
      <span className="font-mono text-sm text-foreground">{skill.name}</span>
    </div>
  )
}
