/** Design token constants — mirrors CSS custom properties in globals.css */

export const spacing = {
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const

export const typeScale = {
  '2xs': '0.563rem',
  xs:    '0.75rem',
  sm:    '0.875rem',
  base:  '1rem',
  lg:    '1.125rem',
  xl:    '1.333rem',
  '2xl': '1.777rem',
  '3xl': '2.369rem',
  '4xl': '3.157rem',
  '5xl': '4.209rem',
} as const

export const lineHeight = {
  tight:   1.1,
  snug:    1.25,
  heading: 1.3,
  normal:  1.5,
  relaxed: 1.625,
  loose:   1.75,
} as const

export const breakpoints = {
  sm:  '640px',
  md:  '768px',
  lg:  '1024px',
  xl:  '1280px',
  '2xl': '1536px',
} as const

export const zIndex = {
  behind:  -1,
  base:     0,
  raised:   10,
  dropdown: 20,
  sticky:   30,
  overlay:  40,
  modal:    50,
  toast:    60,
} as const

export const duration = {
  instant: '0ms',
  fast:    '100ms',
  normal:  '200ms',
  slow:    '300ms',
  slower:  '500ms',
} as const

/** WCAG minimum contrast ratios */
export const contrast = {
  aa:         4.5,
  aaLarge:    3.0,
  aaa:        7.0,
  aaaLarge:   4.5,
  uiComponent:3.0,
} as const

/** Minimum touch target size per WCAG 2.5.5 */
export const minTouchTarget = 44 // px
