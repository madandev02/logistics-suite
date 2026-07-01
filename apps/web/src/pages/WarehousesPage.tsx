import { ResourcePage } from '../components/resource/ResourcePage';
import type { TableColumn } from '../components/ui/DataTable';

type WarehouseRow = { id: string; warehouse_name: string; location: string; capacity: number; manager: string; current_occupancy: number; products_stored: number };

const columns: TableColumn<WarehouseRow>[] = [
  { key: 'warehouse_name', header: 'Warehouse' },
  { key: 'location', header: 'Location' },
  { key: 'capacity', header: 'Capacity' },
  { key: 'current_occupancy', header: 'Occupancy' },
  { key: 'manager', header: 'Manager' }
];

export function WarehousesPage() {
  return (
    <ResourcePage<WarehouseRow>
      title="Warehouses"
      description="Track facility capacity, managers, and storage occupancy in real time."
      endpoint="/warehouses"
      columns={columns}
      rowKey={(row) => row.id}
      searchPlaceholder="Search warehouses"
      addLabel="New warehouse"
      emptyTitle="No warehouses yet"
      emptyDescription="Create warehouse records to manage capacity and inventory distribution."
      fields={[
        { name: 'warehouse_name', label: 'Warehouse name', type: 'text' },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'capacity', label: 'Capacity', type: 'number' },
        { name: 'manager', label: 'Manager', type: 'text' },
        { name: 'current_occupancy', label: 'Current occupancy', type: 'number' },
        { name: 'products_stored', label: 'Products stored', type: 'number' }
      ]}
    />
  );
}