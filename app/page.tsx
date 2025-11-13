"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import OverviewCard from '@/components/OverviewCard'
import ActivityChart from '@/components/ActivityChart'
import BMICard from '@/components/BMICard'
import BodyMeasurements from '@/components/BodyMeasurements'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max grid grid-cols-1 xl:grid-cols-3 gap-6 pb-10">
          <section className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <OverviewCard title="Blood Sugar" value="80" unit="mg / dL" status="Normal" tone="amber" />
              <OverviewCard title="Heart Rate" value="98" unit="bpm" status="Normal" tone="rose" />
              <OverviewCard title="Blood Pressure" value="102 / 72" unit="mmHg" status="Normal" tone="sky" />
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }} className="card p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Activity Growth</h3>
                <select className="rounded-lg border bg-white px-3 py-2 text-sm shadow-sm">
                  <option>Jan 2025</option>
                  <option>Feb 2025</option>
                  <option>Mar 2025</option>
                </select>
              </div>
              <div className="mt-4">
                <ActivityChart />
              </div>
            </motion.div>

            <div className="card px-6 py-5 flex items-center justify-between rounded-2xl">
              <h4 className="text-base font-semibold text-gray-800">Upcoming Appointment</h4>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#DDF5F8] text-[#2B6E7C] shadow-sm">August 14, 2025</span>
                <span className="text-gray-600">Consultation with Dr. James</span>
              </div>
            </div>
          </section>

          <aside className="xl:col-span-1">
            <div className="rounded-2xl bg-[#1f2226] text-white p-6 space-y-6">
              <BMICard heightCm={170} weightKg={72} />
              <BodyMeasurements />
            </div>
          </aside>
        </main>
      </div>
    </div>
  )
}
