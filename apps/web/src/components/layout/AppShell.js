import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Boxes, Building2, ClipboardList, Database, LayoutDashboard, LogOut, Menu, PackageSearch, ShieldCheck, Truck, Users, Warehouse } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { cn } from '../ui/cn';
const navigation = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/clients', label: 'Clients', icon: Users },
    { to: '/orders', label: 'Orders', icon: ClipboardList },
    { to: '/products', label: 'Products', icon: Boxes },
    { to: '/warehouses', label: 'Warehouses', icon: Warehouse },
    { to: '/inventory', label: 'Inventory', icon: Database },
    { to: '/deliveries', label: 'Deliveries', icon: Truck },
    { to: '/drivers', label: 'Drivers', icon: ShieldCheck },
    { to: '/vehicles', label: 'Vehicles', icon: PackageSearch },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Building2 }
];
export function AppShell({ children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    return (_jsx("div", { className: "min-h-screen bg-app-background text-white", children: _jsxs("div", { className: "mx-auto flex min-h-screen max-w-[1920px]", children: [_jsxs("aside", { className: cn('fixed inset-y-0 z-30 w-72 border-r border-app-border bg-app-surface px-4 py-5 lg:static lg:block', mobileOpen ? 'block' : 'hidden lg:block'), children: [_jsxs("div", { className: "mb-8 flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs uppercase tracking-[0.28em] text-app-muted", children: "Logistics Suite" }), _jsx("h1", { className: "mt-1 text-xl font-semibold", children: "Operations Control" })] }), _jsx(Button, { variant: "ghost", className: "lg:hidden", onClick: () => setMobileOpen(false), children: _jsx(Menu, { className: "h-4 w-4" }) })] }), _jsx("nav", { className: "space-y-1", children: navigation.map((item) => {
                                const Icon = item.icon;
                                return (_jsxs(NavLink, { to: item.to, className: ({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition', isActive ? 'bg-white/8 text-white' : 'text-app-muted hover:bg-white/4 hover:text-white'), children: [_jsx(Icon, { className: "h-4 w-4" }), item.label] }, item.to));
                            }) }), _jsxs("div", { className: "mt-8 rounded-xl border border-app-border bg-white/3 p-4", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.2em] text-app-muted", children: "Signed in as" }), _jsx("p", { className: "mt-2 text-sm font-medium text-white", children: user?.fullName ?? 'Logistics Operator' }), _jsx("p", { className: "text-sm text-app-muted", children: user?.role ?? 'Administrator' })] })] }), _jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [_jsx("header", { className: "sticky top-0 z-20 border-b border-app-border bg-app-background/90 px-4 py-4 backdrop-blur lg:px-8", children: _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Button, { variant: "ghost", className: "lg:hidden", onClick: () => setMobileOpen((value) => !value), children: _jsx(Menu, { className: "h-4 w-4" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-app-muted", children: "Real-time logistics operations" }), _jsx("h2", { className: "text-lg font-semibold text-white", children: "Command Center" })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Button, { variant: "secondary", onClick: () => navigate('/orders'), children: "New Order" }), _jsxs(Button, { variant: "ghost", onClick: signOut, children: [_jsx(LogOut, { className: "h-4 w-4" }), "Logout"] })] })] }) }), _jsx("main", { className: "flex-1 px-4 py-6 lg:px-8", children: children })] })] }) }));
}
