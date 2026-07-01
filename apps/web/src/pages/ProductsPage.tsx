import { ResourcePage } from '../components/resource/ResourcePage';
import type { TableColumn } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';

type ProductRow = {
  id: string;
  sku: string;
  barcode: string;
  product_name: string;
  category_id: string;
  weight_kg: number;
  dimensions: string;
  description: string;
  current_stock: number;
  minimum_stock: number;
  status: string;
};

const columns: TableColumn<ProductRow>[] = [
  { key: 'sku', header: 'SKU' },
  { key: 'product_name', header: 'Product' },
  { key: 'current_stock', header: 'Stock' },
  { key: 'minimum_stock', header: 'Minimum' },
  { key: 'status', header: 'Status', render: (row) => <Badge tone={row.status === 'low_stock' ? 'warning' : row.status === 'active' ? 'success' : 'neutral'}>{row.status}</Badge> }
];

export function ProductsPage() {
  return (
    <ResourcePage<ProductRow>
      title="Products"
      description="Maintain SKU-level catalog data, stock thresholds, and product metadata."
      endpoint="/products"
      columns={columns}
      rowKey={(row) => row.id}
      searchPlaceholder="Search products"
      addLabel="New product"
      emptyTitle="No products yet"
      emptyDescription="Add products to connect inventory, orders, and warehouse operations."
      fields={[
        { name: 'sku', label: 'SKU', type: 'text' },
        { name: 'barcode', label: 'Barcode', type: 'text' },
        { name: 'product_name', label: 'Product name', type: 'text' },
        { name: 'category_id', label: 'Category ID', type: 'text' },
        { name: 'weight_kg', label: 'Weight (kg)', type: 'number' },
        { name: 'dimensions', label: 'Dimensions', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'current_stock', label: 'Current stock', type: 'number' },
        { name: 'minimum_stock', label: 'Minimum stock', type: 'number' },
        { name: 'status', label: 'Status', type: 'select', options: [{ label: 'active', value: 'active' }, { label: 'low_stock', value: 'low_stock' }, { label: 'inactive', value: 'inactive' }] }
      ]}
    />
  );
}