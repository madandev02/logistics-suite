import { Card } from '../ui/Card';

export function StatsGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{children}</div>;
}

type StatCardProps = {
  title?: string;
  label?: string;
  value: string | number;
  description?: string;
  tone?: 'default' | 'success' | 'primary' | 'warning';
};

export function StatCard({ title, label, value, description }: StatCardProps) {
  const resolvedTitle = title ?? label ?? '';
  return (
    <Card className="p-5">
      <p className="text-sm text-app-muted">{resolvedTitle}</p>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-white">{value}</p>
      {description ? <p className="mt-2 text-sm text-app-muted">{description}</p> : null}
    </Card>
  );
}