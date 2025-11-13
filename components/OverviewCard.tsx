"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts'

const chartData = Array.from({ length: 20 }).map((_, i) => ({ x: i, y: Math.round(40 + Math.random() * 60) }))

type Props = {
  title: string
  value: string
  unit: string
  status: string
  tone?: 'amber' | 'rose' | 'sky'
}

export default function OverviewCard({ title, value, unit, status, tone = 'amber' }: Props) {
  const toneMap: Record<string, { badge: string; from: string; to: string }> = {
    amber: { badge: 'bg-amber-100 text-amber-700', from: '#FDE68A', to: '#F59E0B' },
    rose: { badge: 'bg-rose-100 text-rose-700', from: '#FCA5A5', to: '#FB7185' },
    sky: { badge: 'bg-sky-100 text-sky-700', from: '#93C5FD', to: '#38BDF8' },
  }
  const theme = toneMap[tone]

  return (
    <div className="card p-5">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 flex items-end justify-between">
        <div>
          <div className="text-3xl font-semibold">{value} <span className="text-base text-gray-500">{unit}</span></div>
          <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${theme.badge}`}>{status}</span>
        </div>
        <div className="h-20 w-32">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`grad-${tone}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={theme.to} stopOpacity={0.6} />
                  <stop offset="100%" stopColor={theme.from} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <Tooltip contentStyle={{ borderRadius: 12 }} cursor={{ stroke: '#eee' }} />
              <Area type="monotone" dataKey="y" stroke={theme.to} fill={`url(#grad-${tone})`} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
