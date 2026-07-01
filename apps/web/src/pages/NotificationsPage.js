import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useApi } from '../hooks/useApi';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/empty-state';
export function NotificationsPage() {
    const { data } = useApi('/notifications', []);
    if (!data?.length)
        return _jsx(EmptyState, { title: "No notifications", description: "Operational alerts and reminders will show up here." });
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Notifications" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: "Operational alerts" })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Alert inbox" }) }), _jsx(CardBody, { className: "space-y-3", children: data.map((notification) => (_jsx("div", { className: "rounded-xl2 border border-brand-border bg-white/3 px-4 py-4", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-sm font-medium text-white", children: notification.title }), _jsx("div", { className: "mt-1 text-sm text-brand-secondary", children: notification.body })] }), _jsx(Badge, { tone: notification.is_read ? 'neutral' : 'primary', children: notification.type })] }) }, notification.id))) })] })] }));
}
