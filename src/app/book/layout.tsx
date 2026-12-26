import type { Metadata } from 'next'
import { booking } from '@/content/booking'

const title = 'Book a Revenue Leak Diagnostic · NILE GrowthWorks'
const description = `Book a Revenue Leak Diagnostic in San Diego for ${booking.priceLabel}. One live session shows where your service business loses revenue, plus a written report.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/book' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://nilegrowthworks.com/book',
    siteName: 'NILE GrowthWorks',
  },
}

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
