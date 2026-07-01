import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Spinner } from '../components/ui/spinner';
export function LoginPage() {
    const { token, signIn, isLoading } = useAuth();
    const [email, setEmail] = useState('admin@logistics-suite.com');
    const [password, setPassword] = useState('Admin123!');
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    if (token)
        return _jsx(Navigate, { to: "/", replace: true });
    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            await signIn(email, password);
        }
        catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : 'Unable to sign in');
        }
        finally {
            setSubmitting(false);
        }
    }
    return (_jsx("div", { className: "min-h-screen bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_35%),linear-gradient(180deg,#07111B_0%,#050B12_100%)] px-4 py-8 text-white lg:px-8", children: _jsxs("div", { className: "mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr,0.9fr]", children: [_jsxs("div", { className: "max-w-2xl", children: [_jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-app-muted", children: "Logistics Suite" }), _jsx("h1", { className: "mt-4 text-5xl font-semibold tracking-tight", children: "A logistics operations platform built for real daily work." }), _jsx("p", { className: "mt-6 max-w-xl text-base leading-7 text-app-muted", children: "Manage clients, orders, deliveries, fleet, drivers, warehouses, and inventory in one production-ready workflow. This MVP is wired to PostgreSQL and designed to feel purchase-ready." })] }), _jsxs(Card, { className: "border-app-border bg-app-surface/95 p-8 shadow-soft", children: [_jsxs("div", { className: "mb-6", children: [_jsx("h2", { className: "text-2xl font-semibold text-white", children: "Sign in" }), _jsx("p", { className: "mt-2 text-sm text-app-muted", children: "Use the demo account or your own credentials." })] }), _jsxs("form", { className: "space-y-4", onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { className: "mb-2 block text-sm text-app-muted", children: "Email" }), _jsx(Input, { value: email, onChange: (event) => setEmail(event.target.value), type: "email" })] }), _jsxs("div", { children: [_jsx("label", { className: "mb-2 block text-sm text-app-muted", children: "Password" }), _jsx(Input, { value: password, onChange: (event) => setPassword(event.target.value), type: "password" })] }), error ? _jsx("p", { className: "rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200", children: error }) : null, _jsxs(Button, { type: "submit", className: "w-full", disabled: submitting, children: [submitting ? _jsx(Spinner, {}) : null, "Sign in"] })] }), _jsxs("div", { className: "mt-6 flex items-center justify-between text-sm text-app-muted", children: [_jsx(Link, { to: "/forgot-password", className: "hover:text-white", children: "Forgot password?" }), isLoading ? _jsx("span", { children: "Loading session..." }) : null] })] })] }) }));
}
