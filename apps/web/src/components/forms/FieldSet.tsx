import type { ReactNode } from 'react';

export function FieldSet({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <div className="space-y-4 rounded-[14px] border border-brand-border bg-brand-card p-5">
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {description ? <p className="mt-1 text-sm text-brand-secondary">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}