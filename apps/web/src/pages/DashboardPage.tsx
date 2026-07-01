import { useMemo } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock3, PackageSearch, Truck, Warehouse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { PageHeader } from '../components/layout/PageHeader';
import { StatsGrid, StatCard } from '../components/layout/StatsGrid';
import { SectionCard } from '../components/layout/SectionCard';
import { Card } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { Badge } from '../components/ui/Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

type DashboardSummary = {
  todaysDeliveries: number;
  pendingOrders: number;
  completedDeliveries: number;
  activeDrivers: number;
  vehiclesAvailable: number;
  lowStockProducts: number;
  ordersThisWeek: Array<{ label: string; value: number }>;
  warehouseCapacity: Array<{ label: string; occupancy: number; capacity: number }>;
  recentActivity: Array<{ id: string; action: string; summary: string; created_at: string }>;
  lowStockItems: Array<{ id: string; sku: string; product_name: string; current_stock: number; minimum_stock: number }>;
  recentClients: Array<{ id: string; company_name: string; contact_person: string; status: string }>;
  upcomingDeliveries: Array<{ id: string; order_number: string; company_name: string; status: string; delivery_date: string; delivery_notes: string }>;
  ordersByStatus: Array<{ status: string; value: number }>;
  deliveryStatus: Array<{ status: string; value: number }>;
};

export function DashboardPage() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useApi<DashboardSummary>('/dashboard/summary', []);
  const deliveryChartData = useMemo(() => data?.deliveryStatus ?? [], [data]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Live operational snapshot sourced from PostgreSQL. Every metric is tied to the business data model, so the interface feels like software a logistics company could actually use."
        actionLabel="Create order"
        onAction={() => navigate('/orders')}
      />

      {error ? <Card className="p-4 text-sm text-red-200">{error}</Card> : null}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="h-28" />)}
        </div>
      ) : (
        <>
          <StatsGrid>
            <StatCard title="Today's Deliveries" value={String(data?.todaysDeliveries ?? 0)} description="Deliveries scheduled for today" />
            <StatCard title="Pending Orders" value={String(data?.pendingOrders ?? 0)} description="Orders still waiting to be dispatched" />
            <StatCard title="Completed Deliveries" value={String(data?.completedDeliveries ?? 0)} description="Fulfilled deliveries recorded in PostgreSQL" />
            <StatCard title="Active Drivers" value={String(data?.activeDrivers ?? 0)} description="Drivers currently available for assignments" />
          </StatsGrid>

          <div className="grid gap-4 xl:grid-cols-3">
            <SectionCard title="Delivery Status Chart">
              <div className="h-80 p-5">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={deliveryChartData} dataKey="value" nameKey="status" innerRadius={70} outerRadius={110} paddingAngle={4}>
                      {deliveryChartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#2563EB' : index === 1 ? '#22C55E' : '#F59E0B'} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#111C2D', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14, color: '#fff' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>

            <SectionCard title="Orders by Status">
              <div className="h-80 p-5">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.ordersByStatus ?? []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
                    <XAxis dataKey="status" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip contentStyle={{ background: '#111C2D', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14, color: '#fff' }} />
                    <Bar dataKey="value" fill="#2563EB" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>

            <SectionCard title="Orders This Week">
              <div className="h-80 p-5">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.ordersThisWeek ?? []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
                    <XAxis dataKey="label" stroke="#94A3B8" />
                    <YAxis stroke="#94A3B8" />
                    <Tooltip contentStyle={{ background: '#111C2D', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14, color: '#fff' }} />
                    <Line type="monotone" dataKey="value" stroke="#22C55E" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.2fr,0.8fr]">
            <SectionCard title="Latest Deliveries">
              <div className="overflow-x-auto">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableHeader>Order</TableHeader>
                      <TableHeader>Client</TableHeader>
                      <TableHeader>Status</TableHeader>
                      <TableHeader>Delivery Date</TableHeader>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(data?.upcomingDeliveries ?? []).map((delivery) => (
                      <TableRow key={delivery.id}>
                        <TableCell className="font-medium text-white">{delivery.order_number}</TableCell>
                        <TableCell>{delivery.company_name}</TableCell>
                        <TableCell><StatusBadge status={delivery.status} /></TableCell>
                        <TableCell>{new Date(delivery.delivery_date).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </SectionCard>

            <SectionCard title="Quick Actions">
              <div className="grid gap-3 p-5">
                <QuickAction icon={<ArrowRight className="h-4 w-4" />} label="Create order" sublabel="Dispatch a new shipment" />
                <QuickAction icon={<Truck className="h-4 w-4" />} label="Assign delivery" sublabel="Match a driver and vehicle" />
                <QuickAction icon={<Warehouse className="h-4 w-4" />} label="Update inventory" sublabel="Record stock movement" />
                <QuickAction icon={<PackageSearch className="h-4 w-4" />} label="Review low stock" sublabel="Open replenishment alerts" />
              </div>
            </SectionCard>
          </div>

          <div className="grid gap-4 xl:grid-cols-3">
            <SectionCard title="Low Stock Products">
              <div className="space-y-3 p-5">
                {(data?.lowStockItems ?? []).map((item) => (
                  <div key={item.id} className="rounded-xl border border-app-border bg-white/3 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{item.product_name}</p>
                        <p className="text-sm text-app-muted">{item.sku}</p>
                      </div>
                      <Badge variant="warning">Low stock</Badge>
                    </div>
                    <p className="mt-3 text-sm text-app-muted">Current stock {item.current_stock} of minimum {item.minimum_stock}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Recent Clients">
              <div className="space-y-3 p-5">
                {(data?.recentClients ?? []).map((client) => (
                  <div key={client.id} className="flex items-center justify-between rounded-xl border border-app-border bg-white/3 p-4">
                    <div>
                      <p className="font-medium text-white">{client.company_name}</p>
                      <p className="text-sm text-app-muted">{client.contact_person}</p>
                    </div>
                    <Badge variant={client.status === 'active' ? 'success' : 'muted'}>{client.status}</Badge>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Recent Activity">
              <div className="space-y-3 p-5">
                {(data?.recentActivity ?? []).map((activity) => (
                  <div key={activity.id} className="flex gap-3 rounded-xl border border-app-border bg-white/3 p-4">
                    <div className="mt-0.5 rounded-full bg-blue-500/15 p-2 text-blue-300"><CheckCircle2 className="h-4 w-4" /></div>
                    <div>
                      <p className="text-sm font-medium text-white">{activity.summary}</p>
                      <p className="mt-1 text-xs text-app-muted">{new Date(activity.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <SectionCard title="Warehouse Capacity">
              <div className="space-y-4 p-5">
                {(data?.warehouseCapacity ?? []).map((warehouse) => {
                  const percentage = Math.round((warehouse.occupancy / warehouse.capacity) * 100);
                  return (
                    <div key={warehouse.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-white">{warehouse.label}</span>
                        <span className="text-app-muted">{percentage}% used</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5">
                        <div className="h-2 rounded-full bg-app-primary" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="Notifications Preview">
              <div className="space-y-3 p-5">
                <NotificationRow icon={<Clock3 className="h-4 w-4" />} title="Upcoming deliveries" description="View deliveries scheduled for the next 24 hours." />
                <NotificationRow icon={<AlertTriangle className="h-4 w-4" />} title="Delayed delivery" description="Monitor exceptions before they impact customers." />
                <NotificationRow icon={<Warehouse className="h-4 w-4" />} title="Low stock" description="Replenish inventory before reaching critical levels." />
              </div>
            </SectionCard>
          </div>
        </>
      )}
    </div>
  );
}

function NotificationRow({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex gap-3 rounded-xl border border-app-border bg-white/3 p-4">
      <div className="rounded-full bg-white/5 p-2 text-white">{icon}</div>
      <div>
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="mt-1 text-sm text-app-muted">{description}</p>
      </div>
    </div>
  );
}

function QuickAction({ icon, label, sublabel }: { icon: React.ReactNode; label: string; sublabel: string }) {
  return (
    <button className="flex items-center gap-3 rounded-xl border border-app-border bg-white/3 px-4 py-4 text-left transition hover:bg-white/6">
      <div className="rounded-full bg-blue-500/15 p-2 text-blue-300">{icon}</div>
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-sm text-app-muted">{sublabel}</p>
      </div>
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (['delivered', 'completed', 'active', 'available'].includes(status)) return <Badge variant="success">{status}</Badge>;
  if (['delayed', 'warning', 'low_stock'].includes(status)) return <Badge variant="warning">{status}</Badge>;
  if (['cancelled', 'maintenance'].includes(status)) return <Badge variant="danger">{status}</Badge>;
  return <Badge>{status}</Badge>;
}