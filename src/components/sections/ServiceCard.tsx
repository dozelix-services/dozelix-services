import { Card } from '@/components/ui/Card'
import type { ComponentType } from 'react'

type ServiceCardProps = {
  title: string;
  description: string;
  example: string;
  icon?: ComponentType<{ className?: string }>;
  label?: string;
};

export function ServiceCard({
  title,
  description,
  example,
  icon: Icon,
  label = "Enfoque Práctico",
}: ServiceCardProps) {
  return (
    <Card className="flex flex-col justify-between group h-full">
      <div>
        {Icon && (
          <div className="mb-6 inline-flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-primary/10 backdrop-blur-md border border-primary/15 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-105 shadow-sm">
            <Icon className="size-6 sm:size-7" />
          </div>
        )}
        <h3 className="mb-3 text-lg sm:text-xl font-bold tracking-tight text-foreground leading-snug">
          {title}
        </h3>
        <p className="mb-6 text-sm sm:text-[15px] leading-relaxed text-muted-foreground font-normal">
          {description}
        </p>
      </div>
      <div className="mt-auto border-t border-border/20 pt-5">
        <span className="mb-2 inline-block rounded-md bg-primary/10 backdrop-blur-md border border-primary/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
          {label}
        </span>
        <p className="text-xs sm:text-sm leading-relaxed text-foreground/80 font-normal">
          {example}
        </p>
      </div>
    </Card>
  );
}
