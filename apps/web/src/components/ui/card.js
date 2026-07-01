import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
export function Card({ className, ...props }) {
    return _jsx("div", { className: cn('rounded-[20px] border border-app-border bg-app-surface shadow-soft', className), ...props });
}
export function CardHeader({ className, ...props }) {
    return _jsx("div", { className: cn('border-b border-app-border px-5 py-4', className), ...props });
}
export function CardBody({ className, ...props }) {
    return _jsx("div", { className: cn('px-5 py-5', className), ...props });
}
