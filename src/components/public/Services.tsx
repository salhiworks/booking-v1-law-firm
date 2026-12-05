import { ArrowRight } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { telHref } from '@/lib/links'
import { formatDuration, formatFee, toRoman } from '@/lib/time'

/**
 * "Consultation types": a two-column index with Roman numerals — name, description,
 * duration · fee in small capitals, and a text-style "Book <name>" button. All from the services table.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24">
      <div className="wrap pb-16 sm:pb-20 lg:pb-24">
        <div className="border-t border-rule pt-10 sm:pt-12">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow-claret">Consultation types</p>
              <h2 id="services-title" className="mt-3 text-[32px] leading-[1.12] sm:text-[42px]">
                Choose the meeting that fits your matter
              </h2>
            </div>
            <p className="max-w-[34rem] text-[17px] text-ink-muted lg:col-span-5">
              Each consultation shows its length and fee before you request it. If you are new to the firm and unsure
              which to choose, begin with the first one listed.
            </p>
          </div>

          {setup === 'loading' ? (
            <ul className="mt-10 grid grid-cols-1 border-t border-line lg:grid-cols-2" aria-label="Loading consultation types">
              {Array.from({ length: 6 }, (_, i) => (
                <li key={i} className="flex gap-5 border-b border-line py-7 lg:odd:border-r lg:odd:pr-10 lg:even:pl-10">
                  <div className="skeleton h-7 w-10" />
                  <div className="flex-1 space-y-2.5">
                    <div className="skeleton h-6 w-1/2" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-4 w-1/3" />
                  </div>
                </li>
              ))}
            </ul>
          ) : services.length === 0 ? (
            <p className="mt-10 border-y border-line py-6 text-[17px] text-ink-muted">
              {setup === 'ready'
                ? 'No consultation types are open for online requests right now.'
                : 'The consultation types will appear here soon.'}{' '}
              {phone ? (
                <>
                  Please call{' '}
                  <a href={telHref(phone)} className="tnum font-semibold text-primary underline underline-offset-4">
                    {phone}
                  </a>{' '}
                  to arrange a meeting.
                </>
              ) : null}
            </p>
          ) : (
            <ol className="mt-10 grid grid-cols-1 border-t border-rule/70 lg:grid-cols-2">
              {services.map((s, i) => {
                const fee = formatFee(s.price)
                return (
                  <li
                    key={s.id}
                    className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-b border-line py-7 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-4 lg:odd:border-r lg:odd:pr-10 lg:even:pl-10"
                  >
                    <span className="pt-[3px] font-display text-[22px] leading-none text-primary sm:text-[24px]" aria-hidden="true">
                      {toRoman(i + 1)}.
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[22px] leading-snug sm:text-[24px]">{s.name}</h3>
                      {s.description && <p className="mt-2 text-[16px] leading-relaxed text-ink-muted">{s.description}</p>}
                      <p className="smallcaps mt-3 text-ink">
                        {formatDuration(s.duration_minutes)}
                        {fee && (
                          <>
                            <span className="mx-2 text-ink-muted" aria-hidden="true">
                              ·
                            </span>
                            {fee}
                          </>
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => requestBooking({ serviceId: s.id })}
                        className="btn-text mt-2"
                        aria-label={`Book ${s.name}`}
                      >
                        Book {s.name}
                        <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
