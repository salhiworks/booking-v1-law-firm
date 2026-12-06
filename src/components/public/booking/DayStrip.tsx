import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { dateKey } from '@/lib/businessTime'
import { SITE } from '@/config'
import { prefersReducedMotion } from '@/lib/scrollFocus'

export interface DayOption {
  day: Date
  key: string
  free: number
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(SITE.locale, opts)
const wk = fmt({ weekday: 'short' })
const mo = fmt({ month: 'short' })
const full = fmt({ weekday: 'long', month: 'long', day: 'numeric' })

/** Dates as a horizontal strip of real buttons — thumb-friendly on phones, arrow buttons on larger screens. */
export function DayStrip({
  days,
  selected,
  onSelect,
}: {
  days: DayOption[]
  selected: string | null
  onSelect: (key: string) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)

  // Keep the chosen day in view (for example after "Request this time" in the hero).
  useEffect(() => {
    if (!selected) return
    // Scroll only the strip itself, sideways — never the page, so a page scroll in progress isn't interrupted.
    const box = scroller.current
    const el = box?.querySelector<HTMLElement>(`[data-day="${selected}"]`)
    if (!box || !el) return
    const b = box.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    if (r.left >= b.left && r.right <= b.right) return
    const left = box.scrollLeft + (r.left < b.left ? r.left - b.left - 8 : r.right - b.right + 8)
    box.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [selected])

  const nudge = (dir: 1 | -1) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold text-ink" id="day-strip-label">
          Date
        </p>
        <div className="hidden gap-1 sm:flex">
          <button type="button" className="btn-quiet h-11 w-11 px-0" aria-label="Earlier dates" onClick={() => nudge(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="btn-quiet h-11 w-11 px-0" aria-label="Later dates" onClick={() => nudge(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        role="group"
        aria-labelledby="day-strip-label"
        className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 pt-1 [scrollbar-width:thin]"
      >
        {days.map(({ day, key, free }) => {
          const on = key === selected
          const none = free === 0
          return (
            <button
              key={dateKey(day)}
              type="button"
              data-day={key}
              aria-pressed={on}
              disabled={none}
              aria-label={`${full.format(day)}${none ? ', fully booked' : `, ${free} free ${free === 1 ? 'time' : 'times'}`}`}
              onClick={() => onSelect(key)}
              className={`flex min-h-[84px] w-[68px] shrink-0 snap-start flex-col items-center justify-center border text-center transition-colors duration-150 ${
                on
                  ? 'border-primary bg-primary text-page'
                  : none
                    ? 'cursor-not-allowed border-dashed border-line bg-transparent text-ink-soft'
                    : 'border-[#8A857B] bg-page text-ink hover:border-primary'
              }`}
            >
              <span className={`text-[12px] font-semibold uppercase tracking-[0.1em] ${on ? 'text-page' : ''}`}>{wk.format(day)}</span>
              <span className="font-display text-[24px] leading-tight">{day.getDate()}</span>
              <span className={`text-[12px] ${on ? 'text-page' : 'text-ink-muted'}`}>{none ? 'Full' : mo.format(day)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
