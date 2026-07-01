import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn';
const styles = {
    neutral: 'border-app-border bg-white/6 text-app-muted',
    muted: 'border-app-border bg-white/4 text-app-muted',
    primary: 'border-blue-500/20 bg-blue-500/12 text-blue-300',
    success: 'border-emerald-500/20 bg-emerald-500/12 text-emerald-300',
    warning: 'border-amber-500/20 bg-amber-500/12 text-amber-300',
    danger: 'border-red-500/20 bg-red-500/12 text-red-300'
};
export function Badge({ className, variant, tone, ...props }) {
    const resolved = variant ?? tone ?? 'neutral';
    return _jsx("span", { className: cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium uppercase tracking-[0.12em]', styles[resolved], className), ...props });
}
