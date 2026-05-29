import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/ui/Footer'
import { JsonLd } from '@/components/seo/JsonLd'
import { jsonLdOrganization, jsonLdWebSite } from '@/lib/seo'

export const metadata: Metadata = {
  title: {
    default:  'Vantage Industries Corporation | Powering Progress. Shaping Tomorrow.',
    template: '%s | Vantage Industries',
  },
  description:
    'Vantage Industries is a global Fortune 500 conglomerate operating across energy & infrastructure, advanced manufacturing, digital solutions, and healthcare technology in 68 countries.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vantageindustries.com'),
  openGraph: {
    type:     'website',
    siteName: 'Vantage Industries Corporation',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

const navItems = [
  { label: 'About',          href: '/#about' },
  { label: 'Businesses',     href: '/#businesses' },
  { label: 'Sustainability', href: '/#sustainability' },
  { label: 'Investors',      href: '/#investors' },
  { label: 'Newsroom',       href: '/#newsroom' },
  { label: 'Careers',        href: '/#careers' },
]

const footerSections = [
  {
    title: 'Company',
    links: [
      { label: 'About Vantage',   href: '/about' },
      { label: 'Leadership',      href: '/leadership' },
      { label: 'History',         href: '/history' },
      { label: 'Global Presence', href: '/global' },
    ],
  },
  {
    title: 'Businesses',
    links: [
      { label: 'Energy & Infrastructure', href: '/energy' },
      { label: 'Advanced Manufacturing',  href: '/manufacturing' },
      { label: 'Digital Solutions',       href: '/digital' },
      { label: 'Healthcare Technology',   href: '/healthcare' },
    ],
  },
  {
    title: 'Investors',
    links: [
      { label: 'Stock Information', href: '/investors/stock' },
      { label: 'Financial Reports', href: '/investors/financials' },
      { label: 'Governance',        href: '/investors/governance' },
      { label: 'IR Contacts',       href: '/investors/contacts' },
    ],
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={[jsonLdOrganization(), jsonLdWebSite()]} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Navigation items={navItems} siteName="Vantage Industries" />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer siteName="Vantage Industries Corporation" sections={footerSections} />
      </body>
    </html>
  )
}
