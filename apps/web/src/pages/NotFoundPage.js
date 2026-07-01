import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
export function NotFoundPage() {
    const navigate = useNavigate();
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: _jsxs("div", { className: "max-w-lg text-center", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "404" }), _jsx("h1", { className: "mt-3 text-4xl font-semibold tracking-tight", children: "Page not found" }), _jsx("p", { className: "mt-3 text-brand-secondary", children: "The requested logistics screen does not exist." }), _jsx(Button, { className: "mt-6", onClick: () => navigate('/'), children: "Back to dashboard" })] }) }));
}
