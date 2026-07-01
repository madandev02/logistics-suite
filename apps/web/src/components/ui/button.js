import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
const variants = {
    primary: 'bg-app-primary text-white hover:bg-blue-500',
    secondary: 'border border-app-border bg-white/6 text-white hover:bg-white/10',
    ghost: 'bg-transparent text-app-muted hover:bg-white/6 hover:text-white'
};
export function Button({ className, variant = 'primary', type = 'button', ...props }) {
    return _jsx("button", { type: type, className: cn('inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60', variants[variant], className), ...props });
}
