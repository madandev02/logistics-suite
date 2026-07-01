import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';

type NotificationRow = { id: string; type: string; title: string; body: string; is_read: boolean; created_at: string };

export function NotificationsPage() {
  const { data } = useApi<NotificationRow[]>('/notifications', []);

  if (!data?.length) return <EmptyState title="No notifications" description="Operational alerts and reminders will show up here." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Notifications</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Operational alerts</h1>
      </div>

      <Card>
        <CardHeader><div className="text-sm font-medium text-white">Alert inbox</div></CardHeader>
        <CardBody className="space-y-3">
          {data.map((notification) => (
            <div key={notification.id} className="rounded-xl2 border border-brand-border bg-white/3 px-4 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">{notification.title}</div>
                  <div className="mt-1 text-sm text-brand-secondary">{notification.body}</div>
                </div>
                <Badge tone={notification.is_read ? 'neutral' : 'primary'}>{notification.type}</Badge>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}