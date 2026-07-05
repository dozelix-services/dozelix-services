import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = '' }: CardProps) {
  return <div className={`border border-[#2d2d2d] bg-[#111111] p-6 transition-colors duration-200 hover:border-[#00ff41] ${className}`}>{children}</div>;
}
