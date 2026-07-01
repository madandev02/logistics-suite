import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../ui/Button';
export function PageHeader({ title, description, actionLabel, onAction }) {
    return (_jsxs("div", { className: "mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.24em] text-app-muted", children: "Logistics Suite" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight text-white", children: title }), _jsx("p", { className: "mt-2 max-w-3xl text-sm text-app-muted", children: description })] }), actionLabel && onAction ? _jsx(Button, { onClick: onAction, children: actionLabel }) : null] }));
}
