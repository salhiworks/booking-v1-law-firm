import { ArrowDown } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { businessToday } from '@/lib/businessTime'
import { openTodayLine } from '@/lib/openStatus'
import { mapsHref, telHref } from '@/lib/links'
import { COPY, SITE } from '@/config'

const longDate = new Intl.DateTimeFormat(SITE.locale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

/**
 * The front page: a masthead rule, a large Caslon headline over eight columns with a short
 * deck, a vertical hairline, and a narrow consultation column with today's hours (from the
 * database, on the firm's clock), the address, the phone and the one primary action. No photo.
 */
export function Hero() {
  const { setup, hours, blocked, timeZone } = useBusiness()
  const { address, phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const loading = setup === 'loading'
  const today = timeZone ? longDate.format(businessToday(timeZone)) : null
  const status = setup === 'ready' ? openTodayLine(hours, blocked, timeZone) : null

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-24">
      <div className="wrap pt-5 sm:pt-8">
        {/* Folio line: today's date on the firm's clock (real data, or nothing). */}
        <div className="flex min-h-[28px] items-end justify-between gap-4 pb-2.5">
          <p className="smallcaps text-[12px] text-ink-muted">{today ?? ''}</p>
          <p className="smallcaps hidden text-[12px] text-primary sm:block">By appointment</p>
        </div>
        <div className="rule-double" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="pb-10 pt-9 sm:pb-14 sm:pt-12 lg:col-span-8 lg:pb-20 lg:pr-12 lg:pt-16">
            <h1
              id="hero-title"
              className="font-masthead text-[40px] leading-[1.06] tracking-[-0.012em] sm:text-[56px] lg:text-[64px] xl:text-[74px]"
            >
              {COPY.headline}
            </h1>
            <p className="mt-6 max-w-[38rem] text-[18px] leading-[1.65] text-ink-muted sm:mt-8 sm:text-[19px]">{COPY.deck}</p>
            <a href="#services" className="btn-text mt-6">
              See the consultation types
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          <aside
            aria-label="Consultations by appointment"
            className="border-t border-rule/80 pb-12 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pb-20 lg:pl-10 lg:pt-16"
          >
            <p className="eyebrow-claret">Consultations by appointment</p>
            <div className="mt-4 min-h-[60px]">
              {loading ? (
                <div aria-hidden="true">
                  <div className="skeleton h-6 w-56" />
                  <div className="skeleton mt-2 h-6 w-40" />
                </div>
              ) : status ? (
                <p className="tnum font-display text-[22px] leading-snug text-ink">{status}</p>
              ) : null}
            </div>

            <dl className="mt-6 border-t border-line text-[16px]">
              {loading ? (
                <div className="space-y-2 py-4" aria-hidden="true">
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-2/3" />
                </div>
              ) : (
                <>
                  {address && (
                    <div className="border-b border-line py-4">
                      <dt className="smallcaps text-[12px] text-ink-muted">Address</dt>
                      <dd className="mt-1 text-ink">
                        {address}
                        <a
                          href={mapsHref(address)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 flex min-h-[44px] items-center text-[15px] font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
                        >
                          Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                        </a>
                      </dd>
                    </div>
                  )}
                  {phone && (
                    <div className="border-b border-line py-4">
                      <dt className="smallcaps text-[12px] text-ink-muted">Telephone</dt>
                      <dd className="mt-1">
                        <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-[18px] text-ink hover:text-primary">
                          {phone}
                        </a>
                      </dd>
                    </div>
                  )}
                </>
              )}
            </dl>

            <button type="button" onClick={() => requestBooking({})} className="btn-primary mt-7 h-[52px] w-full text-[16px]">
              Request a consultation
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
