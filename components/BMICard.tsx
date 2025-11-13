"use client"

type Props = { heightCm: number; weightKg: number }

export default function BMICard({ heightCm, weightKg }: Props) {
  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1))
  const status = bmi < 18.5 ? 'Underweight' : bmi < 25 ? "You're Healthy" : bmi < 30 ? 'Overweight' : 'Obese'
  const percent = Math.min(100, Math.max(0, ((bmi - 15) / (40 - 15)) * 100))

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">BMI Calculator</h3>
        <button className="text-sm bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">Last Week ▾</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#edcfb6] text-gray-900 rounded-xl p-4">
          <div className="text-sm">Height</div>
          <div className="text-xl font-semibold">{heightCm} <span className="text-sm">cm</span></div>
        </div>
        <div className="bg-[#a7d6e6] text-gray-900 rounded-xl p-4">
          <div className="text-sm">Weight</div>
          <div className="text-xl font-semibold">{weightKg} <span className="text-sm">kg</span></div>
        </div>
      </div>

      <div className="bg-white/5 rounded-2xl p-4">
        <div className="text-sm text-white/70">Body Mass Index (BMI)</div>
        <div className="mt-2 text-3xl font-semibold">{bmi}</div>
        <div className="mt-1 inline-flex items-center text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-300">{status}</div>
        <div className="mt-4">
          <div className="h-2 w-full rounded-full bg-white/10 relative">
            <div className="absolute top-1/2 -translate-y-1/2 h-2 rounded-full bg-gradient-to-r from-rose-400 via-emerald-400 to-rose-400" style={{ width: `${percent}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-white/60 mt-2">
            <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
          </div>
        </div>
      </div>
    </div>
  )
}
