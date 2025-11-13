"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Profile</h2>
              <p className="text-sm text-gray-500">Your account details</p>
            </div>
          </div>

          <div className="card p-6 max-w-2xl">
            <div className="flex items-start gap-4">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-sky-400 to-blue-600" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <label className="text-sm">
                  <div className="text-gray-600">Full Name</div>
                  <input defaultValue="Alex Johnson" className="mt-1 w-full rounded-lg border px-3 py-2 bg-white" />
                </label>
                <label className="text-sm">
                  <div className="text-gray-600">Email</div>
                  <input defaultValue="alex@example.com" type="email" className="mt-1 w-full rounded-lg border px-3 py-2 bg-white" />
                </label>
                <label className="text-sm md:col-span-2">
                  <div className="text-gray-600">Bio</div>
                  <textarea defaultValue="Health enthusiast and runner." className="mt-1 w-full rounded-lg border px-3 py-2 bg-white" />
                </label>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">Save</button>
              <button className="px-4 py-2 rounded-lg border bg-white">Cancel</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
