import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type IconBoxProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Contenedor de icono unificado — mismo fondo, borde y color en claro/oscuro.
 * El tamaño se ajusta vía className (tailwind-merge resuelve conflictos).
 */
export function IconBox({ children, className }: IconBoxProps) {
  return (
    <div
      className={cn(
        'flex size-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/15 text-primary-strong shadow-sm shrink-0 transition-[transform,background-color,color,border-color] duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}
