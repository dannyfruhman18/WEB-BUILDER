import Link from 'next/link'

interface FooterLink {
  label: string
  href: string
}

interface FooterSection {
  title: string
  links: FooterLink[]
}

interface FooterProps {
  siteName?: string
  sections?: FooterSection[]
}

const defaultSections: FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features',   href: '/#features' },
      { label: 'UX Audit',   href: '/#ux' },
      { label: 'SEO Audit',  href: '/#seo' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Changelog',     href: '/changelog' },
    ],
  },
]

export function Footer({ siteName = 'Ultra Builder', sections = defaultSections }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer role="contentinfo" className="border-t border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
      <div className="container-content py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-lg font-bold text-[var(--color-ink)] hover:text-primary-500 transition-colors"
              aria-label={`${siteName} homepage`}
            >
              {siteName}
            </Link>
            <p className="mt-3 text-sm text-[var(--color-ink-tertiary)] prose-readable leading-relaxed">
              Build websites with world-class UX and SEO built in from day one.
            </p>
          </div>

          {/* Link sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-sm font-semibold text-[var(--color-ink)] mb-4 uppercase tracking-wider">
                {section.title}
              </h2>
              <ul role="list" className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--color-ink-tertiary)]">
            &copy; {year} {siteName}. All rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul role="list" className="flex items-center gap-6">
              {[
                { label: 'Privacy', href: '/privacy' },
                { label: 'Terms',   href: '/terms' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-ink-tertiary)] hover:text-[var(--color-ink)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
