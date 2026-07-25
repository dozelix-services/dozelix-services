import { Card } from '@/components/ui/Card'

type ServiceCardProps = {
  title: string;
  description: string;
  example: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export function ServiceCard({ title, description, example, icon: Icon }: ServiceCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        {Icon && <Icon className="size-6 text-primary shrink-0" />}
        <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground font-mono leading-relaxed">{description}</p>
      <p className="mt-3 text-xs text-muted-foreground/70 font-mono leading-relaxed">{example}</p>
    </Card>
  );
}
