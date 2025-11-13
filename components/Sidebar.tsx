"use client"

import { LayoutGrid, Activity, FileBarChart2, Settings, Clock3, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { icon: LayoutGrid, label: 'Dashboard', href: '/' },
  { icon: FileBarChart2, label: 'Reports', href: '/reports' },
  { icon: Bookmark, label: 'Saved', href: '/saved' },
  { icon: Clock3, label: 'History', href: '/history' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-20 md:w-24 bg-white border-r flex flex-col items-center py-6 gap-6">
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 to-rose-400" />
      <nav className="flex-1 flex flex-col items-center gap-5">
        {items.map(({ icon: Icon, label, href }) => {
          const active = pathname === href
          return (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className={`p-3 rounded-2xl border shadow-sm transition-colors ${
                active ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} strokeWidth={1.75} />
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
