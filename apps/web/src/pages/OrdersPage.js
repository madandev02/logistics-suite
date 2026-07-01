import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
import { Modal } from '../components/forms/Modal';
import { Input, Select, TextArea } from '../components/ui/Input';
import api from '../services/api';
export function OrdersPage() {
    const { data, setData } = useApi('/orders', []);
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
        return _jsx(EmptyState, { title: "No orders yet", description: "Create the first order to start scheduling deliveries and inventory movement.", actionLabel: "Create order", onAction: () => setOpen(true) });
    }
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex items-end justify-between gap-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Orders" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: "The operational heart of Logistics Suite" })] }), _jsx(Button, { onClick: () => setOpen(true), children: "Create order" })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "All orders" }) }), _jsx(CardBody, { className: "space-y-3", children: data?.map((order) => (_jsx("div", { className: "rounded-xl2 border border-brand-border bg-white/3 px-4 py-4", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-sm font-medium text-white", children: order.order_number }), _jsxs("div", { className: "mt-1 text-sm text-brand-secondary", children: [order.client_name, " \u00B7 ", order.warehouse_name] }), _jsx("div", { className: "mt-1 text-xs text-brand-secondary", children: order.destination })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Badge, { tone: order.priority === 'urgent' ? 'danger' : order.priority === 'high' ? 'warning' : 'neutral', children: order.priority }), _jsx(Badge, { tone: order.status === 'completed' ? 'success' : order.status === 'cancelled' ? 'danger' : 'primary', children: order.status })] })] }) }, order.id))) })] }), _jsxs(Modal, { title: "Create order", open: open, onClose: () => setOpen(false), children: [_jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [_jsx(Input, { placeholder: "Order number", value: orderNumber, onChange: (event) => setOrderNumber(event.target.value) }), _jsx(Input, { placeholder: "Client ID", value: clientId, onChange: (event) => setClientId(event.target.value) }), _jsx(Input, { placeholder: "Warehouse ID", value: warehouseId, onChange: (event) => setWarehouseId(event.target.value) }), _jsx(Input, { placeholder: "Destination", value: destination, onChange: (event) => setDestination(event.target.value) }), _jsxs(Select, { value: priority, onChange: (event) => setPriority(event.target.value), children: [_jsx("option", { value: "low", children: "Low" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "high", children: "High" }), _jsx("option", { value: "urgent", children: "Urgent" })] }), _jsx(Input, { type: "date", value: deliveryDate, onChange: (event) => setDeliveryDate(event.target.value) }), _jsx(Input, { placeholder: "Product ID", value: itemProductId, onChange: (event) => setItemProductId(event.target.value) }), _jsx(Input, { type: "number", value: quantity, onChange: (event) => setQuantity(event.target.value) }), _jsx(Input, { type: "number", value: unitWeight, onChange: (event) => setUnitWeight(event.target.value) }), _jsx(TextArea, { rows: 3, value: notes, onChange: (event) => setNotes(event.target.value), placeholder: "Order notes", className: "md:col-span-2" })] }), _jsxs("div", { className: "mt-6 flex justify-end gap-3", children: [_jsx(Button, { variant: "secondary", onClick: () => setOpen(false), children: "Cancel" }), _jsx(Button, { onClick: () => void createOrder(), children: "Save order" })] })] })] }));
}
