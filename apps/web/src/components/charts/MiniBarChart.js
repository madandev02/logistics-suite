import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
export function MiniBarChart({ data, dataKey = 'value' }) {
    return (_jsx(ResponsiveContainer, { width: "100%", height: 280, children: _jsxs(BarChart, { data: data, children: [_jsx(XAxis, { dataKey: "label", tick: { fill: '#94A3B8', fontSize: 12 }, axisLine: false, tickLine: false }), _jsx(YAxis, { tick: { fill: '#94A3B8', fontSize: 12 }, axisLine: false, tickLine: false }), _jsx(Tooltip, { contentStyle: { background: '#111C2D', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14 } }), _jsx(Bar, { dataKey: dataKey, fill: "#22C55E", radius: [8, 8, 0, 0] })] }) }));
}
