import Link from 'next/link'
import { Button } from './Button'

interface HeroProps {
  headline: string
  subheadline: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  badge?: string
}

export function Hero({ headline, subheadline, primaryCta, secondaryCta, badge }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="section-padding text-center bg-gradient-to-b from-[var(--color-surface-secondary)] to-[var(--color-surface)]"
    >
      <div className="container-content max-w-3xl mx-auto">
        {badge && (
          <div
            role="note"
            aria-label="Announcement"
            className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full text-sm font-medium bg-primary-50 text-primary-700 border border-primary-200"
          >
            <span aria-hidden="true">✦</span>
            {badge}
          </div>
        )}

        <h1
          id="hero-heading"
          className="text-4xl sm:text-5xl font-bold text-[var(--color-ink)] text-balance mb-6 leading-tight"
        >
          {headline}
        </h1>

        <p className="text-lg sm:text-xl text-[var(--color-ink-secondary)] prose-readable mx-auto mb-10 leading-relaxed">
          {subheadline}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>

          {secondaryCta && (
            <Button variant="secondary" size="lg" asChild>
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
