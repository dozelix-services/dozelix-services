import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = '' }: CardProps) {
  return <div className={`border border-border bg-card p-4 md:p-6 transition-colors duration-200 hover:border-primary ${className}`}>{children}</div>;
}
