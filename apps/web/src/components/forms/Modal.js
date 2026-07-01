import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../ui/Button';
export function Modal({ title, open, onClose, children }) {
    if (!open)
        return null;
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4", children: _jsxs("div", { className: "w-full max-w-2xl rounded-[14px] border border-brand-border bg-brand-card shadow-soft", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-brand-border px-5 py-4", children: [_jsx("h2", { className: "text-lg font-semibold text-white", children: title }), _jsx(Button, { variant: "ghost", onClick: onClose, children: "Close" })] }), _jsx("div", { className: "max-h-[80vh] overflow-y-auto px-5 py-5", children: children })] }) }));
}
