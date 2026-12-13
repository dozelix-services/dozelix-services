type LogoMarkProps = {
  className?: string
}

// Marca dozelix Services: «D» mayúscula geométrica + punto jade sobre
// azul rey. Misma construcción que public/brand/mark.svg — ver
// docs/identidad-marca.md. Decorativa: el texto de la marca va al lado.
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="#2455DB" />
      <path fillRule="evenodd" fill="#FFFFFF" d="M16 14h18a18 18 0 0 1 0 36H16zM27 25h7a7 7 0 0 1 0 14h-7z" />
      <circle cx="56" cy="46" r="3" fill="#35C9A7" />
    </svg>
  )
}
