import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function FieldSet({ title, description, children }) {
    return (_jsxs("div", { className: "space-y-4 rounded-[14px] border border-brand-border bg-brand-card p-5", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-base font-semibold text-white", children: title }), description ? _jsx("p", { className: "mt-1 text-sm text-brand-secondary", children: description }) : null] }), children] }));
}
