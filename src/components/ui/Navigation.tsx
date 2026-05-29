'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

interface NavItem {
  label: string
  href: string
}

interface NavigationProps {
  items?: NavItem[]
  siteName?: string
}

const defaultItems: NavItem[] = [
  { label: 'Features',  href: '/#features' },
  { label: 'UX Audit',  href: '/#ux' },
  { label: 'SEO Audit', href: '/#seo' },
  { label: 'Docs',      href: '/docs' },
]

export function Navigation({ items = defaultItems, siteName = 'Ultra Builder' }: NavigationProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Skip link — first focusable element on page */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-sm">
        <nav
          role="navigation"
          aria-label="Main navigation"
          className="container-content flex h-16 items-center justify-between"
        >
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-[var(--color-ink)] hover:text-primary-500 transition-colors focus-visible:rounded"
            aria-label={`${siteName} — go to homepage`}
          >
            {siteName}
          </Link>

          {/* Desktop nav */}
          <ul role="list" className="hidden md:flex items-center gap-1">
            {items.map((item) => {
              const isCurrent = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={[
                      'px-4 py-2 rounded text-sm font-medium transition-colors',
                      isCurrent
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-secondary)]',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-secondary)]"
          >
            <span aria-hidden="true" className="block w-5 h-0.5 bg-current mb-1" />
            <span aria-hidden="true" className="block w-5 h-0.5 bg-current mb-1" />
            <span aria-hidden="true" className="block w-5 h-0.5 bg-current" />
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)]">
            <ul role="list" className="container-content py-4 flex flex-col gap-1">
              {items.map((item) => {
                const isCurrent = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={[
                        'block px-4 py-3 rounded text-sm font-medium min-h-[44px] flex items-center',
                        isCurrent
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-secondary)]',
                      ].join(' ')}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
