import Link from 'next/link'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { Statement } from '@/components/site/Statement'
import { Receipts } from '@/components/site/Receipts'
import { RateCard } from '@/components/site/RateCard'
import { Trades } from '@/components/site/Trades'
import { Faq } from '@/components/site/Faq'
import { Byline } from '@/components/site/Byline'
import { BookCta } from '@/components/site/BookCta'
import { SITE_UPDATED, siteContent } from '@/content/site'
import { DEFAULT_TRADE } from '@/content/calculator'
import { servicePages } from '@/content/services-data'

export default function Home() {
  const { hero, leaks, timeline, homeFaq, about, organization } = siteContent

  return (
    <>
      <PageHero
        className="hero-home"
        label={hero.label}
        title={hero.title}
        accent={hero.titleAccent}
        lede={hero.lede}
        aside={<Statement />}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
          <Link href={hero.primaryCta.href} className="btn">
            {hero.primaryCta.label}
          </Link>
          <a href={hero.secondaryCta.href} className="link py-2 font-semibold">
            {hero.secondaryCta.label}
          </a>
        </div>
        <p className="who">
          For service businesses doing $500K to $5M a year.{' '}
          {servicePages.map((page, i) => (
            <span key={page.slug}>
              <Link href={`/services/${page.slug}`} className="link">
                {page.vertical}
              </Link>
              {i < servicePages.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </PageHero>

      <Section tone="alt" label={leaks.label} title={leaks.title} lede={leaks.lede}>
        <ol className="ledger">
          {leaks.lines.map((line, i) => (
            <li key={line.title}>
              <h3 className="t">
                <span>Line {i + 1}</span>
                {line.title}
              </h3>
              <p>{line.body}</p>
              <p className="aside">{line.aside}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        tone="navy"
        label="Receipts"
        title="Who is NILE to tell you this?"
        lede="Operators, not influencers. This is work the founder built and ran, not theory."
      >
        <Receipts />
        <figure className="byline">
          <blockquote>&ldquo;{about.founderStory.pullQuote}&rdquo;</blockquote>
          <figcaption>
            {organization.founder} · Founder, {organization.name} ·{' '}
            <Link href="/about" className="link">
              Read the full story
            </Link>
          </figcaption>
        </figure>
      </Section>

      <Section
        id="rates"
        label="Rate card"
        title="What do you get, and what does it cost?"
        lede="Start with the Revenue Leak Diagnostic. It's $500 flat for a 60 to 90 minute live session, an audit of your numbers, and a written report. It's a deliverable, not a free sales call. The fee is credited toward setup if you move forward."
      >
        <RateCard />
      </Section>

      <Section
        tone="deep"
        label="By trade"
        title="What does the leak look like in your trade?"
        lede="These are examples from the statement above, not client results. Pick your trade and run it with your own numbers."
      >
        <Trades />
      </Section>

      <Section
        label="How it works"
        title="How long until it's fixed?"
        lede="About a week to know the number. Four to six weeks to have the system live."
      >
        <ol className="time">
          {timeline.map((step) => (
            <li key={step.title}>
              <p className="when">{step.when}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Faq faq={homeFaq}>
        <Byline updated={SITE_UPDATED} className="mt-6" />
      </Faq>

      <BookCta estimateFor={DEFAULT_TRADE} />
    </>
  )
}
