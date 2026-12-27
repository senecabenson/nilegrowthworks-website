import Link from 'next/link'
import { PageHero } from '@/components/site/PageHero'

export const metadata = { title: 'Page not found · NILE GrowthWorks', robots: { index: false } }

export default function NotFound() {
  return (
    <PageHero label="404" title="This page isn't here." lede="The link is old, or it was typed wrong. Everything else still runs.">
      <p className="mt-8 flex flex-wrap items-center gap-5">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
        <Link href="/contact" className="link py-2 font-semibold">
          Tell us what you were after
        </Link>
      </p>
    </PageHero>
  )
}
