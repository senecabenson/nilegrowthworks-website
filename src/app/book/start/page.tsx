import type { Metadata } from 'next'
import IntakeFlow from '@/components/booking/IntakeFlow'

const title = 'Setup questions · NILE GrowthWorks'
const description =
  'A few quick questions about where your business data lives, before you pick a time for your Revenue Leak Diagnostic.'

// A step in the booking, not a page to find in search.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/book/start' },
  robots: { index: false, follow: true },
}

export default function BookStartPage() {
  return <IntakeFlow />
}
