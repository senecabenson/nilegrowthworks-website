import type { Metadata } from 'next'

const title = 'Privacy · NILE GrowthWorks'
const description =
  'What NILE GrowthWorks collects through this website, what we use it for, who handles it, and how to ask us to correct or delete it.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://nilegrowthworks.com/privacy',
    siteName: 'NILE GrowthWorks',
  },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
