import type { ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return <span className="inline-flex border border-border bg-card px-3 py-1 font-mono text-xs font-normal uppercase tracking-[0.2em] text-muted-foreground">{children}</span>;
}
