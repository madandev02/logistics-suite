import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { StatCard } from '../components/layout/StatsGrid';
import { EmptyState } from '../components/ui/empty-state';
import { useApi } from '../hooks/useApi';
import { MiniAreaChart } from '../components/charts/MiniAreaChart';
import { MiniBarChart } from '../components/charts/MiniBarChart';
import { formatCurrency } from '../utils';

type Reports = {
  ordersPerMonth: Array<{ label: string; value: number }>;
  deliveriesCompleted: Array<{ label: string; value: number }>;
  pendingDeliveries: Array<{ label: string; value: number }>;
  topClients: Array<{ label: string; value: number }>;
  inventoryValue: number;
  lowStockProducts: Array<{ label: string; value: number }>;
  fleetUtilization: Array<{ label: string; value: number }>;
  warehouseOccupancy: Array<{ label: string; value: number }>;
  driverPerformance: Array<{ label: string; value: number }>;
  monthlyOperationsSummary: { totalOrders: number; totalDeliveries: number; totalClients: number; totalProducts: number };
};

export function ReportsPage() {
  const { data } = useApi<Reports>('/reports/overview', []);

  if (!data) return <EmptyState title="Reports unavailable" description="Operational reports could not be loaded." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Reports</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Operational analytics</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Inventory Value" value={formatCurrency(data.inventoryValue)} />
        <StatCard label="Total Orders" value={data.monthlyOperationsSummary.totalOrders} tone="success" />
        <StatCard label="Total Deliveries" value={data.monthlyOperationsSummary.totalDeliveries} tone="primary" />
        <StatCard label="Total Products" value={data.monthlyOperationsSummary.totalProducts} tone="warning" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><div className="text-sm font-medium text-white">Orders per month</div></CardHeader>
          <CardBody><MiniAreaChart data={data.ordersPerMonth} /></CardBody>
        </Card>
        <Card>
          <CardHeader><div className="text-sm font-medium text-white">Driver performance</div></CardHeader>
          <CardBody><MiniBarChart data={data.driverPerformance} /></CardBody>
        </Card>
      </div>
    </div>
  );
}