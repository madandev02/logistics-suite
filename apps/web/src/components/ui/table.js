import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
export function Table({ className, ...props }) {
    return _jsx("table", { className: cn('w-full border-separate border-spacing-0', className), ...props });
}
export function TableHead({ className, ...props }) {
    return _jsx("thead", { className: cn('sticky top-0 z-10 bg-app-surface/95 backdrop-blur', className), ...props });
}
export function TableBody({ className, ...props }) {
    return _jsx("tbody", { className: cn('divide-y divide-app-border', className), ...props });
}
export function TableRow({ className, ...props }) {
    return _jsx("tr", { className: cn('transition hover:bg-white/3', className), ...props });
}
export function TableCell({ className, ...props }) {
    return _jsx("td", { className: cn('border-b border-app-border px-4 py-4 text-sm text-app-muted', className), ...props });
}
export function TableHeader({ className, ...props }) {
    return _jsx("th", { className: cn('border-b border-app-border px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-app-muted', className), ...props });
}
