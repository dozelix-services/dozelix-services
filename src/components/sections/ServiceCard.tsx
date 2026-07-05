import { Card } from '@/components/ui/Card'

type ServiceCardProps = {
  title: string;
  description: string;
};

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <Card>
      <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-[#00ff41]">{title}</h3>
      <p className="mt-3 text-sm text-[#999999] font-mono">{description}</p>
    </Card>
  );
}
