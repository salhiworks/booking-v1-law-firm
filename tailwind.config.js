/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Art direction "Broadsheet": an ivory page, ink type, rules in ink at 18 %, one claret for action.
        page: '#F7F4EC',
        band: '#EFEBE1',
        paper: '#FBFAF6',
        ink: { DEFAULT: '#161514', muted: '#57534B', soft: '#6B675E' },
        primary: { DEFAULT: '#6B1E2E', dark: '#561724', deep: '#3F101A', tint: '#F1E6E3' },
        // A quiet green, used only for "completed" and success notes in the dashboard.
        mint: { DEFAULT: '#7C9A82', soft: '#E4ECE3', ink: '#2F5A3A' },
        line: '#CFCCC5',
        rule: '#161514',
        danger: { DEFAULT: '#9E2A22', soft: '#F8E9E6' },
        warn: { DEFAULT: '#7D4E00', soft: '#F8EEDB' },
      },
      fontFamily: {
        display: ['"Libre Caslon Text"', 'Georgia', 'serif'],
        masthead: ['"Libre Caslon Display"', '"Libre Caslon Text"', 'Georgia', 'serif'],
        sans: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(22,21,20,0.04), 0 8px 24px -14px rgba(22,21,20,0.14)',
        lift: '0 2px 4px rgba(22,21,20,0.06), 0 24px 48px -24px rgba(22,21,20,0.30)',
      },
      maxWidth: { site: '78rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        // The public site has no step animations (art direction: motion none); the dashboard drawer still slides.
        fade: 'none',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
