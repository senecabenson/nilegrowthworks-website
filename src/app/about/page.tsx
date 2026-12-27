import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { Receipts } from '@/components/site/Receipts'
import { BookCta } from '@/components/site/BookCta'
import { SITE_UPDATED, siteContent } from '@/content/site'
import { buildAboutSchema, buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'About Seneca Benson and NILE GrowthWorks · San Diego',
  description:
    'NILE GrowthWorks was founded by Seneca Benson in San Diego. We find where service businesses doing $500K to $5M leak revenue, then build the fix.',
  path: '/about',
})

export default function AboutPage() {
  const { founderStory, values, partnership } = siteContent.about

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <JsonLd data={buildAboutSchema(SITE_UPDATED)} />

      <PageHero
        label="About"
        title="We build what we wish"
        accent="we'd had."
        lede="NILE GrowthWorks is a revenue operations and automation firm in San Diego, founded by Seneca Benson. We find where service businesses leak revenue, then build the systems that stop it."
        updated={SITE_UPDATED}
      />

      <Section tone="alt" label="Founder" title="Who runs NILE GrowthWorks?">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <blockquote className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] italic leading-tight text-gold">
            &ldquo;{founderStory.pullQuote}&rdquo;
          </blockquote>
          <div className="max-w-2xl space-y-5">
            {founderStory.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section
        tone="navy"
        label="Receipts"
        title="What has the founder built before?"
        lede="Not theory. Work from real operating environments."
      >
        <Receipts />
      </Section>

      <Section label="The name" title="What does NILE stand for?">
        <div className="ledger ledger-two">
          <div>
            <h3 className="t">Next In Line.</h3>
            <div className="space-y-4">
              <p>
                NILE stands for Next In Line Enterprises. The name comes from a deeply personal belief: anyone who
                dedicates themselves, puts their mind to it, and pursues something of greatness is next in line to break
                through. It&rsquo;s not a question of if. It&rsquo;s a question of when.
              </p>
              <p>
                The Nile River is the longest river in the world. It sustained entire civilizations because it showed up,
                consistently, with life-giving purpose. NILE GrowthWorks shows up for the business owner who&rsquo;s next.
              </p>
            </div>
          </div>
          <div>
            <h3 className="t">GrowthWorks.</h3>
            <p>
              One deliberate word. Growth that works, and the real work it takes to make growth happen. No shortcuts, no
              silver bullets.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="alt" label="Our values" title="Five lines we run every decision through.">
        <ul className="ledger ledger-two">
          {values.map((value) => (
            <li key={value.name}>
              <h3 className="t">{value.name}</h3>
              <p>{value.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label={partnership.label} title={partnership.title}>
        <ul className="ledger ledger-two">
          {partnership.paragraphs.map((item) => (
            <li key={item.lead}>
              <h3 className="t">{item.lead}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <BookCta />
    </>
  )
}
