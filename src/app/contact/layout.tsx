import type { Metadata } from 'next'

const title = 'Contact · NILE GrowthWorks'
const description =
  'Contact NILE GrowthWorks, a revenue operations and automation firm in San Diego. Ask about a Full Engagement, a Custom Build, or the Client Admin Autopilot.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://nilegrowthworks.com/contact',
    siteName: 'NILE GrowthWorks',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
