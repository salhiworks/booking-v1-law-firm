import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { businessNow, businessToday, dateKey, resolveTimeZone, DEFAULT_TIME_ZONE } from '@/lib/businessTime'
import type { BusinessSettings } from '@/types/database'

/**
 * The firm settings row for the dashboard, plus "today" and "now" on the firm's
 * clock — so the dashboard's Today, Upcoming and Past never depend on the device's time zone.
 */
interface AdminBusinessState {
  settings: BusinessSettings | null
  loaded: boolean
  timeZone: string
  todayKey: string
  nowMinutes: () => number
  setSettings: (s: BusinessSettings) => void
  reload: () => void
}

const Ctx = createContext<AdminBusinessState | undefined>(undefined)

export function AdminBusinessProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<BusinessSettings | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [key, setKey] = useState(0)

  useEffect(() => {
    let active = true
    supabase
      .from('business_settings')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (error) console.error('[business_settings]', error)
        setSettings((data as BusinessSettings | null) ?? null)
        setLoaded(true)
      })
    return () => {
      active = false
    }
  }, [key])

  const timeZone = resolveTimeZone(settings) ?? DEFAULT_TIME_ZONE
  const todayKey = dateKey(businessToday(timeZone))
  const nowMinutes = useCallback(() => {
    const n = businessNow(timeZone)
    return n.getHours() * 60 + n.getMinutes()
  }, [timeZone])
  const reload = useCallback(() => setKey((k) => k + 1), [])

  const value = useMemo(
    () => ({ settings, loaded, timeZone, todayKey, nowMinutes, setSettings, reload }),
    [settings, loaded, timeZone, todayKey, nowMinutes, reload]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAdminBusiness() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAdminBusiness must be used inside AdminBusinessProvider')
  return ctx
}
