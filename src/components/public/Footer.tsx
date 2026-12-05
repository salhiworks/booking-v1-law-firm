import { Link } from 'react-router-dom'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'
import { COPY, SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** Groups days with the same hours: "Monday – Friday 9:00 AM – 5:00 PM". */
function hourGroups(hours: ReturnType<typeof useBusiness>['hours']) {
  const rows = WEEK_ORDER.map((d) => {
    const h = hours.find((x) => x.weekday === d)
    const label = h?.is_open && h.start_time && h.end_time ? `${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}` : null
    return { d, label }
  })
  const groups: { from: number; to: number; label: string | null }[] = []
  for (const r of rows) {
    const last = groups[groups.length - 1]
    if (last && last.label === r.label) last.to = r.d
    else groups.push({ from: r.d, to: r.d, label: r.label })
  }
  return groups.filter((g) => g.label)
}

export function Footer() {
  const { hours } = useBusiness()
  const { name, phone, email, address } = useBusinessIdentity()
  const groups = hourGroups(hours)
  const year = new Date().getFullYear()
  const display = name || SITE.fallbackName

  return (
    <footer className="bg-page">
      <div className="wrap">
        <div className="rule-double" aria-hidden="true" />
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark name={name} className="h-11 w-11" />
              <p className="font-display text-[22px] leading-normal text-ink">{display}</p>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-muted">
              Consultations by appointment. Every request stays pending until the firm confirms it.
            </p>
            <a href="#book" className="btn-primary mt-6">
              Request a consultation
            </a>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow">Contact</h2>
            {address && (
              <p className="mt-3 text-[15px] leading-relaxed text-ink">
                {address}
                <br />
                <a
                  href={mapsHref(address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
                >
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </p>
            )}
            <ul className="mt-2 space-y-1 text-[15px]">
              {phone && (
                <li>
                  <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-ink hover:text-primary">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center break-all text-ink hover:text-primary">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="eyebrow">Office hours</h2>
            {groups.length ? (
              <ul className="mt-3 text-[15px]">
                {groups.map((g) => (
                  <li key={g.from} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-2 last:border-0">
                    <span className="text-ink">{g.from === g.to ? WEEKDAYS[g.from] : `${WEEKDAYS[g.from]} – ${WEEKDAYS[g.to]}`}</span>
                    <span className="tnum text-ink">{g.label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] text-ink-muted">See the office hours above.</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule py-5 text-[14px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-ink">{COPY.notLegalAdvice}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <p>
              © {year} {display}
            </p>
            <Link to="/admin" className="inline-flex min-h-[44px] items-center text-ink-muted underline-offset-4 hover:text-primary hover:underline">
              Firm sign-in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
