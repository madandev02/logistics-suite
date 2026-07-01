import { Card } from '../ui/Card';

export function SectionCard({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-app-border px-5 py-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">{title}</h3>
        {action}
      </div>
      <div>{children}</div>
    </Card>
  );
}