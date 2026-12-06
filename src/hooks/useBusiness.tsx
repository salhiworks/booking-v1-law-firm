import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { businessToday, dateKey, isValidTimeZone, resolveTimeZone } from '@/lib/businessTime'
import { isMissingFunction, isMissingTable, type DbError } from '@/lib/dbErrors'
import type { BlockedDate, BookedSlot, BusinessHours, BusinessSettings, Service } from '@/types/database'

/**
 * Everything the public site reads, loaded once and shared by the header, hero,
 * consultation index, hours notice, booking and footer.
 *
 * setup:
 *  - 'ready'         booking works
 *  - 'not-set-up'    a new database: the Full Setup SQL has not been run (PGRST205 / 42P01)
 *  - 'needs-update'  an older database: no get_booked_slots (PGRST202) or no time_zone
 *  - 'bad-time-zone' the settings row has a time zone that is not a real IANA name
 *  - 'error'         something else failed (network, permissions); Try again
 */
export type SetupState = 'loading' | 'ready' | 'not-set-up' | 'needs-update' | 'bad-time-zone' | 'error'

export type BusyState =
  | { status: 'idle' | 'loading' }
  | { status: 'ready'; slots: BookedSlot[]; from: string; to: string }
  | { status: 'error' }

interface BusinessState {
  setup: SetupState
  settings: BusinessSettings | null
  services: Service[]
  hours: BusinessHours[]
  blocked: BlockedDate[]
  /** The firm's IANA time zone, once known to be valid. */
  timeZone: string | null
  busy: BusyState
  reload: () => void
  reloadBusy: () => void
}

const BusinessContext = createContext<BusinessState | undefined>(undefined)

/** How far ahead busy times are fetched (get_booked_slots returns at most 62 days). */
const BUSY_WINDOW_DAYS = 45

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [setup, setSetup] = useState<SetupState>('loading')
  const [settings, setSettings] = useState<BusinessSettings | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [hours, setHours] = useState<BusinessHours[]>([])
  const [blocked, setBlocked] = useState<BlockedDate[]>([])
  const [timeZone, setTimeZone] = useState<string | null>(null)
  const [busy, setBusy] = useState<BusyState>({ status: 'idle' })
  const [reloadKey, setReloadKey] = useState(0)
  const [busyKey, setBusyKey] = useState(0)

  useEffect(() => {
    let active = true
    setSetup('loading')
    Promise.all([
      supabase.from('business_settings').select('*').order('created_at', { ascending: true }).limit(1).maybeSingle(),
      supabase.from('services').select('*').eq('is_active', true).order('created_at', { ascending: true }).order('name', { ascending: true }),
      supabase.from('business_hours').select('*').order('weekday', { ascending: true }),
      supabase.from('blocked_dates').select('*').order('blocked_date', { ascending: true }),
    ]).then(([s, sv, h, b]) => {
      if (!active) return
      const errors = [s.error, sv.error, h.error, b.error].filter(Boolean) as DbError[]
      if (errors.some(isMissingTable)) return setSetup('not-set-up')
      if (errors.length) {
        console.error('[business] load failed', errors)
        return setSetup('error')
      }
      const row = (s.data ?? null) as BusinessSettings | null
      setSettings(row)
      setServices(sortServices((sv.data ?? []) as Service[]))
      setHours((h.data ?? []) as BusinessHours[])
      setBlocked((b.data ?? []) as BlockedDate[])
      const zone = resolveTimeZone(row)
      if (zone) {
        setTimeZone(zone)
        setSetup('ready')
      } else if (row && row.time_zone && String(row.time_zone).trim() && !isValidTimeZone(row.time_zone)) {
        setSetup('bad-time-zone')
      } else {
        // The settings row exists but has no time_zone: an older version of the setup SQL.
        setSetup('needs-update')
      }
    }, (err) => {
      if (!active) return
      console.error('[business] load failed', err)
      setSetup('error')
    })
    return () => {
      active = false
    }
  }, [reloadKey])

  // Busy times (never names or contact details) for the booking calendar.
  useEffect(() => {
    if (setup !== 'ready' || !timeZone) return
    let active = true
    const today = businessToday(timeZone)
    const from = dateKey(today)
    const to = dateKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() + BUSY_WINDOW_DAYS))
    setBusy({ status: 'loading' })
    supabase.rpc('get_booked_slots', { p_from: from, p_to: to }).then(({ data, error }) => {
      if (!active) return
      if (error) {
        if (isMissingFunction(error)) {
          setSetup('needs-update')
          return
        }
        console.error('[business] busy times failed', error)
        setBusy({ status: 'error' })
        return
      }
      setBusy({ status: 'ready', slots: (data ?? []) as BookedSlot[], from, to })
    }, () => active && setBusy({ status: 'error' }))
    return () => {
      active = false
    }
  }, [setup, timeZone, busyKey])

  const reload = useCallback(() => setReloadKey((k) => k + 1), [])
  const reloadBusy = useCallback(() => setBusyKey((k) => k + 1), [])

  const value = useMemo<BusinessState>(
    () => ({ setup, settings, services, hours, blocked, timeZone, busy, reload, reloadBusy }),
    [setup, settings, services, hours, blocked, timeZone, busy, reload, reloadBusy]
  )
  return <BusinessContext.Provider value={value}>{children}</BusinessContext.Provider>
}

export function useBusiness() {
  const ctx = useContext(BusinessContext)
  if (!ctx) throw new Error('useBusiness must be used inside BusinessProvider')
  return ctx
}

/** A first meeting for a new client: "Initial Consultation", "First consultation", "New client meeting"… */
const FIRST_MEETING = /initial|first (consultation|meeting)|new client/i
const FOLLOW_UP = /follow[- ]?up|existing client/i

/**
 * The Initial Consultation first (the first meeting for a new client), then the other consultation
 * types in the owner's order, and a follow-up meeting for existing clients last. The sort is stable.
 */
export function sortServices(list: Service[]): Service[] {
  const rank = (s: Service) => (FIRST_MEETING.test(s.name) ? 0 : FOLLOW_UP.test(s.name) ? 2 : 1)
  return [...list].sort((a, b) => rank(a) - rank(b))
}

/** The pieces of the firm's identity, with honest fallbacks (nothing invented). */
export function useBusinessIdentity() {
  const { settings } = useBusiness()
  return {
    name: settings?.business_name?.trim() || '',
    phone: settings?.business_phone?.trim() || '',
    email: settings?.business_email?.trim() || '',
    address: settings?.business_address?.trim() || '',
  }
}
