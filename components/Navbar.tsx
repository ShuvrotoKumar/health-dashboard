"use client"

import { Search, Calendar, Bell, User, Sun, Moon } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/lib/store'
import { toggleTheme } from '@/lib/uiSlice'
import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'

export default function Navbar() {
  const today = 'August 12, 2021'
  const theme = useSelector((s: RootState) => s.ui.theme)
  const dispatch = useDispatch()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!menuRef.current) return
      if (!menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-[var(--bg)]/80 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/60">
      <div className="container-max py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Health Overview</h1>
          <div className="text-gray-500 text-sm">{today}</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-soft">
            <Search className="text-gray-400" size={18} />
            <input placeholder="Search" className="outline-none w-40 bg-transparent text-sm" />
          </div>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-xl bg-white shadow-soft flex items-center justify-center w-9 h-9"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/calendar" className="p-2 rounded-xl bg-white shadow-soft" aria-label="Calendar">
            <Calendar size={18} />
          </Link>
          <Link href="/notifications" className="p-2 rounded-xl bg-white shadow-soft relative" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-rose-500 rounded-full" />
          </Link>
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="h-9 w-9 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 grid place-items-center text-white"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Profile menu"
            >
              <User size={16} />
            </button>
            {menuOpen && (
              <div role="menu" className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border overflow-hidden">
                <Link href="/profile" className="block px-3 py-2 text-sm hover:bg-gray-50 text-black " role="menuitem">View Profile</Link>
                <Link href="/settings" className="block px-3 py-2 text-sm hover:bg-gray-50 text-black" role="menuitem">Settings</Link>
                <Link href="/saved" className="block px-3 py-2 text-sm hover:bg-gray-50 text-black" role="menuitem">Saved</Link>
                <button onClick={()=>alert('Signing out (mock)')} className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 text-black" role="menuitem">Sign out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
