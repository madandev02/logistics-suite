import { jsx as _jsx } from "react/jsx-runtime";
import { ResourcePage } from '../components/resource/ResourcePage';
import { Badge } from '../components/ui/Badge';
const columns = [
    { key: 'plate_number', header: 'Plate' },
    { key: 'vehicle_type', header: 'Type' },
    { key: 'brand', header: 'Brand' },
    { key: 'model', header: 'Model' },
    { key: 'status', header: 'Status', render: (row) => _jsx(Badge, { tone: row.status === 'available' ? 'success' : row.status === 'maintenance' ? 'warning' : 'primary', children: row.status }) }
];
export function VehiclesPage() {
    return (_jsx(ResourcePage, { title: "Vehicles", description: "Monitor fleet assets, maintenance dates, and assignment status.", endpoint: "/vehicles", columns: columns, rowKey: (row) => row.id, searchPlaceholder: "Search vehicles", addLabel: "New vehicle", emptyTitle: "No vehicles yet", emptyDescription: "Add vehicles to coordinate deliveries and driver assignments.", fields: [
            { name: 'vehicle_type', label: 'Vehicle type', type: 'text' },
            { name: 'plate_number', label: 'Plate number', type: 'text' },
            { name: 'brand', label: 'Brand', type: 'text' },
            { name: 'model', label: 'Model', type: 'text' },
            { name: 'capacity_kg', label: 'Capacity (kg)', type: 'number' },
            { name: 'fuel_type', label: 'Fuel type', type: 'text' },
            { name: 'status', label: 'Status', type: 'select', options: [{ label: 'available', value: 'available' }, { label: 'in_transit', value: 'in_transit' }, { label: 'maintenance', value: 'maintenance' }] },
            { name: 'maintenance_date', label: 'Maintenance date', type: 'date' },
            { name: 'assigned_driver_id', label: 'Assigned driver ID', type: 'text' }
        ] }));
}
