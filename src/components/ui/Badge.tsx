import type { ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return <span className="inline-flex border border-[#2d2d2d] bg-[#111111] px-3 py-1 font-mono text-xs font-normal uppercase tracking-[0.2em] text-[#999999]">{children}</span>;
}
