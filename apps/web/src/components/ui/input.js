import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
const baseClass = 'w-full rounded-xl border border-app-border bg-white/4 px-4 py-3 text-sm text-white outline-none placeholder:text-app-muted focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20';
export function Input({ className, ...props }) {
    return _jsx("input", { className: cn(baseClass, className), ...props });
}
export function Select({ className, ...props }) {
    return _jsx("select", { className: cn(baseClass, className), ...props });
}
export function TextArea({ className, ...props }) {
    return _jsx("textarea", { className: cn(baseClass, 'min-h-[120px] resize-y', className), ...props });
}
