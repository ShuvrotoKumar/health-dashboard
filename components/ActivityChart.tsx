"use client"

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const data = Array.from({ length: 18 }).map((_, i) => ({
  name: `Jan ${i + 1}`,
  aerobics: Math.round(15 + Math.random() * 55),
  yoga: Math.round(10 + Math.random() * 45),
  meditation: Math.round(8 + Math.random() * 35),
}))

function LegendDots() {
  const items = [
    { label: 'Aerobics', color: '#ef4444' },
    { label: 'Yoga', color: '#14b8a6' },
    { label: 'Meditation', color: '#f59e0b' },
  ]
  return (
    <div className="flex gap-6 pt-2 text-sm">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: it.color }} />
          <span className="text-gray-600">{it.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function ActivityChart() {
  return (
    <div className="w-full h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap={18}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} interval={0} angle={0} dy={8} />
          <YAxis
            domain={[0, 80]}
            ticks={[20, 40, 60, 80]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <Tooltip cursor={{ fill: 'rgba(0,0,0,.04)' }} formatter={(v: number) => `${v}%`} />
          <Legend verticalAlign="bottom" height={38} content={<LegendDots />} />
          <Bar dataKey="aerobics" stackId="a" fill="#ef4444" radius={[6,6,0,0]} />
          <Bar dataKey="yoga" stackId="a" fill="#14b8a6" radius={[6,6,0,0]} />
          <Bar dataKey="meditation" stackId="a" fill="#f59e0b" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
