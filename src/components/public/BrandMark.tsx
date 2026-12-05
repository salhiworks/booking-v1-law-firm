/** Words left out of the monogram: "Whitcombe & Ash" → "WA", "Ledger Lane Law Office" → "LL". */
const SKIP = /^(&|and|of|the|law|laws|firm|office|offices|group|llp|llc|pllc|pc|p\.c\.|attorneys?|associates)$/i

/** Two initials of the firm name, or null when the name has none to give. */
export function monogram(name: string): string | null {
  const words = name
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}&]/gu, ''))
    .filter((w) => w && !SKIP.test(w))
  const letters = words.slice(0, 2).map((w) => w[0].toUpperCase())
  return letters.length ? letters.join('') : null
}

/**
 * The firm's mark: two initials in Caslon inside a thin square rule. Without a name yet,
 * two serif stems stand in (the same mark as the favicon). Decorative.
 */
export function BrandMark({ name = '', className = 'h-10 w-10', onDark = false }: { name?: string; className?: string; onDark?: boolean }) {
  const initials = monogram(name)
  const ink = onDark ? '#F7F4EC' : '#161514'
  const claret = onDark ? '#F7F4EC' : '#6B1E2E'
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="61" height="61" fill="none" stroke={ink} strokeWidth="1.5" />
      <rect x="5.5" y="5.5" width="53" height="53" fill="none" stroke={ink} strokeWidth="0.75" />
      {initials ? (
        <text
          x="32"
          y="33"
          textAnchor="middle"
          dominantBaseline="central"
          fill={claret}
          fontFamily="'Libre Caslon Text', Georgia, serif"
          fontSize={initials.length > 1 ? 21 : 28}
          letterSpacing="0.3"
        >
          {initials}
        </text>
      ) : (
        <g fill={claret}>
          <path d="M19 17h12v3h-3.5v24H31v3H19v-3h3.5V20H19z" />
          <path d="M33 17h12v3h-3.5v24H45v3H33v-3h3.5V20H33z" />
        </g>
      )}
    </svg>
  )
}
