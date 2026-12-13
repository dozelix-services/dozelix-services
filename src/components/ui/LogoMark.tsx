type LogoMarkProps = {
  className?: string
}

// Marca dozelix Services: «d» minúscula geométrica + punto jade sobre
// azul rey. Misma construcción que public/brand/mark.svg — ver
// docs/identidad-marca.md. Decorativa: el texto de la marca va al lado.
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="14" fill="#2455DB" />
      <rect x="19" y="13" width="10" height="38" rx="2" fill="#FFFFFF" />
      <circle cx="34" cy="38" r="13" fill="#FFFFFF" />
      <circle cx="34" cy="38" r="6.5" fill="#2455DB" />
      <circle cx="52" cy="47" r="3.5" fill="#35C9A7" />
    </svg>
  )
}
