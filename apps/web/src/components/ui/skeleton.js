import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
export function Skeleton({ className }) {
    return _jsx("div", { className: cn('animate-pulse rounded-2xl bg-white/8', className) });
}
