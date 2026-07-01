import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { StatCard } from '../components/layout/StatsGrid';
import { EmptyState } from '../components/ui/empty-state';
import { useApi } from '../hooks/useApi';
import { MiniAreaChart } from '../components/charts/MiniAreaChart';
import { MiniBarChart } from '../components/charts/MiniBarChart';
import { formatCurrency } from '../utils';
export function ReportsPage() {
    const { data } = useApi('/reports/overview', []);
    if (!data)
        return _jsx(EmptyState, { title: "Reports unavailable", description: "Operational reports could not be loaded." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Reports" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: "Operational analytics" })] }), _jsxs("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-4", children: [_jsx(StatCard, { label: "Inventory Value", value: formatCurrency(data.inventoryValue) }), _jsx(StatCard, { label: "Total Orders", value: data.monthlyOperationsSummary.totalOrders, tone: "success" }), _jsx(StatCard, { label: "Total Deliveries", value: data.monthlyOperationsSummary.totalDeliveries, tone: "primary" }), _jsx(StatCard, { label: "Total Products", value: data.monthlyOperationsSummary.totalProducts, tone: "warning" })] }), _jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Orders per month" }) }), _jsx(CardBody, { children: _jsx(MiniAreaChart, { data: data.ordersPerMonth }) })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Driver performance" }) }), _jsx(CardBody, { children: _jsx(MiniBarChart, { data: data.driverPerformance }) })] })] })] }));
}
