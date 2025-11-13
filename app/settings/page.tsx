"use client"

import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/lib/store'
import { toggleTheme, setTheme } from '@/lib/uiSlice'
import { Eye, EyeOff, Trash2, Info } from 'lucide-react'

export default function SettingsPage() {
  const theme = useSelector((s: RootState) => s.ui.theme)
  const dispatch = useDispatch()

  // Local settings persisted to localStorage
  type Settings = {
    fullName: string
    email: string
    phone: string
    emailNotif: boolean
    smsNotif: boolean
    pushNotif: boolean
    dailyStepGoal: number
    trackWeight: boolean
    reminders: boolean
    reminderTime: string
    fontSize: 'small' | 'medium' | 'large'
  }

  const [settings, setSettings] = useState<Settings>({
    fullName: '',
    email: '',
    phone: '',
    emailNotif: true,
    smsNotif: false,
    pushNotif: true,
    dailyStepGoal: 8000,
    trackWeight: true,
    reminders: false,
    reminderTime: '09:00',
    fontSize: 'medium',
  })

  useEffect(() => {
    const raw = localStorage.getItem('settings')
    if (raw) setSettings({ ...settings, ...JSON.parse(raw) })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveSettings = () => {
    localStorage.setItem('settings', JSON.stringify(settings))
    alert('Settings saved (mock)')
  }

  // Account password state
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const pwValid = useMemo(() => pw.next.length >= 8 && pw.next === pw.confirm, [pw])

  const changePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pwValid) return
    alert('Password updated (mock)')
    setPw({ current: '', next: '', confirm: '' })
  }

  // Delete account modal
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className={'flex min-h-screen'}>
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="container-max py-6 space-y-8">
          <h2 className="text-2xl font-semibold">Settings</h2>

          {/* Grid layout */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="xl:col-span-2 space-y-6">
              {/* Profile */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Profile Settings</h3>
                <div className="flex items-start gap-4">
                  <label className="w-20 h-20 rounded-full bg-gray-100 grid place-items-center text-sm text-gray-500 cursor-pointer">
                    Upload
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                    <Input label="Full name" value={settings.fullName} onChange={(v)=>setSettings(s=>({...s, fullName:v}))} required />
                    <Input label="Email" type="email" value={settings.email} onChange={(v)=>setSettings(s=>({...s, email:v}))} required helper="We’ll never share your email."/>
                    <Input label="Phone" type="tel" value={settings.phone} onChange={(v)=>setSettings(s=>({...s, phone:v}))} />
                  </div>
                </div>
                <div className="mt-4">
                  <button onClick={saveSettings} className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">Save changes</button>
                </div>
              </div>

              {/* Account */}
              <div className="card p-6 space-y-4">
                <h3 className="text-lg font-semibold">Account Settings</h3>
                <form onSubmit={changePassword} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <PasswordInput label="Current password" value={pw.current} onChange={(v)=>setPw(p=>({...p, current:v}))} show={showPw} setShow={setShowPw} />
                  <PasswordInput label="New password" value={pw.next} onChange={(v)=>setPw(p=>({...p, next:v}))} show={showPw} setShow={setShowPw} />
                  <PasswordInput label="Confirm new password" value={pw.confirm} onChange={(v)=>setPw(p=>({...p, confirm:v}))} show={showPw} setShow={setShowPw} />
                  <div className="md:col-span-3 flex items-center justify-between">
                    <div className="text-xs text-gray-500">Use at least 8 characters.</div>
                    <button disabled={!pwValid} className="px-4 py-2 rounded-lg border bg-white disabled:opacity-50">Change password</button>
                  </div>
                </form>
                <div className="pt-4 border-t flex items-center justify-between">
                  <div>
                    <div className="font-medium">Delete account</div>
                    <div className="text-xs text-gray-500">This action is irreversible.</div>
                  </div>
                  <button onClick={()=>setConfirmOpen(true)} className="px-3 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700 inline-flex items-center gap-2"><Trash2 size={16}/> Delete</button>
                </div>
              </div>

              {/* Notifications */}
              <div className="card p-6 space-y-4">
                <h3 className="text-lg font-semibold">Notification Settings</h3>
                <ToggleRow label="Email notifications" checked={settings.emailNotif} onChange={(v)=>setSettings(s=>({...s,emailNotif:v}))} />
                <ToggleRow label="SMS notifications" checked={settings.smsNotif} onChange={(v)=>setSettings(s=>({...s,smsNotif:v}))} />
                <ToggleRow label="Push notifications" checked={settings.pushNotif} onChange={(v)=>setSettings(s=>({...s,pushNotif:v}))} />
              </div>

              {/* Health preferences */}
              <div className="card p-6 space-y-4">
                <h3 className="text-lg font-semibold">Health Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input label="Daily step goal" type="number" value={String(settings.dailyStepGoal)} onChange={(v)=>setSettings(s=>({...s,dailyStepGoal: Number(v)}))} />
                  <Select label="Font size" value={settings.fontSize} onChange={(v)=>setSettings(s=>({...s,fontSize: v as any}))} options={[{label:'Small',value:'small'},{label:'Medium',value:'medium'},{label:'Large',value:'large'}]} />
                  <div className="flex items-end"><button onClick={saveSettings} className="px-4 py-2 rounded-lg border bg-white">Save</button></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <ToggleRow label="Weight tracking" checked={settings.trackWeight} onChange={(v)=>setSettings(s=>({...s,trackWeight:v}))} />
                  <ToggleRow label="Reminders" checked={settings.reminders} onChange={(v)=>setSettings(s=>({...s,reminders:v}))} helper="Enable to set a time" />
                  <Input label="Reminder time" type="time" value={settings.reminderTime} onChange={(v)=>setSettings(s=>({...s,reminderTime:v}))} disabled={!settings.reminders} />
                </div>
              </div>
            </div>

            {/* Right column: Theme & Preview */}
            <div className="space-y-6">
              <div className="card p-6 space-y-3">
                <h3 className="text-lg font-semibold">Theme & Appearance</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Dark Mode</div>
                    <div className="text-xs text-gray-500">Toggle global theme.</div>
                  </div>
                  <button onClick={()=>dispatch(toggleTheme())} className="px-3 py-1.5 rounded-lg border bg-white">{theme==='dark'?'Switch to Light':'Switch to Dark'}</button>
                </div>
                <div className="text-xs text-gray-500 inline-flex items-center gap-1"><Info size={12}/> Theme is saved automatically.</div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-3">Preview</h3>
                <div className={`rounded-xl p-4 ${theme==='dark'?'bg-[#1f2226] text-white':'bg-gray-50'}`} style={{ fontSize: settings.fontSize==='small'?'0.9rem':settings.fontSize==='large'?'1.1rem':'1rem' }}>
                  <div className="font-semibold">Health Overview</div>
                  <div className="text-gray-500 text-sm">August 12, 2021</div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="bg-white/70 dark:bg-white/10 rounded-lg p-3">
                      <div className="text-xs text-gray-500">Steps</div>
                      <div className="text-xl font-semibold">{settings.dailyStepGoal.toLocaleString()}</div>
                    </div>
                    <div className="bg-white/70 dark:bg-white/10 rounded-lg p-3">
                      <div className="text-xs text-gray-500">Weight</div>
                      <div className="text-xl font-semibold">{settings.trackWeight? 'Tracking' : 'Off'}</div>
                    </div>
                    <div className="bg p-3 rounded-lg bg-white/70 dark:bg-white/10">
                      <div className="text-xs text-gray-500">Reminders</div>
                      <div className="text-xl font-semibold">{settings.reminders? settings.reminderTime : 'Disabled'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Delete modal */}
          {confirmOpen && (
            <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
              <div className="bg-white rounded-xl p-6 w-full max-w-md">
                <h4 className="text-lg font-semibold">Delete account?</h4>
                <p className="text-sm text-gray-500 mt-1">This cannot be undone. Your data will be permanently removed.</p>
                <div className="mt-4 flex justify-end gap-2">
                  <button onClick={()=>setConfirmOpen(false)} className="px-3 py-1.5 rounded-lg border">Cancel</button>
                  <button onClick={()=>{setConfirmOpen(false); alert('Account delete requested (mock)')}} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white">Delete</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function Input({ label, value, onChange, type='text', required=false, disabled=false, helper }: { label: string; value: string; onChange: (v: string)=>void; type?: string; required?: boolean; disabled?: boolean; helper?: string }) {
  return (
    <label className="text-sm w-full">
      <span className="text-gray-600">{label}</span>
      <input
        type={type}
        required={required}
        disabled={disabled}
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border px-3 py-2 bg-white disabled:opacity-50"
      />
      {helper && <div className="text-[11px] text-gray-500 mt-1">{helper}</div>}
    </label>
  )
}

function PasswordInput({ label, value, onChange, show, setShow }: { label: string; value: string; onChange: (v:string)=>void; show: boolean; setShow: (v:boolean)=>void }) {
  return (
    <label className="text-sm w-full">
      <span className="text-gray-600">{label}</span>
      <div className="mt-1 flex items-center rounded-lg border bg-white">
        <input type={show? 'text':'password'} value={value} onChange={(e)=>onChange(e.target.value)} className="flex-1 px-3 py-2 bg-transparent outline-none" />
        <button type="button" onClick={()=>setShow(!show)} className="px-3 text-gray-500">{show? <EyeOff size={16}/> : <Eye size={16}/>}</button>
      </div>
    </label>
  )
}

function ToggleRow({ label, checked, onChange, helper }: { label: string; checked: boolean; onChange: (v:boolean)=>void; helper?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="font-medium text-sm">{label}</div>
        {helper && <div className="text-xs text-gray-500">{helper}</div>}
      </div>
      <button
        type="button"
        onClick={()=>onChange(!checked)}
        className={`relative w-12 h-7 rounded-full transition ${checked? 'bg-emerald-500':'bg-gray-300'}`}
        aria-pressed={checked}
      >
        <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition ${checked? 'translate-x-5':''}`} />
      </button>
    </div>
  )
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string)=>void; options: {label:string; value:string}[] }) {
  return (
    <label className="text-sm w-full">
      <span className="text-gray-600">{label}</span>
      <select value={value} onChange={(e)=>onChange(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 bg-white">
        {options.map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}
