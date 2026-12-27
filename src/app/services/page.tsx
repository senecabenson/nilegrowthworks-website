import Link from 'next/link'
import { cn } from '@/lib/cn'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { RateTable } from '@/components/site/RateCard'
import { Trades } from '@/components/site/Trades'
import { Faq } from '@/components/site/Faq'
import { BookCta } from '@/components/site/BookCta'
import { SITE_UPDATED, siteContent } from '@/content/site'
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Revenue Leak Diagnostic and Services · NILE GrowthWorks',
  description:
    'Three ways to fix a revenue leak in a San Diego service business: a $500 Revenue Leak Diagnostic, a Full Engagement build, or a Custom Build.',
  path: '/services',
})

export default function ServicesPage() {
  const { tiers, faq } = siteContent.services

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <JsonLd data={buildServiceSchema()} />

      <PageHero
        label="Services"
        title="Three tiers. One outcome:"
        accent="revenue that doesn't leak."
        lede="NILE GrowthWorks offers a $500 Revenue Leak Diagnostic, a Full Engagement that builds and runs the fix, and a Custom Build inside the tools you already use. Start with the diagnostic. Move up if the numbers warrant it."
        updated={SITE_UPDATED}
      />

      <Section tone="alt" label="At a glance" title="What does each one cost, and who is it for?">
        <RateTable />
      </Section>

      <Section label="The details" title="What's included in each tier?">
        <div className="space-y-16">
          {tiers.map((tier, i) => (
            <article key={tier.name} className="grid gap-10 border-t-2 border-fg pt-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
              <div className="min-w-0">
                <p className="label">{tier.tier}</p>
                <h3 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.08]">{tier.name}</h3>
                <p className="num mt-3 font-display text-2xl text-gold">{tier.price}</p>
                <div className="mt-6 space-y-4">
                  {tier.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="border-t border-rule pt-4">
                    <dt className="font-semibold">Best for</dt>
                    <dd className="mt-1 text-base text-muted">{tier.bestFor}</dd>
                  </div>
                  <div className="border-t border-rule pt-4">
                    <dt className="font-semibold">Not for</dt>
                    <dd className="mt-1 text-base text-muted">{tier.notFor}</dd>
                  </div>
                </dl>
              </div>
              <div className="paper contents min-w-0 self-start">
                <h4 className="paper-title">What&rsquo;s included</h4>
                <ul>
                  {tier.bullets.map((bullet) => (
                    <li key={bullet} className="border-b border-rule py-3 text-base">
                      {bullet}
                    </li>
                  ))}
                </ul>
                <Link href={tier.cta.href} className={cn('btn mt-6 w-full', i > 0 && 'btn-line')}>
                  {tier.cta.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        tone="deep"
        label="By trade"
        title="What does the leak look like in your trade?"
        lede="Same $500 diagnostic. The leak looks different depending on what you run. These figures are examples, not client results."
      >
        <Trades />
      </Section>

      <Faq faq={faq} />
      <BookCta />
    </>
  )
}
