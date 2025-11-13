"use client"

import { ArrowUpRight, ChevronRight } from 'lucide-react'

export default function BodyMeasurements() {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-white text-lg font-semibold">Body Measurements</div>
        <div className="text-white/60 text-xs">Last checked 2 Days Ago</div>
        <div className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-white/10">Inverted Triangle Body Shape</div>
      </div>

      <div className="grid grid-cols-2 gap-4 items-start">
        <div className="space-y-4">
          <MetricCard label="Chest (in)" value="44.5" up />
          <MetricCard label="Waist (in)" value="34" />
          <MetricCard label="Hip (in)" value="42.5" />
        </div>
        <div className="flex justify-center">
          <figure className="w-40">
            <svg viewBox="0 0 140 360" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="skin" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f8d6be" />
                  <stop offset="100%" stopColor="#f0c8ae" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="40" r="26" fill="url(#skin)" />
              <rect x="45" y="66" width="50" height="70" rx="14" fill="#f2d9c5" />
              <rect x="48" y="136" width="44" height="60" rx="12" fill="#11151a" />
              <rect x="42" y="196" width="56" height="60" rx="12" fill="#11151a" />
              <rect x="50" y="256" width="16" height="70" rx="8" fill="#11151a" />
              <rect x="74" y="256" width="16" height="70" rx="8" fill="#11151a" />
              <ellipse cx="70" cy="96" rx="40" ry="8" fill="#f28f8f" opacity="0.6" />
            </svg>
          </figure>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ label, value, up }: { label: string; value: string; up?: boolean }) {
  return (
    <div className="bg-white/5 rounded-xl p-4 text-white">
      <div className="text-xs text-white/70">{label}</div>
      <div className="mt-1 text-2xl font-semibold flex items-center gap-1">{value} {up && <ArrowUpRight size={16} className="text-emerald-400" />}</div>
      <div className="mt-2 text-[10px] text-white/50 inline-flex items-center">View Trend <ChevronRight size={12} /></div>
    </div>
  )
}
