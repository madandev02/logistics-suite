import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function MiniAreaChart({ data, dataKey = 'value' }: { data: Array<Record<string, unknown>>; dataKey?: string }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <XAxis dataKey="label" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: '#111C2D', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14 }} />
        <Area type="monotone" dataKey={dataKey} stroke="#2563EB" fill="url(#chartFill)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}