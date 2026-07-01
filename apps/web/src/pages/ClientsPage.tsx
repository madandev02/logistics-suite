import { ResourcePage } from '../components/resource/ResourcePage';
import type { TableColumn } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';

type ClientRow = {
  id: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  city: string;
  country: string;
  status: string;
  notes?: string;
};

const columns: TableColumn<ClientRow>[] = [
  { key: 'company_name', header: 'Company' },
  { key: 'contact_person', header: 'Contact' },
  { key: 'phone', header: 'Phone' },
  { key: 'email', header: 'Email' },
  { key: 'city', header: 'City' },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'active' ? 'success' : 'neutral'}>{row.status}</Badge> }
];

export function ClientsPage() {
  return (
    <ResourcePage<ClientRow>
      title="Clients"
      description="Manage customer companies, billing contacts, and operational notes."
      endpoint="/clients"
      columns={columns}
      rowKey={(row) => row.id}
      searchPlaceholder="Search clients"
      addLabel="New client"
      emptyTitle="No clients yet"
      emptyDescription="Create client records to start building operational orders and recurring deliveries."
      fields={[
        { name: 'company_name', label: 'Company name', type: 'text' },
        { name: 'contact_person', label: 'Contact person', type: 'text' },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'address', label: 'Address', type: 'text' },
        { name: 'city', label: 'City', type: 'text' },
        { name: 'country', label: 'Country', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: [{ label: 'active', value: 'active' }, { label: 'inactive', value: 'inactive' }] },
        { name: 'notes', label: 'Notes', type: 'textarea' }
      ]}
    />
  );
}