export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Bring `target` to the top of the view (smoothly unless the visitor prefers reduced motion),
 * then move keyboard focus to `focusEl` without a second jump.
 */
export function scrollThenFocus(target: HTMLElement | null, focusEl: HTMLElement | null) {
  target?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  focusEl?.focus({ preventScroll: true })
}
