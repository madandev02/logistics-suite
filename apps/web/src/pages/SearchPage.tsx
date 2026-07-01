import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';

type SearchResult = { id: string; label: string; type: string; status?: string; city?: string; destination?: string; sku?: string; plate_number?: string; vehicle_type?: string; license_number?: string };

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const { data } = useApi<SearchResult[]>(query ? `/search?q=${encodeURIComponent(query)}` : '/search?q=__', [query]);

  const grouped = useMemo(() => data ?? [], [data]);

  if (!query) return <EmptyState title="Search the operations surface" description="Use the search bar above to find clients, orders, products, drivers, and vehicles." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Search</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Results for “{query}”</h1>
      </div>
      <Card>
        <CardHeader><div className="text-sm font-medium text-white">Global results</div></CardHeader>
        <CardBody className="space-y-3">
          {grouped.length ? grouped.map((item) => (
            <div key={`${item.type}-${item.id}`} className="rounded-xl2 border border-brand-border bg-white/3 px-4 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">{item.label}</div>
                  <div className="mt-1 text-xs text-brand-secondary">{item.city ?? item.destination ?? item.sku ?? item.license_number ?? item.vehicle_type ?? 'Operational record'}</div>
                </div>
                <Badge tone="primary">{item.type}</Badge>
              </div>
            </div>
          )) : <EmptyState title="No results found" description="Try a different term or search across another module." />}
        </CardBody>
      </Card>
    </div>
  );
}