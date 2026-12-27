import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import RefundRules from '@/components/booking/RefundRules'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { ReportContents } from '@/components/site/RateCard'
import { Faq } from '@/components/site/Faq'
import { booking, bookingOpen, bookPage, isFlatPrice, showRefundRules } from '@/content/booking'
import { intakeQuestions } from '@/content/intake'
import { SITE_UPDATED, siteContent } from '@/content/site'
import { buildBookingServiceSchema, buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Book a Revenue Leak Diagnostic · NILE GrowthWorks',
  description: `Book a Revenue Leak Diagnostic in San Diego for ${booking.priceLabel}. A live video session, an audit of your real numbers, and a written report on what each leak costs.`,
  path: '/book',
})

export default function BookPage() {
  const diagnostic = siteContent.services.tiers[0]

  const card = (
    <div className="paper slip">
      <h2 className="paper-title">Ready to book?</h2>
      <p className="num mt-5 font-display text-5xl leading-none">{booking.priceLabel}</p>
      <p className="mt-3 text-muted">
        {isFlatPrice ? 'One flat price. ' : 'You see your exact price before you pay. '}
        Credited toward setup if you move into a Full Engagement.
      </p>
      <p className="mt-5">
        {booking.chargeAt === 'booking'
          ? `Answer the setup questions, mostly taps. Then choose a slot and pay ${booking.priceLabel}.`
          : `Answer the setup questions, mostly taps. Then choose a slot. You pay ${booking.priceLabel} after the call, and only if you want the audit.`}
      </p>
      {bookingOpen || booking.preview ? (
        <Link href="/book/start" className="btn mt-6 w-full">
          Start booking
        </Link>
      ) : (
        <p className="mt-6 font-semibold">
          Online booking opens soon. Email {siteContent.organization.email} to set up a session.
        </p>
      )}
      {showRefundRules && <RefundRules className="mt-8" />}
      <p className="mt-6 text-sm text-muted">
        Not ready?{' '}
        <Link href="/contact" className="link">
          Ask a question first
        </Link>
        . See how we handle your information on the{' '}
        <Link href="/privacy" className="link">
          privacy page
        </Link>
        .
      </p>
    </div>
  )

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book', path: '/book' }])} />
      <JsonLd data={buildBookingServiceSchema()} />

      <PageHero
        label={bookPage.eyebrow}
        title={bookPage.title}
        accent={bookPage.titleAccent}
        lede={bookPage.intro}
        updated={SITE_UPDATED}
        aside={card}
      >
        <ol className="mt-10 border-t-2 border-fg">
          {bookPage.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-rule py-5">
              <span className="font-display text-2xl leading-none text-gold" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h2 className="text-xl leading-tight">{step.title}</h2>
                <p className="mt-2 text-base text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageHero>

      <Section
        tone="alt"
        label={bookPage.intake.eyebrow}
        title={bookPage.intake.title}
        lede={bookPage.intake.description}
      >
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <ul className="border-t-2 border-fg">
            {intakeQuestions.map((q) => (
              <li key={q.id} className="border-b border-rule py-4">
                {q.ask}
                {!q.required && <span className="block text-sm text-muted">You can skip this one</span>}
              </li>
            ))}
          </ul>
          <div className="space-y-6">
            <p>{bookPage.intake.ready}</p>
            <p className="border-l-2 border-ember pl-5">{bookPage.intake.safety}</p>
          </div>
        </div>
      </Section>

      <Section label="What you get" title="A call, an audit, and a fix list.">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-16">
          <ReportContents />
          <dl className="ledger ledger-two">
            <div>
              <dt className="t">Best for</dt>
              <dd>{diagnostic.bestFor}</dd>
            </div>
            <div>
              <dt className="t">Not for</dt>
              <dd>{diagnostic.notFor}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Faq faq={bookPage.faq} />
    </>
  )
}
