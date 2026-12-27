import Link from 'next/link'
import MagneticButton from '@/components/ui/MagneticButton'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import SectionHeading from '@/components/ui/SectionHeading'
import FaqBlock from '@/components/services/FaqBlock'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBookingServiceSchema, buildBreadcrumbSchema } from '@/lib/schema'
import { siteContent } from '@/content/site'
import { booking, bookPage, isFlatPrice, intakeQuestions, refundRuleText } from '@/content/booking'

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Book', path: '/book' },
])

const showRefundRule =
  booking.chargeAt === 'booking' &&
  (booking.refundRule === 'agreed' || (booking.refundRule === 'suggested' && booking.preview))

export default function BookPage() {
  const diagnostic = siteContent.services.tiers[0]

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildBookingServiceSchema()} />

      {/* Hero + booking card. Not wrapped in RevealOnScroll, so the button shows right away. */}
      <section className="pt-12 pb-16 md:pt-24 md:pb-28 bg-navy">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-eyebrow font-sans uppercase tracking-[0.2em] leading-relaxed text-teal">
              {bookPage.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] text-mist leading-[1.02] text-balance">
              {bookPage.title}{' '}
              <em className="italic font-light text-ember">{bookPage.titleAccent}</em>
            </h1>
            <p className="mt-8 text-body text-fog max-w-2xl leading-relaxed">{bookPage.intro}</p>

            <div className="mt-10 border-l-2 border-ember pl-6">
              <p className="font-display italic text-4xl sm:text-5xl text-mist leading-none">
                {booking.priceLabel}
              </p>
              <p className="mt-3 text-sm text-fog leading-relaxed max-w-md">
                {isFlatPrice ? 'One flat price. ' : 'You see your exact price before you pay. '}
                Credited toward setup if you move into a Full Engagement.
              </p>
            </div>

            <ol className="mt-12 max-w-2xl">
              {bookPage.steps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-mist/10 py-6"
                >
                  <span className="font-display italic text-3xl leading-none text-ember" aria-hidden="true">
                    {step.number}
                  </span>
                  <div>
                    <h2 className="font-display text-xl text-mist">{step.title}</h2>
                    <p className="mt-2 text-base text-fog leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div
              className="border border-ember/40 bg-gradient-to-br from-navy-deep to-navy p-6 sm:p-8 lg:sticky lg:top-28"
            >
              <h2 className="font-display text-3xl text-mist">Pick your time.</h2>
              <p className="mt-4 text-body text-fog leading-relaxed">
                {booking.chargeAt === 'booking' ? (
                  <>
                    The button opens our calendar. You choose a slot, answer a few questions, and pay{' '}
                    {booking.priceLabel}.
                  </>
                ) : (
                  <>
                    The button opens our calendar. You choose a slot and answer a few questions. You
                    pay {booking.priceLabel} after the call, and only if you want the audit.
                  </>
                )}
              </p>
              <div className="mt-8">
                {booking.bookingUrl ? (
                  <MagneticButton href={booking.bookingUrl}>See open times</MagneticButton>
                ) : (
                  <>
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center min-h-[48px] bg-ember/60 text-ink font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-sm cursor-not-allowed"
                    >
                      See open times
                    </span>
                    <p className="mt-4 border border-teal/60 bg-teal/10 px-4 py-3 text-sm text-mist">
                      {booking.preview
                        ? 'Placeholder. The Cal.com link goes on this button, and nothing is booked or charged yet.'
                        : `Online booking opens soon. Email ${siteContent.organization.email} to set up a session.`}
                    </p>
                  </>
                )}
              </div>
              {showRefundRule && (
                <div className="mt-6 text-base text-fog leading-relaxed">
                  <p>{refundRuleText}</p>
                  {booking.refundRule === 'suggested' && (
                    <p className="mt-3 border border-teal/60 bg-teal/10 px-4 py-3 text-sm text-mist">
                      Suggested refund rule, not agreed yet. It stays off the live page until you say yes.
                    </p>
                  )}
                </div>
              )}
              <p className="mt-6 text-sm text-slate">
                Not ready?{' '}
                <Link href="/contact" className="text-fog underline underline-offset-4 hover:text-mist">
                  Ask a question first
                </Link>
                . See how we handle your information on the{' '}
                <Link href="/privacy" className="text-fog underline underline-offset-4 hover:text-mist">
                  privacy page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Setup questions and the video that explains them */}
      <section className="py-16 md:py-28 bg-navy-deep">
        <div className="container-x">
          <SectionHeading
            eyebrow={bookPage.intake.eyebrow}
            title={bookPage.intake.title}
            titleAccent={bookPage.intake.titleAccent}
            description={bookPage.intake.description}
            className="mb-12"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              {bookPage.intake.groups.map((group) => (
                <div key={group.title} className="mb-10 last:mb-0">
                  <h3 className="text-base font-semibold text-ember">{group.title}</h3>
                  <dl className="mt-4">
                    {intakeQuestions
                      .filter((q) => q.required === group.required)
                      .map((q) => (
                        <div key={q.ask} className="border-t border-mist/10 py-4">
                          <dt className="text-lg font-semibold text-mist">{q.ask}</dt>
                          <dd className="mt-1 text-base text-fog leading-relaxed">{q.hint}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5 space-y-6">
              {(booking.videoUrl || booking.preview) && (
                <div>
                  <h3 className="font-display text-xl text-mist">{bookPage.intake.videoTitle}</h3>
                  {booking.videoUrl ? (
                    <video
                      controls
                      preload="none"
                      src={booking.videoUrl}
                      aria-label={bookPage.intake.videoTitle}
                      className="mt-4 w-full aspect-video bg-ink"
                    />
                  ) : (
                    <p className="mt-4 flex aspect-video items-center justify-center border border-dashed border-teal/60 bg-teal/10 p-6 text-center text-sm text-mist">
                      Placeholder. Your short video goes here.
                    </p>
                  )}
                </div>
              )}
              <p className="text-base text-fog leading-relaxed">{bookPage.intake.ready}</p>
              <p className="border-l-2 border-ember pl-5 text-base text-fog leading-relaxed">
                {bookPage.intake.safety}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's in it, and who it's for */}
      <section className="py-16 md:py-28 bg-ink">
        <div className="container-x">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="WHAT YOU GET"
              title="A call, an audit, and a fix list."
              titleAccent="a fix list."
            />
          </RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 content-start">
              {diagnostic.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-base text-fog leading-relaxed">
                  <span className="text-ember flex-shrink-0" aria-hidden="true">
                    ✓
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-mist/10 p-6">
                <h3 className="text-eyebrow font-sans uppercase tracking-[0.25em] text-ember">Best for</h3>
                <p className="mt-3 text-base text-fog leading-relaxed">{diagnostic.bestFor}</p>
              </div>
              <div className="border border-mist/10 p-6">
                <h3 className="text-eyebrow font-sans uppercase tracking-[0.25em] text-slate">Not for</h3>
                <p className="mt-3 text-base text-fog leading-relaxed">{diagnostic.notFor}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqBlock faq={bookPage.faq} />
    </>
  )
}
