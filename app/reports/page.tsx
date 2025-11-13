"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { motion } from 'framer-motion'
import { Download, FileDown } from 'lucide-react'
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const rangeOptions = ['Last Week', 'Last Month', 'Last Year'] as const

// Mock data
const days = Array.from({ length: 14 }).map((_, i) => `Day ${i + 1}`)
const summarySeries = days.map((d, i) => ({
  name: d,
  sugar: 80 + Math.sin(i) * 8 + (i % 3),
  heart: 70 + (i % 5) * 4 + Math.random() * 6,
  systolic: 100 + (i % 4) * 2,
  diastolic: 70 + (i % 3) * 2,
  sleep: 6.2 + Math.sin(i / 2) * 0.6 + Math.random() * 0.2,
}))

const trends = days.map((d, i) => ({
  name: d,
  calories: 1800 + Math.round(Math.sin(i / 2) * 200 + Math.random() * 120),
  steps: 5000 + Math.round(Math.cos(i / 3) * 1500 + Math.random() * 900),
  water: 1.6 + Math.abs(Math.sin(i / 2)) * 1.2,
}))

const weightBmi = days.map((d, i) => {
  const weight = 72 + Math.sin(i / 3) * 1.2
  const bmi = +(weight / Math.pow(1.7, 2)).toFixed(1)
  return { name: d, weight: +weight.toFixed(1), bmi }
})

function MiniArea({ dataKey, color }: { dataKey: keyof typeof summarySeries[number]; color: string }) {
  return (
    <div className="h-16 w-full">
      <ResponsiveContainer>
        <AreaChart data={summarySeries} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id={`g-${String(dataKey)}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey={String(dataKey)} stroke={color} fill={`url(#g-${String(dataKey)})`} strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function SummaryCard({ title, primary, subtitle, chart }: { title: string; primary: string; subtitle: string; chart: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{primary}</div>
      <div className="text-xs mt-1 text-gray-500">{subtitle}</div>
      <div className="mt-3">{chart}</div>
    </div>
  )
}

function ExportButtons({ csvData }: { csvData: any[] }) {
  const exportCSV = () => {
    const headers = Object.keys(csvData[0])
    const rows = csvData.map((r) => headers.map((h) => r[h as keyof typeof r]).join(','))
    const blob = new Blob([[headers.join(',')].concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'health-data.csv'
    a.click()
    URL.revokeObjectURL(url)
  }
  const downloadPDF = () => {
    // Simple print as a lightweight stand-in for PDF export
    window.print()
  }
  return (
    <div className="flex gap-3">
      <button onClick={downloadPDF} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border shadow-sm hover:shadow transition">
        <FileDown size={16} /> Download PDF Report
      </button>
      <button onClick={exportCSV} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border shadow-sm hover:shadow transition">
        <Download size={16} /> Export CSV Data
      </button>
    </div>
  )
}

export default function ReportsPage() {
  const currentAvgSugar = Math.round(summarySeries.reduce((a, b) => a + b.sugar, 0) / summarySeries.length)
  const hrValues = summarySeries.map((s) => s.heart)
  const hrAvg = Math.round(hrValues.reduce((a, b) => a + b, 0) / hrValues.length)
  const hrMin = Math.min(...hrValues)
  const hrMax = Math.max(...hrValues)
  const last = summarySeries.at(-1)!
  const sleepAvg = (summarySeries.reduce((a, b) => a + b.sleep, 0) / summarySeries.length).toFixed(1)

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-6 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Health Reports</h2>
              <p className="text-gray-500 text-sm">Your detailed health progress and insights</p>
            </div>
            <select className="rounded-lg border bg-white px-3 py-2 text-sm shadow-sm">
              {rangeOptions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <SummaryCard
              title="Blood Sugar (mg/dL)"
              primary={`${currentAvgSugar}`}
              subtitle={currentAvgSugar < 70 ? 'Low' : currentAvgSugar <= 110 ? 'Normal' : 'High'}
              chart={<MiniArea dataKey="sugar" color="#f59e0b" />}
            />
            <SummaryCard
              title="Heart Rate (bpm)"
              primary={`Avg ${hrAvg}`}
              subtitle={`Min ${hrMin} · Max ${hrMax}`}
              chart={<MiniArea dataKey="heart" color="#ef4444" />}
            />
            <SummaryCard
              title="Blood Pressure (mmHg)"
              primary={`${last.systolic} / ${last.diastolic}`}
              subtitle={last.systolic < 120 && last.diastolic < 80 ? 'Normal' : 'Elevated'}
              chart={<MiniArea dataKey="systolic" color="#38bdf8" />}
            />
            <SummaryCard
              title="Sleep Duration (hrs)"
              primary={`${sleepAvg}`}
              subtitle={`Quality ${Number(sleepAvg) >= 7 ? 'Good' : 'Average'}`}
              chart={<MiniArea dataKey="sleep" color="#14b8a6" />}
            />
          </div>

          {/* Trends */}
          <section className="card p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Activity & Health Trends</h3>
            </div>
            <div className="mt-4 h-[340px]">
              <ResponsiveContainer>
                <ComposedChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="steps" fill="#60a5fa" name="Steps Taken" radius={[6,6,0,0]} />
                  <Line yAxisId="left" dataKey="calories" stroke="#ef4444" name="Calories Burned" strokeWidth={2} dot={false} />
                  <Line yAxisId="right" dataKey="water" stroke="#14b8a6" name="Water Intake (L)" strokeWidth={2} dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* BMI & Weight */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="card p-6 h-[320px]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Weight Change</h3>
              </div>
              <div className="mt-3 h-[240px]">
                <ResponsiveContainer>
                  <LineChart data={weightBmi}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line dataKey="weight" stroke="#6366f1" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-6 h-[320px]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">BMI Trend</h3>
                <div className="text-sm">
                  Current: <span className="font-semibold">{weightBmi.at(-1)!.bmi}</span>{' '}
                  <span className="ml-2 text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
                    {weightBmi.at(-1)!.bmi < 18.5 ? 'Underweight' : weightBmi.at(-1)!.bmi < 25 ? 'Healthy' : weightBmi.at(-1)!.bmi < 30 ? 'Overweight' : 'Obese'}
                  </span>
                </div>
              </div>
              <div className="mt-3 h-[240px]">
                <ResponsiveContainer>
                  <BarChart data={weightBmi}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="bmi" fill="#f59e0b" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* Export */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">Download & Export</div>
            <ExportButtons csvData={trends} />
          </div>
        </main>
      </div>
    </div>
  )
}
