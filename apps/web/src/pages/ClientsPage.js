import { jsx as _jsx } from "react/jsx-runtime";
import { ResourcePage } from '../components/resource/ResourcePage';
import { Badge } from '../components/ui/Badge';
const columns = [
    { key: 'company_name', header: 'Company' },
    { key: 'contact_person', header: 'Contact' },
    { key: 'phone', header: 'Phone' },
    { key: 'email', header: 'Email' },
    { key: 'city', header: 'City' },
    { key: 'status', header: 'Status', render: (row) => _jsx(Badge, { tone: row.status === 'active' ? 'success' : 'neutral', children: row.status }) }
];
export function ClientsPage() {
    return (_jsx(ResourcePage, { title: "Clients", description: "Manage customer companies, billing contacts, and operational notes.", endpoint: "/clients", columns: columns, rowKey: (row) => row.id, searchPlaceholder: "Search clients", addLabel: "New client", emptyTitle: "No clients yet", emptyDescription: "Create client records to start building operational orders and recurring deliveries.", fields: [
            { name: 'company_name', label: 'Company name', type: 'text' },
            { name: 'contact_person', label: 'Contact person', type: 'text' },
            { name: 'phone', label: 'Phone', type: 'text' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'address', label: 'Address', type: 'text' },
            { name: 'city', label: 'City', type: 'text' },
            { name: 'country', label: 'Country', type: 'text' },
            { name: 'status', label: 'Status', type: 'select', options: [{ label: 'active', value: 'active' }, { label: 'inactive', value: 'inactive' }] },
            { name: 'notes', label: 'Notes', type: 'textarea' }
        ] }));
}
