"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { useMemo, useState } from 'react'
import { CalendarRange, Filter, Download, FileDown, ArrowUpDown, Search } from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

type Metric = 'Steps' | 'Calories' | 'Heart Rate' | 'Sleep' | 'Blood Pressure'
type Row = {
  id: number
  date: string // YYYY-MM-DD
  time: string // HH:mm
  metric: Metric
  value: number | string
  notes?: string
}

const metrics: Metric[] = ['Steps', 'Calories', 'Heart Rate', 'Sleep', 'Blood Pressure']

function generateMockRows(): Row[] {
  const start = new Date('2021-08-01T08:00:00Z')
  const rows: Row[] = []
  for (let i = 0; i < 60; i++) {
    const d = new Date(start.getTime() + i * 36e5) // hour step
    const date = d.toISOString().slice(0, 10)
    const time = d.toISOString().slice(11, 16)
    const m = metrics[i % metrics.length]
    const value =
      m === 'Steps' ? 300 + (i % 10) * 500 :
      m === 'Calories' ? 1500 + (i % 7) * 80 :
      m === 'Heart Rate' ? 60 + (i % 5) * 5 + Math.round(Math.random() * 8) :
      m === 'Sleep' ? +(5 + (i % 6) * 0.3).toFixed(1) :
      `${110 + (i % 3) * 4}/${74 + (i % 2) * 2}`
    rows.push({ id: i + 1, date, time, metric: m, value, notes: i % 9 === 0 ? 'Auto-logged' : '' })
  }
  return rows
}

const allRows = generateMockRows()

const ranges = ['Today', 'Last 7 Days', 'Last Month', 'Custom'] as const

function exportCsv(rows: Row[]) {
  const headers = ['date', 'time', 'metric', 'value', 'notes']
  const lines = rows.map(r => [r.date, r.time, r.metric, r.value, r.notes ?? ''].join(','))
  const blob = new Blob([[headers.join(',')].concat(lines).join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'history.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export default function HistoryPage() {
  const [range, setRange] = useState<(typeof ranges)[number]>('Last 7 Days')
  const [metric, setMetric] = useState<Metric | 'All'>('All')
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<keyof Row>('date')
  const [sortAsc, setSortAsc] = useState(false)
  const [page, setPage] = useState(1)
  const pageSize = 8

  const filtered = useMemo(() => {
    const cutoff = new Date('2021-08-01')
    let list = [...allRows]
    if (range === 'Last 7 Days') {
      const from = new Date('2021-08-07')
      list = list.filter(r => new Date(r.date) >= from)
    } else if (range === 'Last Month') {
      const from = new Date('2021-07-12')
      list = list.filter(r => new Date(r.date) >= from)
    } else if (range === 'Today') {
      const today = '2021-08-12'
      list = list.filter(r => r.date === today)
    } else {
      list = list.filter(r => new Date(r.date) >= cutoff)
    }
    if (metric !== 'All') list = list.filter(r => r.metric === metric)
    if (search) list = list.filter(r => (r.notes || '').toLowerCase().includes(search.toLowerCase()) || r.metric.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [range, metric, search])

  const sorted = useMemo(() => {
    const list = [...filtered].sort((a, b) => {
      const va = a[sortKey] as any
      const vb = b[sortKey] as any
      if (va < vb) return sortAsc ? -1 : 1
      if (va > vb) return sortAsc ? 1 : -1
      return 0
    })
    return list
  }, [filtered, sortKey, sortAsc])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageRows = sorted.slice((page - 1) * pageSize, page * pageSize)

  const trendData = useMemo(() => {
    // Collapse to daily values for selected metric
    const byDate: Record<string, number> = {}
    filtered.forEach(r => {
      if (typeof r.value === 'number' && (metric === 'All' || r.metric === metric)) {
        byDate[r.date] = (byDate[r.date] || 0) + r.value
      }
    })
    return Object.entries(byDate).map(([name, val]) => ({ name, value: val }))
  }, [filtered, metric])

  const calorieSteps = useMemo(() => {
    const acc: Record<string, { calories: number; steps: number }> = {}
    filtered.forEach(r => {
      const bucket = (acc[r.date] ||= { calories: 0, steps: 0 })
      if (r.metric === 'Calories' && typeof r.value === 'number') bucket.calories += r.value
      if (r.metric === 'Steps' && typeof r.value === 'number') bucket.steps += r.value
    })
    return Object.entries(acc).map(([name, v]) => ({ name, ...v }))
  }, [filtered])

  const toggleSort = (k: keyof Row) => {
    if (sortKey === k) setSortAsc(!sortAsc)
    else { setSortKey(k); setSortAsc(true) }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-6 space-y-8">
          {/* Header + breadcrumbs */}
          <div className="flex items-center justify-between">
            <div>
              <nav className="text-xs text-gray-500">Dashboard <span className="mx-1">›</span> <span className="text-gray-700">History</span></nav>
              <h2 className="text-2xl font-semibold mt-1">Health History</h2>
            </div>
            <button className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm bg-white">
              <Filter size={16} /> Filters
            </button>
          </div>

          {/* Filters */}
          <section className="card p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <CalendarRange size={16} />
                <select value={range} onChange={(e) => setRange(e.target.value as any)} className="rounded-lg border bg-white px-3 py-2 text-sm shadow-sm">
                  {ranges.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <select value={metric} onChange={(e) => setMetric(e.target.value as any)} className="rounded-lg border bg-white px-3 py-2 text-sm shadow-sm">
                <option>All</option>
                {metrics.map(m => <option key={m}>{m}</option>)}
              </select>
              <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-sm">
                <Search size={16} className="text-gray-400" />
                <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search entries" className="outline-none bg-transparent text-sm"/>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm bg-white"><FileDown size={16}/> PDF</button>
              <button onClick={() => exportCsv(sorted)} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm bg-white"><Download size={16}/> CSV</button>
            </div>
          </section>

          {/* Optional summary */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card p-4"><div className="text-xs text-gray-500">Steps</div><div className="text-xl font-semibold">{calorieSteps.reduce((a,b)=>a+b.steps,0)}</div></div>
            <div className="card p-4"><div className="text-xs text-gray-500">Avg Heart Rate</div><div className="text-xl font-semibold">{
              (()=>{const vals=filtered.filter(r=>r.metric==='Heart Rate'&&typeof r.value==='number').map(r=>r.value as number);return vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0})()
            }</div></div>
            <div className="card p-4"><div className="text-xs text-gray-500">Calories</div><div className="text-xl font-semibold">{calorieSteps.reduce((a,b)=>a+b.calories,0)}</div></div>
            <div className="card p-4"><div className="text-xs text-gray-500">Sleep (hrs)</div><div className="text-xl font-semibold">{
              (()=>{const vals=filtered.filter(r=>r.metric==='Sleep'&&typeof r.value==='number').map(r=>r.value as number);return vals.length?vals.reduce((a,b)=>a+b,0).toFixed(1):'0.0'})()
            }</div></div>
          </section>

          {/* Table */}
          <section className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <Th label="Date" onClick={()=>toggleSort('date')} />
                    <Th label="Time" onClick={()=>toggleSort('time')} />
                    <Th label="Activity / Metric" onClick={()=>toggleSort('metric')} />
                    <Th label="Value" onClick={()=>toggleSort('value')} />
                    <th className="text-left py-3 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map(r => (
                    <tr key={r.id} className="border-t">
                      <td className="py-3 px-4 whitespace-nowrap">{r.date}</td>
                      <td className="py-3 px-4">{r.time}</td>
                      <td className="py-3 px-4">{r.metric}</td>
                      <td className="py-3 px-4">{r.value}</td>
                      <td className="py-3 px-4 text-gray-500">{r.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="text-xs text-gray-500">Page {page} of {totalPages}</div>
              <div className="flex gap-2">
                <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1.5 rounded border disabled:opacity-50">Prev</button>
                <button disabled={page===totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className="px-3 py-1.5 rounded border disabled:opacity-50">Next</button>
              </div>
            </div>
          </section>

          {/* Analytics */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="card p-6 h-[320px]">
              <h3 className="text-lg font-semibold mb-3">Trend ({metric==='All'?'Selected Metrics':metric})</h3>
              <div className="h-[240px]">
                <ResponsiveContainer>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line dataKey="value" stroke="#ef4444" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-6 h-[320px]">
              <h3 className="text-lg font-semibold mb-3">Calories vs Steps</h3>
              <div className="h-[240px]">
                <ResponsiveContainer>
                  <BarChart data={calorieSteps}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="calories" fill="#60a5fa" name="Calories" radius={[6,6,0,0]} />
                    <Bar dataKey="steps" fill="#14b8a6" name="Steps" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

function Th({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <th className="text-left font-medium py-3 px-4 select-none">
      <button className="inline-flex items-center gap-1 text-gray-600" onClick={onClick}><ArrowUpDown size={14} /> {label}</button>
    </th>
  )
}
