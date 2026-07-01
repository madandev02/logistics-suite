import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
export function SearchPage() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') ?? '';
    const { data } = useApi(query ? `/search?q=${encodeURIComponent(query)}` : '/search?q=__', [query]);
    const grouped = useMemo(() => data ?? [], [data]);
    if (!query)
        return _jsx(EmptyState, { title: "Search the operations surface", description: "Use the search bar above to find clients, orders, products, drivers, and vehicles." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Search" }), _jsxs("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: ["Results for \u201C", query, "\u201D"] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Global results" }) }), _jsx(CardBody, { className: "space-y-3", children: grouped.length ? grouped.map((item) => (_jsx("div", { className: "rounded-xl2 border border-brand-border bg-white/3 px-4 py-4", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-sm font-medium text-white", children: item.label }), _jsx("div", { className: "mt-1 text-xs text-brand-secondary", children: item.city ?? item.destination ?? item.sku ?? item.license_number ?? item.vehicle_type ?? 'Operational record' })] }), _jsx(Badge, { tone: "primary", children: item.type })] }) }, `${item.type}-${item.id}`))) : _jsx(EmptyState, { title: "No results found", description: "Try a different term or search across another module." }) })] })] }));
}
