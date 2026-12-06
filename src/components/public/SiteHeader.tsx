import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Consultation types' },
  { href: '#how', label: 'How it works' },
  { href: '#location', label: 'Hours & location' },
]

/** The masthead: monogram and firm name in Caslon, a quiet index of sections, one claret action. */
export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const display = name || (setup === 'loading' ? '' : SITE.fallbackName)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex min-h-[44px] min-w-0 items-center gap-3">
          <BrandMark name={name} className="h-10 w-10" />
          <span className="min-w-0 font-display text-[18px] leading-[1.15] text-ink [overflow-wrap:break-word] sm:text-[21px]">{display}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-[44px] items-center text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-1">
            Request a consultation
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center border-b border-line font-display text-[19px] text-ink hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary my-3 w-full">
            Request a consultation
          </a>
        </nav>
      </div>
    </header>
  )
}
