import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Keyword } from '../../types'

interface Props {
  data: Keyword[]
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="font-medium text-slate-200 mb-1">{label}</p>
      <p className="text-purple-400">Mentions: <span className="font-semibold">{payload[0].value}</span></p>
    </div>
  )
}

export default function KeywordsChart({ data }: Props) {
  const top = data.slice(0, 15)

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <h3 className="font-semibold text-slate-100 mb-4">Top Keywords</h3>
      {top.length === 0 ? (
        <div className="flex items-center justify-center h-48 text-slate-500 text-sm">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={top} margin={{ top: 4, right: 4, left: -20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="word"
              tick={{ fill: '#64748b', fontSize: 10 }}
              angle={-45}
              textAnchor="end"
              axisLine={{ stroke: '#1e293b' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="count" fill="#a855f7" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
