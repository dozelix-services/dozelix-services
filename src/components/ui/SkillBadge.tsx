import type { CSSProperties } from "react"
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
// Equivalente legible en oscuro: las marcas casi negras (GitHub, Next.js,
// Vercel, shadcn/ui…) se perderían sobre el fondo dark; el resto sube a un
// tono más luminoso de su color. Se aplica vía variable CSS + variant dark.
const coloresOscuros: Record<string, string> = {
  JavaScript: "#facc15",
  React: "#38bdf8",
  "Tailwind CSS": "#38bdf8",
  MongoDB: "#4ade80",
  GitHub: "#f1f3f7",
  "Next.js": "#f1f3f7",
  Vercel: "#f1f3f7",
  "shadcn/ui": "#f1f3f7",
  Django: "#5ecf8a",
  Prisma: "#cbd5e1",
  NestJS: "#fb7185",
  PostgreSQL: "#6ea8ff",
  "MySQL/Maria DB": "#6cb2e3",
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

  const colorClaro = coloresLegibles[skill.name] ?? `#${icon?.hex ?? "666666"}`
  const colorOscuro = coloresOscuros[skill.name] ?? colorClaro

  return (
    <div className="list-row -my-1.5 flex items-center gap-2.5 py-1.5">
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
          style={
            {
              "--skill-icon": colorClaro,
              "--skill-icon-dark": colorOscuro,
            } as CSSProperties
          }
          className="size-[18px] shrink-0 [color:var(--skill-icon)] dark:[color:var(--skill-icon-dark)]"
        >
          <path d={icon.path} />
        </svg>
      )}
      <span className="font-mono text-sm text-foreground">{skill.name}</span>
    </div>
  )
}
