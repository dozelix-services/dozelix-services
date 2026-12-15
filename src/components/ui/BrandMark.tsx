import { cn } from "@/lib/utils"

/**
 * Marca gráfica Dozelix services: «D» mayúscula + «>_» de terminal.
 * Geometría del logo vectorizado (grilla 1024 recortada a
 * `141 75 819 875`, capas de contorno y relleno; archivos canónicos en
 * `public/brand/mark*.svg`). Desde el estilo terminal geométrico marino
 * (2026-12-15, ticket 0003) el borde va en blanco `#FFFFFF` tal cual el
 * logo vectorizado —sobre fondo claro se funde con el papel y el
 * contorno se lee donde toca azul/verde; sobre oscuro, pop— y los
 * rellenos salen de los tokens `--color-primary-strong` /
 * `--color-secondary-strong` para seguir claro/oscuro sin cargar una
 * segunda imagen por tema.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="141 75 819 875"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path
        fillRule="evenodd"
        fill="#FFFFFF"
        d="M156 90H609.5L820 190L945 392.5V632.5L820 835L609.5 935H156ZM293 228H522.8A284.5 284.5 0 0 1 522.8 797H293Z"
      />
      <path
        fillRule="evenodd"
        style={{ fill: "var(--color-primary-strong)" }}
        d="M172.5 106.5V918.5H605.8L808.5 822.2L928.5 627.8V397.2L808.5 202.8L605.8 106.5ZM276.5 211.5H522.8A301 301 0 0 1 522.8 813.5H276.5Z"
      />
      <path
        fill="#FFFFFF"
        d="M176.2 316.5L350.9 512.5L176.2 708.5H312.4L487.1 512.5L312.4 316.5Z"
      />
      <path
        style={{ fill: "var(--color-secondary-strong)" }}
        d="M213 333L373 512.5L213 692H305L465 512.5L305 333Z"
      />
      <path
        fill="#FFFFFF"
        d="M427.1 608.5L357.6 710.5H584.3L655.3 608.5Z"
      />
      <path
        style={{ fill: "var(--color-secondary-strong)" }}
        d="M435.8 625H623.7L575.7 694H388.8Z"
      />
    </svg>
  )
}
