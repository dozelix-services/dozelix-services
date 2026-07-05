import { Card } from '@/components/ui/Card'

type ServiceCardProps = {
  title: string;
  description: string;
};

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <Card>
      <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground font-mono">{description}</p>
    </Card>
  );
}
