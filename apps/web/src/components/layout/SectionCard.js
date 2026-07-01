import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from '../ui/Card';
export function SectionCard({ title, children, action }) {
    return (_jsxs(Card, { className: "overflow-hidden", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-app-border px-5 py-4", children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-[0.16em] text-white", children: title }), action] }), _jsx("div", { children: children })] }));
}
