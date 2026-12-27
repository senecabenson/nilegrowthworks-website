import type { Config } from 'tailwindcss'

/**
 * page, alt, fg, muted, rule, gold, accent, field and danger follow light and dark mode,
 * and switch again inside .band and .paper. See the tokens in globals.css.
 * ember, navy and ink are the fixed brand colors.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'var(--bg)',
        alt: 'var(--bg2)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        rule: 'var(--rule)',
        gold: 'var(--gold-text)',
        accent: 'var(--teal)',
        field: 'var(--field)',
        danger: 'var(--danger)',
        ink: '#141414',
        navy: '#1A2744',
        ember: '#D6B53A',
        'ember-soft': '#E6CB6F',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
