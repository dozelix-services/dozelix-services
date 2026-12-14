import { cn } from "@/lib/utils"

/**
 * Marca gráfica dozelix Services: «D» mayúscula + «>_» de terminal
 * (vectorizada desde una imagen de Gemini, 2026-12-14; archivos
 * canónicos en `public/brand/mark*.svg`). El contorno usa el token
 * foreground para seguir el tema: tinta sobre claro, papel sobre
 * oscuro, sin cargar una segunda imagen por tema.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="251 176 603 648"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <path
        fillRule="evenodd"
        fill="#6475CE"
        stroke="var(--color-foreground)"
        strokeWidth="8"
        strokeLinejoin="round"
        d="M270 195H515C710 195 835 315 835 500C835 685 710 805 515 805H270ZM355 275V725H510C660 725 745 635 745 500C745 365 660 275 510 275Z"
      />
      <path
        fill="#45B890"
        stroke="var(--color-foreground)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M340 375C350 365 368 365 378 377L478 482C488 492 488 508 478 518L378 623C368 635 350 635 340 625C329 615 329 598 340 586L422 500L340 414C329 402 329 385 340 375Z"
      />
      <rect
        x="440"
        y="582"
        width="165"
        height="52"
        rx="26"
        fill="#45B890"
        stroke="var(--color-foreground)"
        strokeWidth="10"
      />
    </svg>
  )
}
