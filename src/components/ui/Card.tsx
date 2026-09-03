import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-border/50 bg-card/40 backdrop-blur-xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-primary/30 hover:bg-card/50 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  );
}
