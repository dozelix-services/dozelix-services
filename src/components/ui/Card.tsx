import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
};

// Anti-SLOP: superficie sólida y plana, sin sombra difusa ni elevación al
// hover. La dirección es catálogo de tienda (docs/diseno-anti-slop.md):
// el foco va en SKU, plazo y público, no en efectos.
export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card p-6 sm:p-8',
        className
      )}
    >
      {children}
    </div>
  );
}
