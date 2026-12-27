import { BookSlip } from '@/components/site/BookSlip'
import type { Trade } from '@/content/calculator'
import { siteContent } from '@/content/site'

export function BookCta({ estimateFor }: { estimateFor?: Trade }) {
  const { label, title, body } = siteContent.finalCta
  const { email } = siteContent.organization

  return (
    <section id="diagnostic" className="sec">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-16">
        <div className="min-w-0">
          <p className="label">{label}</p>
          <h2 className="mt-3">{title}</h2>
          <p className="lede mt-5">{body}</p>
          <p className="mt-5 text-muted">
            Prefer email?{' '}
            <a href={`mailto:${email}`} className="link break-words">
              {email}
            </a>
          </p>
        </div>
        <BookSlip estimateFor={estimateFor} />
      </div>
    </section>
  )
}
