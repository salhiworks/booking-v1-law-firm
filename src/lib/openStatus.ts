import type { BlockedDate, BusinessHours } from '@/types/database'
import { businessNow, businessToday, dateKey } from './businessTime'
import { hoursFor, isBlocked } from './availability'
import { formatDbTime, toMinutes, WEEKDAYS } from './time'

/** Today's opening hours on the firm's clock, in words. Null until the data is known. */
export function todayStatus(hours: BusinessHours[], blocked: BlockedDate[], timeZone: string | null): string | null {
  if (!timeZone || !hours.length) return null
  const today = businessToday(timeZone)
  const now = businessNow(timeZone)
  const nowM = now.getHours() * 60 + now.getMinutes()
  const h = isBlocked(today, blocked) ? null : hoursFor(today, hours)
  if (h && nowM < toMinutes(h.end_time)) {
    return `Open today ${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}`
  }
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
    const next = isBlocked(d, blocked) ? null : hoursFor(d, hours)
    if (next) {
      const when = i === 1 ? 'tomorrow' : WEEKDAYS[d.getDay()]
      return `${h ? 'Closed now' : 'Closed today'} · Opens ${when} at ${formatDbTime(next.start_time)}`
    }
  }
  return h ? 'Closed now' : 'Closed today'
}

/** True when `key` (YYYY-MM-DD) is today on the firm's clock. */
export function isTodayKey(key: string, timeZone: string | null) {
  return Boolean(timeZone) && dateKey(businessToday(timeZone as string)) === key
}

/**
 * The hero's consultation column, in the words Prompt 1 asks for:
 * "Open today 9:00 AM – 5:00 PM" or "Closed today, next open Monday 9:00 AM".
 * Null when the hours are missing (the line is then left out).
 */
export function openTodayLine(hours: BusinessHours[], blocked: BlockedDate[], timeZone: string | null): string | null {
  if (!timeZone || !hours.some((h) => h.is_open && h.start_time && h.end_time)) return null
  const today = businessToday(timeZone)
  const now = businessNow(timeZone)
  const nowM = now.getHours() * 60 + now.getMinutes()
  const h = isBlocked(today, blocked) ? null : hoursFor(today, hours)
  if (h && nowM < toMinutes(h.end_time)) return `Open today ${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}`
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
    const next = isBlocked(d, blocked) ? null : hoursFor(d, hours)
    if (next) {
      const when = i === 1 ? 'tomorrow' : WEEKDAYS[d.getDay()]
      return `${h ? 'Closed for today' : 'Closed today'}, next open ${when} ${formatDbTime(next.start_time)}`
    }
  }
  return h ? 'Closed for today' : 'Closed today'
}
