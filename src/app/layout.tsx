import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'
import { PageShell } from '@/components/layout/PageShell'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/schema'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nilegrowthworks.com'),
  title: 'Revenue Operations for San Diego Service Businesses | NILE',
  description: 'NILE GrowthWorks finds where a service business leaks revenue, then builds the systems that stop it. Start with a $500 diagnostic. San Diego, CA.',
  keywords: ['revenue operations', 'automation', 'service business', 'San Diego', 'RevOps', 'CRM', 'lead follow-up'],
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.webmanifest',
  ...(process.env.NEXT_PUBLIC_GSC_TOKEN && {
    verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN },
  }),
  icons: {
    icon: [
      { url: '/logos/nile-logo-charcoal.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/logos/nile-logo-white.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'NILE GrowthWorks | Revenue Operations & Automation',
    description: 'Revenue operations and automation for San Diego service businesses doing $500K to $5M. We find the leak. We build the system. We keep it running.',
    type: 'website',
    url: 'https://nilegrowthworks.com',
    siteName: 'NILE GrowthWorks',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NILE GrowthWorks | Revenue Operations & Automation',
    description: 'Revenue operations and automation for San Diego service businesses doing $500K to $5M.',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0f1f2' },
    { media: '(prefers-color-scheme: dark)', color: '#141414' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="antialiased selection:bg-ember selection:text-ink">
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebsiteSchema()} />
        <PageShell>{children}</PageShell>
      </body>
    </html>
  )
}
