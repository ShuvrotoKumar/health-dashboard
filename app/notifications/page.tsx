"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function NotificationsPage() {
  const notifications = [
    { id: 1, title: 'New lab report available', time: '2h ago', read: false },
    { id: 2, title: 'Appointment confirmed for Aug 14, 2021', time: '1d ago', read: true },
    { id: 3, title: 'Drink water reminder', time: '2d ago', read: true },
  ]

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Notifications</h2>
              <p className="text-sm text-gray-500">Your latest alerts and updates</p>
            </div>
          </div>

          <div className="card">
            {notifications.map((n, idx) => (
              <div key={n.id} className={`p-4 flex items-center justify-between ${idx!==notifications.length-1? 'border-b':''}`}>
                <div>
                  <div className={`font-medium ${!n.read? '':'text-gray-700'}`}>{n.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{n.time}</div>
                </div>
                {!n.read && <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
