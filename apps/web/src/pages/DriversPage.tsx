import { ResourcePage } from '../components/resource/ResourcePage';
import type { TableColumn } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';

type DriverRow = { id: string; photo_url?: string; full_name: string; license_number: string; phone: string; email: string; status: string; availability: string; performance_score: number; assigned_deliveries: number };

const columns: TableColumn<DriverRow>[] = [
  { key: 'full_name', header: 'Driver' },
  { key: 'license_number', header: 'License' },
  { key: 'availability', header: 'Availability' },
  { key: 'performance_score', header: 'Score' },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'available' ? 'success' : row.status === 'on_delivery' ? 'primary' : 'neutral'}>{row.status}</Badge> }
];

export function DriversPage() {
  return (
    <ResourcePage<DriverRow>
      title="Drivers"
      description="Maintain driver profiles, licenses, availability, and route performance."
      endpoint="/drivers"
      columns={columns}
      rowKey={(row) => row.id}
      searchPlaceholder="Search drivers"
      addLabel="New driver"
      emptyTitle="No drivers yet"
      emptyDescription="Add driver records to start assigning deliveries and managing availability."
      fields={[
        { name: 'photo_url', label: 'Photo URL', type: 'text' },
        { name: 'full_name', label: 'Full name', type: 'text' },
        { name: 'license_number', label: 'License number', type: 'text' },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'status', label: 'Status', type: 'select', options: [{ label: 'available', value: 'available' }, { label: 'on_delivery', value: 'on_delivery' }, { label: 'offline', value: 'offline' }] },
        { name: 'availability', label: 'Availability', type: 'select', options: [{ label: 'available', value: 'available' }, { label: 'busy', value: 'busy' }, { label: 'off_duty', value: 'off_duty' }] },
        { name: 'performance_score', label: 'Performance score', type: 'number' },
        { name: 'assigned_deliveries', label: 'Assigned deliveries', type: 'number' }
      ]}
    />
  );
}