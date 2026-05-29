import type { Metadata } from 'next'
import Link from 'next/link'
import { generatePageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { jsonLdOrganization } from '@/lib/seo'
import { Card, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = generatePageMetadata({
  title: 'Vantage Industries Corporation | Powering Progress. Shaping Tomorrow.',
  description:
    'Vantage Industries is a global Fortune 500 conglomerate with $89.4B in annual revenue, 187,000 employees across 68 countries, operating in energy, manufacturing, digital solutions, and healthcare.',
  path: '/',
})

/* ─── Data ──────────────────────────────────────────────────────────── */

const metrics = [
  { value: '$89.4B',  label: 'Annual Revenue',     note: 'FY 2024' },
  { value: '187K+',   label: 'Employees Worldwide', note: 'As of Q4 2024' },
  { value: '68',      label: 'Countries',           note: 'Global operations' },
  { value: '$142B',   label: 'Market Capitalisation',note: 'NYSE: VGI' },
]

const businesses = [
  {
    id:          'energy',
    icon:        '⚡',
    name:        'Energy & Infrastructure',
    revenue:     '$31.2B',
    description: 'Grid modernisation, renewable energy integration, and large-scale infrastructure for power utilities and governments across six continents.',
    highlights:  ['Smart grid technology', 'Offshore wind & solar', 'Power transmission', 'Water infrastructure'],
    href:        '/energy',
    color:       'from-amber-500/10 to-amber-500/5',
    accent:      'text-amber-600',
    border:      'border-amber-200',
  },
  {
    id:          'manufacturing',
    icon:        '⚙',
    name:        'Advanced Manufacturing',
    revenue:     '$24.8B',
    description: 'Precision engineering, industrial automation, and aerospace-grade components produced in 94 facilities under ISO 9001 and AS9100 certifications.',
    highlights:  ['Aerospace components', 'Industrial automation', 'Defence systems', 'Additive manufacturing'],
    href:        '/manufacturing',
    color:       'from-slate-500/10 to-slate-500/5',
    accent:      'text-slate-600',
    border:      'border-slate-200',
  },
  {
    id:          'digital',
    icon:        '◈',
    name:        'Digital Solutions',
    revenue:     '$19.7B',
    description: 'Enterprise AI, industrial IoT platforms, and cloud-native software that powers the operational technology stack of the Global 2000.',
    highlights:  ['Industrial IoT', 'AI & machine learning', 'Cybersecurity', 'Digital twin platforms'],
    href:        '/digital',
    color:       'from-primary-500/10 to-primary-500/5',
    accent:      'text-primary-600',
    border:      'border-primary-200',
  },
  {
    id:          'healthcare',
    icon:        '⬡',
    name:        'Healthcare Technology',
    revenue:     '$13.7B',
    description: 'Medical imaging, diagnostics, and hospital-grade infrastructure deployed in 12,000+ healthcare facilities across 52 countries.',
    highlights:  ['Diagnostic imaging', 'Patient monitoring', 'Hospital IT systems', 'Life sciences instruments'],
    href:        '/healthcare',
    color:       'from-emerald-500/10 to-emerald-500/5',
    accent:      'text-emerald-600',
    border:      'border-emerald-200',
  },
]

const news = [
  {
    category: 'Press Release',
    date:     'May 22, 2025',
    headline: 'Vantage Industries Reports Record Q1 2025 Revenue of $23.1B, Raises Full-Year Guidance',
    summary:  'Organic revenue growth of 8% across all four business segments; Digital Solutions backlog reaches all-time high of $41B.',
    href:     '/newsroom/q1-2025-results',
  },
  {
    category: 'Sustainability',
    date:     'May 14, 2025',
    headline: 'Vantage Achieves 40% Reduction in Scope 1 & 2 Emissions Versus 2019 Baseline',
    summary:  'On track to reach net-zero operations by 2040 as part of the Vantage Climate Commitment, three years ahead of original schedule.',
    href:     '/newsroom/emissions-milestone',
  },
  {
    category: 'Innovation',
    date:     'May 6, 2025',
    headline: 'Vantage Digital Launches VantageEdge AI Platform for Industrial Asset Management',
    summary:  'The platform, built on a foundation of 18 patents, delivers 30% reduction in unplanned downtime for customers in its first year of deployment.',
    href:     '/newsroom/vantage-edge-launch',
  },
]

const esgMetrics = [
  { value: '40%',    label: 'Scope 1 & 2 emissions reduction since 2019' },
  { value: '$4.2B',  label: 'Invested in clean energy infrastructure in 2024' },
  { value: '38%',    label: 'Women in senior leadership roles' },
  { value: '2040',   label: 'Net-zero target year — 3 years ahead of plan' },
  { value: '96%',    label: 'Supplier code of conduct compliance' },
  { value: '12.4M',  label: 'Lives improved through healthcare programs' },
]

const irMetrics = [
  { label: 'Stock Price',         value: '$347.82',  change: '+1.4%',  positive: true },
  { label: 'Market Cap',          value: '$142.1B',  change: '+12% YTD', positive: true },
  { label: 'Dividend Yield',      value: '1.8%',     change: '22nd consecutive year', positive: true },
  { label: 'P/E Ratio',           value: '24.6×',    change: 'vs 22.1× sector avg', positive: true },
  { label: 'Revenue Growth',      value: '+8.2%',    change: 'Organic, FY 2024',    positive: true },
  { label: 'Free Cash Flow',      value: '$11.4B',   change: 'FCF margin 12.8%',     positive: true },
]

const awards = [
  { name: "Fortune's Most Admired Companies", year: '2025 — #4 in Industrials' },
  { name: 'CDP Climate A-List',               year: '11 consecutive years' },
  { name: 'Bloomberg Gender-Equality Index',  year: '2021–2025' },
  { name: 'Dow Jones Sustainability Index',   year: 'Industry leader, 2018–2025' },
  { name: 'Forbes Global 2000',               year: '#38 overall' },
  { name: 'TIME100 Most Influential Companies', year: '2024' },
]

/* ─── Page ──────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLdOrganization()} />

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-slate-950"
      >
        {/* Background gradient layers */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-primary-950 opacity-90" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,oklch(55%_0.20_250/0.15),transparent)]" />
        {/* Subtle grid texture */}
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(oklch(100%_0_0) 1px, transparent 1px), linear-gradient(90deg, oklch(100%_0_0) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

        <div className="relative container-content py-24 lg:py-32">
          {/* Ticker badge */}
          <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/70 text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span>NYSE: <strong className="text-white font-semibold">VGI</strong></span>
            <span className="text-white/30">|</span>
            <span className="text-emerald-400 font-medium">$347.82</span>
            <span className="text-emerald-400 text-xs">▲ +1.4%</span>
          </div>

          <h1 id="hero-heading" className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight text-balance max-w-4xl mb-6">
            Powering Progress.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-primary-400">
              Shaping Tomorrow.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/65 max-w-2xl mb-10 leading-relaxed">
            Vantage Industries is a global Fortune 500 conglomerate delivering critical infrastructure,
            advanced technology, and healthcare solutions to governments, enterprises, and communities
            in 68 countries.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-white/90 active:bg-white/80">
              <Link href="/#businesses">Explore our businesses</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-white border border-white/20 hover:bg-white/10 hover:text-white active:bg-white/15">
              <Link href="/#investors">Investor relations</Link>
            </Button>
          </div>
        </div>

        {/* Metrics strip */}
        <div className="relative container-content pb-0">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-t-2xl overflow-hidden border border-white/10 border-b-0">
            {metrics.map((m) => (
              <div key={m.label} className="bg-white/5 backdrop-blur-sm px-6 py-6">
                <dt className="text-white/55 text-xs font-medium uppercase tracking-widest mb-1">{m.label}</dt>
                <dd className="text-3xl font-bold text-white mb-0.5">{m.value}</dd>
                <p className="text-white/40 text-xs">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Businesses ────────────────────────────────────────────── */}
      <section id="businesses" aria-labelledby="businesses-heading" className="section-padding bg-[var(--color-surface)]">
        <div className="container-content">
          <header className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-3">Our Businesses</p>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 id="businesses-heading" className="text-4xl font-bold text-[var(--color-ink)] text-balance max-w-lg">
                Four segments. One global platform.
              </h2>
              <p className="text-[var(--color-ink-secondary)] max-w-xs sm:text-right text-sm leading-relaxed">
                Each segment operates with autonomy and accountability, unified by shared values and technology infrastructure.
              </p>
            </div>
          </header>

          <ul role="list" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {businesses.map((biz) => (
              <li key={biz.id}>
                <Card hoverable className={`h-full bg-gradient-to-br ${biz.color} border ${biz.border} group`}>
                  <CardBody className="p-8">
                    <div className="flex items-start justify-between mb-5">
                      <span aria-hidden="true" className={`text-3xl ${biz.accent}`}>{biz.icon}</span>
                      <span className="text-xs font-mono text-[var(--color-ink-tertiary)] border border-[var(--color-border)] rounded px-2 py-1">
                        {biz.revenue} revenue
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--color-ink)] mb-3">{biz.name}</h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed mb-5">
                      {biz.description}
                    </p>

                    <ul role="list" className="grid grid-cols-2 gap-1.5 mb-6">
                      {biz.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-[var(--color-ink-secondary)]">
                          <span aria-hidden="true" className={`h-1 w-1 rounded-full ${biz.accent.replace('text-', 'bg-')}`} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={biz.href}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${biz.accent} group-hover:gap-3 transition-all`}
                      aria-label={`Learn more about ${biz.name}`}
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                  </CardBody>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Newsroom ──────────────────────────────────────────────── */}
      <section id="newsroom" aria-labelledby="newsroom-heading" className="section-padding bg-[var(--color-surface-secondary)]">
        <div className="container-content">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-2">Newsroom</p>
              <h2 id="newsroom-heading" className="text-3xl font-bold text-[var(--color-ink)]">Latest from Vantage</h2>
            </div>
            <Link
              href="/newsroom"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 whitespace-nowrap"
              aria-label="View all news and press releases"
            >
              View all news →
            </Link>
          </div>

          <ul role="list" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((item) => (
              <li key={item.href}>
                <Card hoverable className="h-full flex flex-col">
                  <CardBody className="flex flex-col h-full p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 border border-primary-100 px-2.5 py-1 rounded-full">
                        {item.category}
                      </span>
                      <time dateTime={item.date} className="text-xs text-[var(--color-ink-tertiary)]">
                        {item.date}
                      </time>
                    </div>

                    <h3 className="font-semibold text-[var(--color-ink)] leading-snug mb-3 flex-1">
                      {item.headline}
                    </h3>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed mb-5">
                      {item.summary}
                    </p>

                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-primary-600 hover:text-primary-700"
                      aria-label={`Read full article: ${item.headline}`}
                    >
                      Read full release →
                    </Link>
                  </CardBody>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Sustainability ────────────────────────────────────────── */}
      <section id="sustainability" aria-labelledby="sustainability-heading" className="section-padding bg-emerald-950 text-white overflow-hidden relative">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_50%,oklch(55%_0.18_145/0.12),transparent)]" />

        <div className="relative container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mb-4">
                Vantage Climate Commitment
              </p>
              <h2 id="sustainability-heading" className="text-4xl font-bold text-white text-balance mb-6 leading-tight">
                Net zero by 2040.<br />
                <span className="text-emerald-400">Three years ahead of plan.</span>
              </h2>
              <p className="text-white/65 leading-relaxed mb-8 max-w-lg">
                Sustainability isn't a side initiative — it's a core business strategy. We've committed
                $4.2 billion to clean energy infrastructure in 2024 alone, reduced Scope 1 & 2 emissions
                by 40% since 2019, and tied 30% of executive compensation to ESG performance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="md" className="bg-emerald-500 text-white hover:bg-emerald-400 active:bg-emerald-600">
                  <Link href="/sustainability">Read our ESG report</Link>
                </Button>
                <Button asChild size="md" variant="ghost" className="text-white border border-white/20 hover:bg-white/10 hover:text-white">
                  <Link href="/sustainability/climate">Climate commitment</Link>
                </Button>
              </div>
            </div>

            <div>
              <dl className="grid grid-cols-2 gap-4">
                {esgMetrics.map((m) => (
                  <div key={m.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                    <dt className="text-white/50 text-xs leading-tight mb-2">{m.label}</dt>
                    <dd className="text-3xl font-bold text-emerald-400">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Investor Relations ────────────────────────────────────── */}
      <section id="investors" aria-labelledby="investors-heading" className="section-padding bg-slate-900 text-white">
        <div className="container-content">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-400 mb-2">
                Investor Relations
              </p>
              <h2 id="investors-heading" className="text-3xl font-bold text-white">
                NYSE: VGI — Key Financials
              </h2>
            </div>
            <Link
              href="/investors"
              className="text-sm font-semibold text-primary-400 hover:text-primary-300 whitespace-nowrap"
              aria-label="Visit full investor relations page"
            >
              Full IR page →
            </Link>
          </div>

          <dl className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {irMetrics.map((m) => (
              <div key={m.label} className="bg-white/5 border border-white/10 rounded-xl px-6 py-5">
                <dt className="text-white/50 text-xs font-medium uppercase tracking-wider mb-2">{m.label}</dt>
                <dd className="text-2xl font-bold text-white mb-1">{m.value}</dd>
                <p className={`text-xs font-medium ${m.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                  {m.change}
                </p>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Q1 2025 Earnings Release',  href: '/investors/q1-2025' },
              { label: '2024 Annual Report',         href: '/investors/annual-report-2024' },
              { label: 'Upcoming Events Calendar',   href: '/investors/events' },
              { label: 'SEC Filings',                href: '/investors/sec-filings' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white border border-white/15 hover:border-white/30 rounded px-4 py-2.5 transition-colors"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards & Recognition ──────────────────────────────────── */}
      <section aria-labelledby="awards-heading" className="py-14 bg-[var(--color-surface-secondary)] border-y border-[var(--color-border)]">
        <div className="container-content">
          <h2 id="awards-heading" className="sr-only">Awards and Recognition</h2>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-ink-tertiary)] text-center mb-8">
            Recognised for performance, sustainability, and leadership
          </p>
          <ul role="list" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {awards.map((award) => (
              <li key={award.name} className="text-center px-3 py-4 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]">
                <p className="text-xs font-semibold text-[var(--color-ink)] leading-tight mb-1.5">{award.name}</p>
                <p className="text-xs text-[var(--color-ink-tertiary)]">{award.year}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Careers ───────────────────────────────────────────────── */}
      <section id="careers" aria-labelledby="careers-heading" className="section-padding bg-[var(--color-surface)]">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 mb-4">Careers</p>
              <h2 id="careers-heading" className="text-4xl font-bold text-[var(--color-ink)] text-balance mb-6">
                Join 187,000 professionals building a better world.
              </h2>
              <p className="text-[var(--color-ink-secondary)] leading-relaxed mb-8">
                From engineers designing next-generation power grids to data scientists building AI
                platforms, Vantage offers the scale, resources, and mission to do your best work.
                We operate in 68 countries — there's likely a role near you.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/careers">Explore open roles</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/careers/graduate">Graduate programmes</Link>
                </Button>
              </div>
            </div>

            {/* Right — benefits grid */}
            <div>
              <h3 className="text-sm font-semibold text-[var(--color-ink-secondary)] uppercase tracking-widest mb-6">
                Why Vantage
              </h3>
              <ul role="list" className="grid grid-cols-2 gap-4">
                {[
                  { icon: '◈', title: 'Global mobility',   desc: 'Assignments across 68 countries' },
                  { icon: '⬡', title: 'Health & wellbeing', desc: 'Comprehensive medical for whole family' },
                  { icon: '◉', title: 'Learning & development', desc: '120+ hrs training per employee/year' },
                  { icon: '⚡', title: 'Meaningful impact',  desc: 'Infrastructure that powers daily life' },
                  { icon: '◬', title: 'Competitive pay',    desc: 'Top-quartile comp + equity programme' },
                  { icon: '✦', title: 'Inclusive culture',  desc: '38% women in senior leadership' },
                ].map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-primary-500 text-lg leading-none mt-0.5">{b.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-ink)]">{b.title}</p>
                      <p className="text-xs text-[var(--color-ink-tertiary)] mt-0.5">{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────── */}
      <section aria-labelledby="cta-heading" className="py-20 bg-primary-600 text-white">
        <div className="container-content text-center">
          <h2 id="cta-heading" className="text-3xl font-bold text-white text-balance mb-4">
            Partner with Vantage Industries
          </h2>
          <p className="text-primary-100 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            From billion-dollar infrastructure programmes to enterprise software deployments,
            our teams are ready to work with you at scale.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-primary-700 hover:bg-primary-50 active:bg-primary-100">
              <Link href="/contact">Contact our team</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-white border border-primary-300 hover:bg-primary-500 hover:text-white">
              <Link href="/about">About Vantage</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
