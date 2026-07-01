import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
import { Modal } from '../components/forms/Modal';
import { Input, Select, TextArea } from '../components/ui/Input';
import api from '../services/api';

type OrderRow = { id: string; order_number: string; destination: string; priority: string; delivery_date: string; status: string; client_name: string; warehouse_name: string; item_count: number; notes?: string };

export function OrdersPage() {
  const { data, setData } = useApi<OrderRow[]>('/orders', []);
  const [open, setOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [clientId, setClientId] = useState('');
  const [warehouseId, setWarehouseId] = useState('');
  const [destination, setDestination] = useState('');
  const [priority, setPriority] = useState('high');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [itemProductId, setItemProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unitWeight, setUnitWeight] = useState('1');

  async function createOrder() {
    await api.post('/orders', {
      orderNumber,
      clientId,
      warehouseId,
      destination,
      priority,
      deliveryDate,
      notes,
      items: [{ productId: itemProductId, quantity: Number(quantity), unitWeightKg: Number(unitWeight) }]
    });

    const refreshed = await api.get('/orders');
    setData(refreshed.data.data ?? []);
    setOpen(false);
  }

  if (!data?.length) {
    return <EmptyState title="No orders yet" description="Create the first order to start scheduling deliveries and inventory movement." actionLabel="Create order" onAction={() => setOpen(true)} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-secondary">Orders</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">The operational heart of Logistics Suite</h1>
        </div>
        <Button onClick={() => setOpen(true)}>Create order</Button>
      </div>

      <Card>
        <CardHeader><div className="text-sm font-medium text-white">All orders</div></CardHeader>
        <CardBody className="space-y-3">
          {data?.map((order) => (
            <div key={order.id} className="rounded-xl2 border border-brand-border bg-white/3 px-4 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">{order.order_number}</div>
                  <div className="mt-1 text-sm text-brand-secondary">{order.client_name} · {order.warehouse_name}</div>
                  <div className="mt-1 text-xs text-brand-secondary">{order.destination}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={order.priority === 'urgent' ? 'danger' : order.priority === 'high' ? 'warning' : 'neutral'}>{order.priority}</Badge>
                  <Badge tone={order.status === 'completed' ? 'success' : order.status === 'cancelled' ? 'danger' : 'primary'}>{order.status}</Badge>
                </div>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>

      <Modal title="Create order" open={open} onClose={() => setOpen(false)}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder="Order number" value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} />
          <Input placeholder="Client ID" value={clientId} onChange={(event) => setClientId(event.target.value)} />
          <Input placeholder="Warehouse ID" value={warehouseId} onChange={(event) => setWarehouseId(event.target.value)} />
          <Input placeholder="Destination" value={destination} onChange={(event) => setDestination(event.target.value)} />
          <Select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </Select>
          <Input type="date" value={deliveryDate} onChange={(event) => setDeliveryDate(event.target.value)} />
          <Input placeholder="Product ID" value={itemProductId} onChange={(event) => setItemProductId(event.target.value)} />
          <Input type="number" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
          <Input type="number" value={unitWeight} onChange={(event) => setUnitWeight(event.target.value)} />
          <TextArea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Order notes" className="md:col-span-2" />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => void createOrder()}>Save order</Button>
        </div>
      </Modal>
    </div>
  );
}