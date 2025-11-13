"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function CalendarPage() {
  const items = [
    { id: 1, title: 'Consultation with Dr. James', date: 'Aug 14, 2021', time: '09:30 AM', type: 'Appointment' },
    { id: 2, title: 'Yoga Session', date: 'Aug 15, 2021', time: '07:00 AM', type: 'Activity' },
    { id: 3, title: 'Lab Test – Blood Sugar', date: 'Aug 16, 2021', time: '11:00 AM', type: 'Lab' },
  ]

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Calendar</h2>
              <p className="text-sm text-gray-500">Upcoming appointments and health events</p>
            </div>
          </div>

          <div className="card p-6">
            <div className="grid gap-4">
              {items.map((it) => (
                <div key={it.id} className="flex items-center justify-between border-b last:border-b-0 pb-4 last:pb-0">
                  <div>
                    <div className="font-medium">{it.title}</div>
                    <div className="text-xs text-gray-500 mt-1">{it.type}</div>
                  </div>
                  <div className="text-sm text-gray-600">{it.date} · {it.time}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
