import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatTimeRange, WEEK_ORDER, WEEKDAYS } from '@/lib/time'

/** Hours and location, set like a printed notice in two ruled columns. Everything comes from the database. */
export function LocationNotice() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-24 bg-band">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <p className="eyebrow-claret">Notice</p>
        <h2 id="location-title" className="mt-3 text-[32px] leading-[1.12] sm:text-[42px]">
          Hours and location
        </h2>

        <div className="rule-double mt-10" aria-hidden="true" />
        <div className="grid grid-cols-1 border-b border-rule md:grid-cols-2">
          <div className="py-8 md:pr-10 lg:pr-14">
            <h3 className="eyebrow">Office hours</h3>
            {loading ? (
              <div className="mt-5 space-y-3" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="skeleton h-5 w-full" />
                ))}
              </div>
            ) : hours.length === 0 ? (
              <p className="mt-4 text-ink-muted">The office hours will be published soon.</p>
            ) : (
              <table className="mt-3 w-full text-[16px]">
                <caption className="sr-only">Office hours, Monday to Sunday</caption>
                <tbody>
                  {WEEK_ORDER.map((dow) => {
                    const h = hours.find((x) => x.weekday === dow)
                    const open = h?.is_open && h.start_time && h.end_time
                    const today = dow === todayDow
                    return (
                      <tr key={dow} className="border-b border-line last:border-0">
                        <th scope="row" className={`py-3 pr-4 text-left font-display text-[17px] ${today ? 'text-ink' : 'font-normal text-ink'}`}>
                          {WEEKDAYS[dow]}
                          {today && <span className="smallcaps ml-3 text-[11.5px] font-semibold text-primary">Today</span>}
                        </th>
                        <td className={`tnum whitespace-nowrap py-3 text-right text-[15px] min-[360px]:text-[17px] ${open ? 'text-ink' : 'text-ink-muted'} ${today ? 'font-semibold' : ''}`}>
                          {open ? formatTimeRange(h!.start_time, h!.end_time) : 'Closed'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="border-t border-line py-8 md:border-l md:border-t-0 md:pl-10 lg:pl-14">
            <h3 className="eyebrow">Where to find the firm</h3>
            {loading ? (
              <div className="mt-5 space-y-3" aria-hidden="true">
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton h-5 w-1/2" />
                <div className="skeleton h-5 w-2/3" />
              </div>
            ) : (
              <dl className="mt-3 text-[16px]">
                {address && (
                  <div className="border-b border-line py-4">
                    <dt className="smallcaps text-[12px] text-ink-muted">Address</dt>
                    <dd className="mt-1">
                      <p className="font-display text-[20px] leading-snug text-ink">{address}</p>
                      <a
                        href={mapsHref(address)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex min-h-[44px] items-center font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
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
                {email && (
                  <div className="py-4">
                    <dt className="smallcaps text-[12px] text-ink-muted">Email</dt>
                    <dd className="mt-1 min-w-0">
                      <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center break-all text-[18px] text-ink hover:text-primary">
                        {email}
                      </a>
                    </dd>
                  </div>
                )}
                {!address && !phone && !email && <p className="py-4 text-ink-muted">The firm’s contact details will be published soon.</p>}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
