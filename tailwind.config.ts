import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  'oklch(97% 0.02 250)',
          100: 'oklch(93% 0.05 250)',
          200: 'oklch(86% 0.10 250)',
          300: 'oklch(76% 0.14 250)',
          400: 'oklch(65% 0.18 250)',
          500: 'oklch(55% 0.20 250)',
          600: 'oklch(46% 0.20 250)',
          700: 'oklch(38% 0.18 250)',
          800: 'oklch(30% 0.14 250)',
          900: 'oklch(22% 0.09 250)',
          950: 'oklch(15% 0.05 250)',
        },
        surface: {
          DEFAULT: 'oklch(99% 0 0)',
          secondary: 'oklch(96% 0.005 250)',
          tertiary: 'oklch(93% 0.01 250)',
        },
        ink: {
          DEFAULT: 'oklch(15% 0.02 250)',
          secondary: 'oklch(40% 0.02 250)',
          tertiary: 'oklch(60% 0.02 250)',
          inverse: 'oklch(99% 0 0)',
        },
        success: 'oklch(55% 0.18 145)',
        warning: 'oklch(65% 0.18 75)',
        error: 'oklch(55% 0.22 25)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        xs:   ['0.75rem',  { lineHeight: '1.125rem' }],
        sm:   ['0.875rem', { lineHeight: '1.375rem' }],
        base: ['1rem',     { lineHeight: '1.625rem' }],
        lg:   ['1.125rem', { lineHeight: '1.75rem' }],
        xl:   ['1.25rem',  { lineHeight: '1.875rem' }],
        '2xl':['1.5rem',   { lineHeight: '2rem',    letterSpacing: '-0.01em' }],
        '3xl':['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em' }],
        '4xl':['2.25rem',  { lineHeight: '2.5rem',  letterSpacing: '-0.02em' }],
        '5xl':['3rem',     { lineHeight: '1.1',     letterSpacing: '-0.03em' }],
        '6xl':['3.75rem',  { lineHeight: '1.05',    letterSpacing: '-0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        prose: '65ch',
        content: '1200px',
      },
      borderRadius: {
        sm:   '0.25rem',
        DEFAULT: '0.5rem',
        md:   '0.5rem',
        lg:   '0.75rem',
        xl:   '1rem',
        '2xl':'1.5rem',
      },
      boxShadow: {
        card:   '0 1px 3px 0 oklch(0% 0 0 / 0.08), 0 1px 2px -1px oklch(0% 0 0 / 0.06)',
        'card-hover': '0 4px 12px 0 oklch(0% 0 0 / 0.10), 0 2px 4px -2px oklch(0% 0 0 / 0.06)',
        focus:  '0 0 0 3px oklch(55% 0.20 250 / 0.4)',
      },
      animation: {
        'fade-in':    'fadeIn 0.2s ease-out',
        'slide-up':   'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' },                    to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}

export default config
