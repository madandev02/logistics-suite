import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from './Button';
import { Card } from './Card';
export function EmptyState({ title, description, actionLabel, onAction }) {
    return (_jsxs(Card, { className: "flex flex-col items-center gap-4 px-6 py-12 text-center", children: [_jsx("div", { className: "h-20 w-20 rounded-full border border-dashed border-app-border bg-white/3" }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-white", children: title }), _jsx("p", { className: "mt-2 max-w-md text-sm text-app-muted", children: description })] }), actionLabel && onAction ? _jsx(Button, { onClick: onAction, children: actionLabel }) : null] }));
}
