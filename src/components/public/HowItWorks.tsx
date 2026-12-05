import { COPY } from '@/config'
import { toRoman } from '@/lib/time'

/**
 * The signature element: "How a consultation works" in three newspaper columns with column
 * rules, and beside them the attorney–client confidentiality notice in a thin ruled box.
 * The copy lives in config.ts (COPY) so the owner can edit it in one place.
 */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-24">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <p className="eyebrow-claret">By appointment</p>
        <h2 id="how-title" className="mt-3 text-[32px] leading-[1.12] sm:text-[42px]">
          How a consultation works
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
          <ol className="grid grid-cols-1 border-t border-rule md:grid-cols-3 xl:col-span-9">
            {COPY.steps.map((s, i) => (
              <li
                key={s.title}
                className="border-b border-line py-7 md:border-b-0 md:px-7 md:py-8 md:first:pl-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-line md:last:pr-0"
              >
                <p className="font-display text-[15px] text-primary">
                  <span className="sr-only">Step </span>
                  {toRoman(i + 1)}.
                </p>
                <h3 className="mt-2 text-[22px] leading-snug">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-ink-muted [hyphens:auto]">{s.body}</p>
              </li>
            ))}
          </ol>

          <aside aria-labelledby="confidentiality-title" className="self-start border border-rule p-[5px] xl:col-span-3">
            <div className="border border-rule/50 px-5 py-6">
              <h3 id="confidentiality-title" className="eyebrow">
                A note on confidentiality
              </h3>
              <p className="mt-3 font-display text-[18px] leading-[1.5] text-ink">{COPY.confidentiality}</p>
              <a href="#book" className="btn-text mt-3 text-[14px]">
                Go to the request form
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
