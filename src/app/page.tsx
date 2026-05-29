import type { Metadata } from 'next'
import Link from 'next/link'
import { generatePageMetadata } from '@/lib/seo'
import { Hero } from '@/components/ui/Hero'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = generatePageMetadata({
  title: 'Ultra Website Builder — UX + SEO from day one',
  description:
    'Build websites with world-class UX and SEO baked in. Typography, accessibility, Core Web Vitals, structured data — all handled out of the box.',
  path: '/',
})

const features = [
  {
    icon: '✦',
    title: '/vi-ux-pro-max',
    description:
      'Comprehensive visual and UX audit. Checks typography, contrast, spacing, accessibility (WCAG AA), responsive design, design-system consistency, and UX flows. Scores each category and applies fixes.',
    href: '/#ux',
    label: 'View UX skill',
  },
  {
    icon: '◎',
    title: '/seo-audit',
    description:
      'Full technical SEO audit. Validates meta tags, Open Graph, JSON-LD structured data, heading hierarchy, Core Web Vitals config, sitemap, robots.txt, and internal linking. 0–100 score with inline fixes.',
    href: '/#seo',
    label: 'View SEO skill',
  },
  {
    icon: '◈',
    title: 'Design System',
    description:
      'Perceptually uniform OKLCH color palette, 8px spacing grid, modular type scale, and CSS custom properties — all wired into Tailwind. Dark mode included.',
    href: '/#features',
    label: 'Explore design system',
  },
  {
    icon: '⬡',
    title: 'Accessible by Default',
    description:
      'Skip link, keyboard navigation, focus-visible rings, ARIA landmarks, semantic HTML, and WCAG 2.1 AA contrast on every component from the start.',
    href: '/#features',
    label: 'Accessibility details',
  },
  {
    icon: '◉',
    title: 'SEO Architecture',
    description:
      'Next.js generateMetadata, per-page canonical URLs, JSON-LD helpers, dynamic sitemap.xml, robots.txt, OG image pipeline, and structured data for Organization, WebSite, Article.',
    href: '/#seo',
    label: 'SEO architecture details',
  },
  {
    icon: '◬',
    title: 'Core Web Vitals',
    description:
      'LCP-optimized images with next/image priority, font-display: swap to eliminate CLS, GPU-composited animations, and reduced-motion support baked into every component.',
    href: '/#features',
    label: 'Web Vitals details',
  },
]

const auditCategories = [
  { name: 'Typography',       score: 10, description: 'Scale, line-height, readability' },
  { name: 'Color & Contrast', score: 10, description: 'WCAG AA/AAA ratios, palette' },
  { name: 'Spacing & Layout', score: 10, description: '8px grid, visual rhythm' },
  { name: 'Responsive',       score: 10, description: 'All viewports 320–1440px' },
  { name: 'Accessibility',    score: 10, description: 'ARIA, keyboard, focus' },
  { name: 'Design System',    score: 10, description: 'Token usage, consistency' },
  { name: 'UX Flows',         score: 10, description: 'CTAs, empty/error states' },
  { name: 'Performance UX',   score: 10, description: 'Reduced motion, animations' },
]

const seoCategories = [
  { name: 'Meta Tags',           max: 15 },
  { name: 'Open Graph / Twitter', max: 10 },
  { name: 'Structured Data',     max: 15 },
  { name: 'Heading Hierarchy',   max: 10 },
  { name: 'Image Alt Text',      max: 10 },
  { name: 'Sitemap & Robots',    max: 10 },
  { name: 'Core Web Vitals',     max: 15 },
  { name: 'URL & Canonical',     max: 10 },
  { name: 'Internal Linking',    max:  5 },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        badge="Two powerful skills in one builder"
        headline="Build Websites with World-Class UX and SEO"
        subheadline="Ultra Website Builder combines a Visual/UX Pro Max audit and a full SEO audit into a single Next.js starter. Run /vi-ux-pro-max or /seo-audit at any time to score, diagnose, and fix your site automatically."
        primaryCta={{ label: 'Get started', href: '#features' }}
        secondaryCta={{ label: 'View on GitHub', href: 'https://github.com' }}
      />

      {/* Features grid */}
      <section id="features" aria-labelledby="features-heading" className="section-padding">
        <div className="container-content">
          <header className="text-center mb-12">
            <h2 id="features-heading" className="text-3xl font-bold text-[var(--color-ink)] text-balance mb-4">
              Everything you need, nothing you don&apos;t
            </h2>
            <p className="text-lg text-[var(--color-ink-secondary)] prose-readable mx-auto">
              Two slash-command skills plus a production-ready Next.js foundation with UX and SEO baked into every layer.
            </p>
          </header>

          <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <li key={feature.title}>
                <Card hoverable className="h-full">
                  <CardHeader>
                    <div aria-hidden="true" className="text-2xl text-primary-500 mb-3">
                      {feature.icon}
                    </div>
                    <h3 className="font-mono font-semibold text-[var(--color-ink)] text-lg">
                      {feature.title}
                    </h3>
                  </CardHeader>
                  <CardBody>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    <Link
                      href={feature.href}
                      className="text-sm font-medium text-primary-600 hover:text-primary-700 underline-offset-2 hover:underline"
                    >
                      {feature.label}
                      <span aria-hidden="true"> →</span>
                    </Link>
                  </CardBody>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* UX Audit breakdown */}
      <section id="ux" aria-labelledby="ux-heading" className="section-padding bg-[var(--color-surface-secondary)]">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">
                /vi-ux-pro-max
              </p>
              <h2 id="ux-heading" className="text-3xl font-bold text-[var(--color-ink)] text-balance mb-6">
                Visual &amp; UX Pro Max Audit
              </h2>
              <p className="text-[var(--color-ink-secondary)] leading-relaxed mb-6">
                Eight audit categories. Each scored out of 10. Runs against your live codebase,
                flags every issue with the file and line number, and optionally applies the fix inline.
              </p>
              <Button variant="secondary" asChild>
                <Link href="/.claude/commands/vi-ux-pro-max.md">Read skill definition →</Link>
              </Button>
            </div>

            <div aria-label="UX audit score categories">
              <ul role="list" className="space-y-3">
                {auditCategories.map((cat) => (
                  <li key={cat.name} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-[var(--color-ink)]">{cat.name}</span>
                        <span className="text-sm text-[var(--color-ink-tertiary)]">{cat.score}/10</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={cat.score}
                        aria-valuemin={0}
                        aria-valuemax={10}
                        aria-label={`${cat.name}: ${cat.score} out of 10`}
                        className="h-2 rounded-full bg-[var(--color-border)]"
                      >
                        <div
                          className="h-2 rounded-full bg-primary-500 transition-all"
                          style={{ width: `${(cat.score / 10) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-[var(--color-ink-tertiary)] mt-1">{cat.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-[var(--color-ink)]">
                Total: 80 points &nbsp;|&nbsp; Grade: A (72–80)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Audit breakdown */}
      <section id="seo" aria-labelledby="seo-heading" className="section-padding">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div aria-label="SEO audit score categories">
              <ul role="list" className="space-y-3">
                {seoCategories.map((cat) => (
                  <li key={cat.name} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-[var(--color-ink)]">{cat.name}</span>
                        <span className="text-sm text-[var(--color-ink-tertiary)]">{cat.max} pts</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-valuenow={cat.max}
                        aria-valuemin={0}
                        aria-valuemax={15}
                        aria-label={`${cat.name}: ${cat.max} points`}
                        className="h-2 rounded-full bg-[var(--color-border)]"
                      >
                        <div
                          className="h-2 rounded-full bg-primary-500 transition-all"
                          style={{ width: `${(cat.max / 15) * 100}%` }}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-[var(--color-ink)]">
                Total: 100 points &nbsp;|&nbsp; Grade: Excellent (90–100)
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">
                /seo-audit
              </p>
              <h2 id="seo-heading" className="text-3xl font-bold text-[var(--color-ink)] text-balance mb-6">
                Full SEO Audit
              </h2>
              <p className="text-[var(--color-ink-secondary)] leading-relaxed mb-6">
                Nine audit categories across 100 points. Covers every technical SEO signal — from
                meta tags and JSON-LD to Core Web Vitals and internal linking — with scored results
                and optional auto-fix.
              </p>
              <Button variant="secondary" asChild>
                <Link href="/.claude/commands/seo-audit.md">Read skill definition →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="section-padding bg-primary-500">
        <div className="container-content text-center">
          <h2 id="cta-heading" className="text-3xl font-bold text-white text-balance mb-4">
            Ready to build the perfect website?
          </h2>
          <p className="text-primary-100 text-lg mb-8 prose-readable mx-auto">
            Clone the repo, run <code className="bg-primary-600 px-2 py-0.5 rounded text-sm font-mono">npm install</code>,
            and invoke <code className="bg-primary-600 px-2 py-0.5 rounded text-sm font-mono">/vi-ux-pro-max</code> or{' '}
            <code className="bg-primary-600 px-2 py-0.5 rounded text-sm font-mono">/seo-audit</code> whenever you need a check.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-primary-50 active:bg-primary-100"
              asChild
            >
              <Link href="https://github.com">Clone on GitHub</Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-white hover:bg-primary-600 border border-primary-300"
              asChild
            >
              <Link href="/docs">Read the docs</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
