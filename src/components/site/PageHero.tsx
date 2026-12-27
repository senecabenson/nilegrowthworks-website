import { cn } from '@/lib/cn'
import { Byline } from '@/components/site/Byline'

interface PageHeroProps {
  label: string
  title: string
  /** Set in gold italic after the title. */
  accent?: string
  lede?: React.ReactNode
  updated?: string
  /** Sits beside the copy on wide screens, under it on phones. */
  aside?: React.ReactNode
  className?: string
  children?: React.ReactNode
}

export function PageHero({ label, title, accent, lede, updated, aside, className, children }: PageHeroProps) {
  const copy = (
    <div className={cn(!aside && 'max-w-4xl')}>
      <p className="label">{label}</p>
      <h1>
        {title}
        {accent && (
          <>
            {' '}
            <em>{accent}</em>
          </>
        )}
      </h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
      {updated && <Byline updated={updated} className="mt-6" />}
    </div>
  )

  return (
    <section className={cn('hero', className)}>
      <div className="wrap">
        {aside ? (
          <div className="hero-grid">
            {copy}
            <div>{aside}</div>
          </div>
        ) : (
          copy
        )}
      </div>
    </section>
  )
}
