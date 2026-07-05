import { Card } from '@/components/ui/Card'

type CaseStudyPreviewProps = {
  title: string;
  summary: string;
};

export function CaseStudyPreview({ title, summary }: CaseStudyPreviewProps) {
  return (
    <Card>
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-slate-600">{summary}</p>
    </Card>
  );
}
