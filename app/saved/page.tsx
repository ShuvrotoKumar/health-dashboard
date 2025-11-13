"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { Star, StarOff, Trash2 } from 'lucide-react'

export default function SavedPage() {
  const [items, setItems] = useState(
    [
      { id: 1, title: 'Blood Pressure Tips', tag: 'Article', favorite: true },
      { id: 2, title: 'Meditation Routine – 10 min', tag: 'Routine', favorite: false },
    ] as { id: number; title: string; tag: string; favorite: boolean }[]
  )

  const toggleFav = (id: number) => setItems(prev => prev.map(i => i.id === id ? { ...i, favorite: !i.favorite } : i))
  const removeItem = (id: number) => setItems(prev => prev.filter(i => i.id !== id))

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-10">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h1 className="text-2xl font-bold mb-6">Saved</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
              {items.map((it) => (
                <div
                  key={it.id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 flex items-center justify-between"
                >
                  <div>
                    <div className="font-semibold tracking-tight flex items-center gap-2">
                      {it.title}
                      {it.favorite && <span className="inline-flex items-center gap-1 text-amber-600 text-xs">★<span className="sr-only">favorite</span></span>}
                    </div>
                    <div className="mt-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">{it.tag}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleFav(it.id)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-100" aria-label="Toggle favorite">
                      {it.favorite ? <Star className="text-amber-500" size={16} /> : <StarOff size={16} />}
                    </button>
                    <button onClick={() => removeItem(it.id)} className="p-2 rounded-md border border-gray-300 hover:bg-gray-100" aria-label="Remove">
                      <Trash2 size={16} />
                    </button>
                    <button className="border border-gray-300 rounded-md px-3 py-1 text-sm hover:bg-gray-100">Open</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
