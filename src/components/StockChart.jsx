import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0d0f14', border: '1px solid #1e2330', borderRadius: 6, padding: '8px 12px', fontFamily: 'DM Mono, monospace', fontSize: 12 }}>
      <div style={{ color: '#64748b', marginBottom: 2 }}>{label}</div>
      <div style={{ color: '#e2e8f0' }}>${payload[0].value?.toFixed(2)}</div>
    </div>
  )
}

export default function StockChart({ data, up }) {
  const color = up ? '#00d4aa' : '#ff4d6a'
  const minVal = Math.min(...data.map(d => d.price))
  const maxVal = Math.max(...data.map(d => d.price))
  const pad = (maxVal - minVal) * 0.1

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="time" tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
        <YAxis domain={[minVal - pad, maxVal + pad]} tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} tickFormatter={v => `$${v.toFixed(0)}`} width={54} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="price" stroke={color} strokeWidth={1.5} fill="url(#grad)" dot={false} activeDot={{ r: 4, fill: color, strokeWidth: 0 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
