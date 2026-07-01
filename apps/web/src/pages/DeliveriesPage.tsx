import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';

type DeliveryRow = { id: string; status: string; departure_time?: string; arrival_time?: string; delivery_notes?: string; order_number: string; destination: string; delivery_date: string; client_name: string; driver_name?: string; plate_number?: string; vehicle_type?: string };

export function DeliveriesPage() {
  const { data } = useApi<DeliveryRow[]>('/deliveries', []);

  if (!data?.length) return <EmptyState title="No deliveries yet" description="Create orders to populate delivery assignments and status tracking." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Deliveries</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dispatch and route status</h1>
      </div>

      <Card>
        <CardHeader><div className="text-sm font-medium text-white">Delivery board</div></CardHeader>
        <CardBody className="space-y-3">
          {data.map((delivery) => (
            <div key={delivery.id} className="rounded-xl2 border border-brand-border bg-white/3 px-4 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">{delivery.order_number}</div>
                  <div className="mt-1 text-sm text-brand-secondary">{delivery.client_name} · {delivery.destination}</div>
                  <div className="mt-1 text-xs text-brand-secondary">{delivery.driver_name ?? 'Unassigned'} · {delivery.vehicle_type ?? 'No vehicle'}</div>
                </div>
                <Badge tone={delivery.status === 'delivered' ? 'success' : delivery.status === 'delayed' ? 'warning' : delivery.status === 'cancelled' ? 'danger' : 'primary'}>{delivery.status}</Badge>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}