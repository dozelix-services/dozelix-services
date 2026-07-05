import { Card } from '@/components/ui/Card'

type CaseStudyPreviewProps = {
  title: string;
  summary: string;
};

export function CaseStudyPreview({ title, summary }: CaseStudyPreviewProps) {
  return (
    <Card>
      <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-[#00ff41]">{title}</h3>
      <p className="mt-3 text-sm text-[#999999] font-mono">{summary}</p>
    </Card>
  );
}
