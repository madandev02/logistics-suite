import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Settings</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Company profile and access control</h1>
      </div>

      <Card>
        <CardHeader><div className="text-sm font-medium text-white">Current user</div></CardHeader>
        <CardBody className="space-y-3 text-sm text-brand-secondary">
          <div>Name: <span className="text-white">{user?.fullName ?? 'Unknown'}</span></div>
          <div>Email: <span className="text-white">{user?.email ?? 'Unknown'}</span></div>
          <div>Role: <Badge tone="primary">{user?.role ?? 'Unknown'}</Badge></div>
        </CardBody>
      </Card>
    </div>
  );
}