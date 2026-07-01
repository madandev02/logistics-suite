import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from '../ui/Card';
export function StatsGrid({ children }) {
    return _jsx("div", { className: "grid gap-4 md:grid-cols-2 xl:grid-cols-4", children: children });
}
export function StatCard({ title, label, value, description }) {
    const resolvedTitle = title ?? label ?? '';
    return (_jsxs(Card, { className: "p-5", children: [_jsx("p", { className: "text-sm text-app-muted", children: resolvedTitle }), _jsx("p", { className: "mt-4 text-3xl font-semibold tracking-tight text-white", children: value }), description ? _jsx("p", { className: "mt-2 text-sm text-app-muted", children: description }) : null] }));
}
