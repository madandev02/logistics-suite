import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
import { useApi } from '../hooks/useApi';

type Movement = { id: string; movement_type: string; quantity: number; reference: string; notes?: string; occurred_at: string; product_name: string; sku: string; warehouse_name: string };

export function InventoryPage() {
  const movements = useApi<Movement[]>('/inventory/movements', []);
  const alerts = useApi<Array<{ id: string; sku: string; product_name: string; current_stock: number; minimum_stock: number }>>('/inventory/alerts', []);

  if (!movements.data && !movements.isLoading && !alerts.data) {
    return <EmptyState title="Inventory unavailable" description="The inventory dashboard could not be loaded." actionLabel="Retry" onAction={() => window.location.reload()} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Inventory</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Stock movement control</h1>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><div className="text-sm font-medium text-white">Low stock alerts</div></CardHeader>
          <CardBody className="space-y-3">
            {alerts.data?.length ? alerts.data.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl2 border border-brand-border bg-white/3 px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-white">{item.product_name}</div>
                  <div className="text-xs text-brand-secondary">SKU {item.sku}</div>
                </div>
                <Badge tone="warning">{item.current_stock}/{item.minimum_stock}</Badge>
              </div>
            )) : <EmptyState title="No stock alerts" description="Inventory is currently above minimum thresholds." />}
          </CardBody>
        </Card>

        <Card>
          <CardHeader><div className="text-sm font-medium text-white">Stock movements</div></CardHeader>
          <CardBody className="space-y-3">
            {movements.data?.length ? movements.data.map((movement) => (
              <div key={movement.id} className="rounded-xl2 border border-brand-border bg-white/3 px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-white">{movement.product_name}</div>
                    <div className="text-xs text-brand-secondary">{movement.warehouse_name} · {movement.reference}</div>
                  </div>
                  <Badge tone={movement.movement_type === 'incoming' ? 'success' : movement.movement_type === 'outgoing' ? 'danger' : 'neutral'}>{movement.movement_type}</Badge>
                </div>
              </div>
            )) : <EmptyState title="No movements yet" description="Inventory transactions will appear here after operations are processed." />}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}