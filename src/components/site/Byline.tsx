import Link from 'next/link'
import { cn } from '@/lib/cn'
import { siteContent } from '@/content/site'

const MONTHS = 'January February March April May June July August September October November December'.split(' ')

/** Takes a plain YYYY-MM-DD so the day never shifts with the server's time zone. */
export function formatDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

export function Byline({ updated, className }: { updated: string; className?: string }) {
  return (
    <p className={cn('text-[15px] text-muted', className)}>
      Written by{' '}
      <Link href="/about" className="link">
        {siteContent.organization.founder}
      </Link>
      , founder. <time dateTime={updated.slice(0, 10)}>Updated {formatDate(updated)}.</time>
    </p>
  )
}
