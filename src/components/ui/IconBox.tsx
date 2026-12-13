import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type IconBoxProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Contenedor de icono sobrio: borde y fondo neutros, sin tinte de marca
 * ni sombra (anti-SLOP). El tamaño se ajusta vía className
 * (tailwind-merge resuelve conflictos).
 */
export function IconBox({ children, className }: IconBoxProps) {
  return (
    <div
      className={cn(
        'flex size-12 items-center justify-center rounded-md border border-border bg-background text-primary-strong shrink-0',
        className
      )}
    >
      {children}
    </div>
  );
}
