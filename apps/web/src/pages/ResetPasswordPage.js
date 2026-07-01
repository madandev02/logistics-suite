import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import api from '../services/api';
export function ResetPasswordPage() {
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState(null);
    async function handleSubmit(event) {
        event.preventDefault();
        const response = await api.post('/auth/reset-password', { token, password });
        setMessage(response.data.message);
    }
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-app-background px-4 text-white", children: _jsxs(Card, { className: "w-full max-w-md p-8", children: [_jsx("h1", { className: "text-2xl font-semibold", children: "Reset password" }), _jsx("p", { className: "mt-2 text-sm text-app-muted", children: "Use the reset token returned by the API in development." }), _jsxs("form", { className: "mt-6 space-y-4", onSubmit: handleSubmit, children: [_jsx(Input, { value: token, onChange: (event) => setToken(event.target.value), placeholder: "Reset token" }), _jsx(Input, { value: password, onChange: (event) => setPassword(event.target.value), placeholder: "New password", type: "password" }), message ? _jsx("p", { className: "text-sm text-green-300", children: message }) : null, _jsx(Button, { type: "submit", className: "w-full", children: "Update password" })] }), _jsx(Link, { className: "mt-4 block text-sm text-app-muted hover:text-white", to: "/login", children: "Back to sign in" })] }) }));
}
