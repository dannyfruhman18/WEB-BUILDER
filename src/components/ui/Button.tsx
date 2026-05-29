import { forwardRef, isValidElement, cloneElement } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  asChild?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 disabled:bg-primary-200',
  secondary: 'bg-[var(--color-surface-secondary)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-surface-tertiary)] active:bg-[var(--color-surface-tertiary)] disabled:opacity-50',
  ghost:     'bg-transparent text-primary-600 hover:bg-primary-50 active:bg-primary-100 disabled:opacity-50',
  danger:    'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 disabled:bg-red-200',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8  px-3   text-sm   gap-1.5 min-w-[44px]',
  md: 'h-11 px-5   text-base gap-2   min-w-[44px]',
  lg: 'h-13 px-6   text-lg   gap-2.5 min-w-[44px]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', loading = false, className = '', children, disabled, asChild, ...props },
    ref,
  ) {
    const classes = [
      'inline-flex items-center justify-center rounded font-medium',
      'transition-colors duration-[200ms]',
      'focus-visible:outline-none focus-visible:shadow-focus',
      variantClasses[variant],
      sizeClasses[size],
      (disabled || loading) ? 'cursor-not-allowed' : 'cursor-pointer',
      className,
    ].join(' ')

    if (asChild && isValidElement(children)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return cloneElement(children as React.ReactElement<any>, { className: classes })
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        className={classes}
        {...props}
      >
        {loading && (
          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    )
  },
)
