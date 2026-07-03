import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function Button({ children, variant = 'primary' }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition';
  const styles =
    variant === 'primary'
      ? `${base} bg-slate-900 text-white hover:bg-slate-700`
      : `${base} border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`;

  return <button className={styles}>{children}</button>;
}
