import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
export function SettingsPage() {
    const { user } = useAuth();
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-brand-secondary", children: "Settings" }), _jsx("h1", { className: "mt-2 text-3xl font-semibold tracking-tight", children: "Company profile and access control" })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx("div", { className: "text-sm font-medium text-white", children: "Current user" }) }), _jsxs(CardBody, { className: "space-y-3 text-sm text-brand-secondary", children: [_jsxs("div", { children: ["Name: ", _jsx("span", { className: "text-white", children: user?.fullName ?? 'Unknown' })] }), _jsxs("div", { children: ["Email: ", _jsx("span", { className: "text-white", children: user?.email ?? 'Unknown' })] }), _jsxs("div", { children: ["Role: ", _jsx(Badge, { tone: "primary", children: user?.role ?? 'Unknown' })] })] })] })] }));
}
