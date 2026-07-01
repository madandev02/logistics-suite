import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
export function DeliveriesPage() {
    const { data } = useApi('/deliveries', []);
    if (!data?.length)
        return _jsx(EmptyState, { title: "No deliveries yet", description: "Create orders to populate delivery assignments and status tracking." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Deliveries" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: "Dispatch and route status" })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Delivery board" }) }), _jsx(CardBody, { className: "space-y-3", children: data.map((delivery) => (_jsx("div", { className: "rounded-xl2 border border-brand-border bg-white/3 px-4 py-4", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-sm font-medium text-white", children: delivery.order_number }), _jsxs("div", { className: "mt-1 text-sm text-brand-secondary", children: [delivery.client_name, " \u00B7 ", delivery.destination] }), _jsxs("div", { className: "mt-1 text-xs text-brand-secondary", children: [delivery.driver_name ?? 'Unassigned', " \u00B7 ", delivery.vehicle_type ?? 'No vehicle'] })] }), _jsx(Badge, { tone: delivery.status === 'delivered' ? 'success' : delivery.status === 'delayed' ? 'warning' : delivery.status === 'cancelled' ? 'danger' : 'primary', children: delivery.status })] }) }, delivery.id))) })] })] }));
}
