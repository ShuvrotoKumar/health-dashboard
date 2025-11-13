"use client"

import { Provider, useDispatch, useSelector } from 'react-redux'
import { store, RootState } from './store'
import { setTheme } from './uiSlice'
import { useEffect } from 'react'

function ThemeBridge({ children }: { children: React.ReactNode }) {
  const theme = useSelector((s: RootState) => s.ui.theme)
  const dispatch = useDispatch()

  // load theme once
  useEffect(() => {
    const saved = (typeof window !== 'undefined' && (localStorage.getItem('theme') as 'light' | 'dark' | null)) || null
    if (saved) dispatch(setTheme(saved))
  }, [dispatch])

  // apply theme class and persist
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      root.classList.toggle('dark', theme === 'dark')
      localStorage.setItem('theme', theme)
    }
  }, [theme])

  return <>{children}</>
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeBridge>{children}</ThemeBridge>
    </Provider>
  )
}
