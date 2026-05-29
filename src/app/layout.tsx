import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/ui/Footer'
import { JsonLd } from '@/components/seo/JsonLd'
import { jsonLdOrganization, jsonLdWebSite } from '@/lib/seo'

export const metadata: Metadata = {
  title: {
    default:  'Ultra Website Builder — UX + SEO from day one',
    template: '%s | Ultra Website Builder',
  },
  description:
    'Build websites with world-class UX and SEO baked in. Typography, accessibility, Core Web Vitals, structured data — all handled.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com'),
  openGraph: {
    type:     'website',
    siteName: 'Ultra Website Builder',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index:     true,
    follow:    true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={[jsonLdOrganization(), jsonLdWebSite()]} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Navigation />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
