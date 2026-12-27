import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { SITE_UPDATED, siteContent } from '@/content/site'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Client Admin Autopilot for Service Businesses · NILE',
  description:
    'Five automations that run client intake, payment reminders, paperwork, payment logging and a daily rollup. Live in about two weeks. $1,500 flat.',
  path: '/client-admin-autopilot',
})

export default function ClientAdminAutopilotPage() {
  const { hero, forYou, whatItDoes, included, receipt, howItWorks, price } = siteContent.clientAdminAutopilot

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Client Admin Autopilot', path: '/client-admin-autopilot' },
        ])}
      />

      <PageHero
        label={hero.label}
        title={hero.title}
        lede={hero.subhead}
        updated={SITE_UPDATED}
        aside={
          <div className="paper slip">
            <h2 className="paper-title">{price.label}</h2>
            <p className="num mt-5 font-display text-[clamp(2.2rem,6vw,3.2rem)] leading-none">{price.amount}</p>
            <p className="mt-4 text-muted">{price.optional}</p>
            <Link href={price.cta.href} className="btn mt-6 w-full">
              {price.cta.label}
            </Link>
          </div>
        }
      >
        <p className="mt-5 max-w-xl">{hero.promise}</p>
      </PageHero>

      <Section tone="alt" label={forYou.label} title={forYou.title} lede={forYou.body} />

      <Section label={whatItDoes.label} title={whatItDoes.title}>
        <ol className="ledger ledger-two">
          {whatItDoes.steps.map((step) => (
            <li key={step.title}>
              <h3 className="t">{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="navy">
        <figure className="max-w-4xl">
          <p className="label">{receipt.label}</p>
          <blockquote className="mt-5 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-tight">
            &ldquo;{receipt.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-muted">
            {siteContent.organization.founder}, founder. {receipt.attribution}.
          </figcaption>
        </figure>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:items-start lg:gap-16">
          <div className="min-w-0">
            <p className="label">{howItWorks.label}</p>
            <h2 className="mt-3">{howItWorks.title}</h2>
            <p className="lede mt-5">{howItWorks.body}</p>
            <Link href={price.cta.href} className="btn mt-8">
              {price.cta.label}
            </Link>
          </div>
          <div className="paper contents min-w-0">
            <h2 className="paper-title">{included.title}</h2>
            <ol>
              {included.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <p className="lede max-w-2xl">
          Not sure admin is the leak?{' '}
          <Link href="/book" className="link font-semibold">
            Start with the Revenue Leak Diagnostic
          </Link>
          . It&rsquo;s $500 flat, and it shows you which gap costs the most.
        </p>
      </Section>
    </>
  )
}
