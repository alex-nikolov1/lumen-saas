import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  // Class strategy, inverted: dark is the default; `html.light` opts out.
  // `dark:` utilities therefore apply everywhere except inside `.light`.
  darkMode: ['variant', '&:not(.light *)'],
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
    './app.vue',
    './error.vue',
    './data/**/*.ts',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        fg: token('fg'),
        muted: token('muted'),
        subtle: token('subtle'),
        line: token('line'),
        accent: token('accent'),
        brand: { indigo: '#6366F1', violet: '#8B5CF6' },
        success: token('success'),
      },
      maxWidth: { site: '1200px' },
      transitionTimingFunction: {
        out: 'cubic-bezier(.2,.7,.2,1)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(24px)', filter: 'blur(8px)' },
          to: { opacity: '1', transform: 'none', filter: 'none' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        rise: 'rise .8s cubic-bezier(.2,.7,.2,1) both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
