import { jsx as _jsx } from "react/jsx-runtime";
import { ResourcePage } from '../components/resource/ResourcePage';
const columns = [
    { key: 'warehouse_name', header: 'Warehouse' },
    { key: 'location', header: 'Location' },
    { key: 'capacity', header: 'Capacity' },
    { key: 'current_occupancy', header: 'Occupancy' },
    { key: 'manager', header: 'Manager' }
];
export function WarehousesPage() {
    return (_jsx(ResourcePage, { title: "Warehouses", description: "Track facility capacity, managers, and storage occupancy in real time.", endpoint: "/warehouses", columns: columns, rowKey: (row) => row.id, searchPlaceholder: "Search warehouses", addLabel: "New warehouse", emptyTitle: "No warehouses yet", emptyDescription: "Create warehouse records to manage capacity and inventory distribution.", fields: [
            { name: 'warehouse_name', label: 'Warehouse name', type: 'text' },
            { name: 'location', label: 'Location', type: 'text' },
            { name: 'capacity', label: 'Capacity', type: 'number' },
            { name: 'manager', label: 'Manager', type: 'text' },
            { name: 'current_occupancy', label: 'Current occupancy', type: 'number' },
            { name: 'products_stored', label: 'Products stored', type: 'number' }
        ] }));
}
