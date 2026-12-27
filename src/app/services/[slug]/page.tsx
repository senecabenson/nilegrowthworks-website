import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { Statement } from '@/components/site/Statement'
import { ReportContents } from '@/components/site/RateCard'
import { Faq } from '@/components/site/Faq'
import { BookCta } from '@/components/site/BookCta'
import { buildBreadcrumbSchema, buildVerticalServiceSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'
import { servicePages, getServicePage } from '@/content/services-data'
import { tradeExample } from '@/content/calculator'
import { SITE_UPDATED } from '@/content/site'

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getServicePage(params.slug)
  if (!page) return {}
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${page.slug}`,
  })
}

export default function ServiceVerticalPage({ params }: { params: { slug: string } }) {
  const page = getServicePage(params.slug)
  if (!page) notFound()

  const example = tradeExample(page.trade)
  const exampleText = page.example.replace('{n}', String(example.missed)).replace('{ticket}', example.ticket)

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.title, path: `/services/${page.slug}` },
        ])}
      />
      <JsonLd data={buildVerticalServiceSchema(page)} />

      <PageHero
        label={page.eyebrow}
        title={page.h1}
        accent={page.h1Accent}
        lede={page.intro}
        updated={SITE_UPDATED}
        aside={<Statement trade={page.trade} />}
      >
        <Link href={page.cta.href} className="btn mt-8">
          {page.cta.label}
        </Link>
      </PageHero>

      <Section
        tone="navy"
        label="The leak"
        title={page.leakTitle}
        lede={`An example: ${exampleText} That's ${example.amount} a month. Your number comes from your own records.`}
      >
        <ol className="ledger ledger-two">
          {page.leaks.map((leak) => (
            <li key={leak.title}>
              <h3 className="t">{leak.title}</h3>
              <p>{leak.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        label="The diagnostic"
        title="How does the diagnostic work?"
        lede="It's $500 flat, paid when you book. The fee is credited toward setup if you move into a Full Engagement."
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start lg:gap-16">
          <ol className="ledger ledger-two">
            {page.howItWorks.map((step) => (
              <li key={step.title}>
                <h3 className="t">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <ReportContents />
        </div>
      </Section>

      <Faq faq={page.faq} />
      <BookCta estimateFor={page.trade} />
    </>
  )
}
