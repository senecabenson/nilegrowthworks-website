import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { booking, privacyPage } from '@/content/booking'
import { siteContent } from '@/content/site'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Privacy · NILE GrowthWorks',
  description:
    'What NILE GrowthWorks collects through this website, what we use it for, who handles it, and how to ask us to correct or delete it.',
  path: '/privacy',
})

export default function PrivacyPage() {
  const { email, legalName, name } = siteContent.organization

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }])} />
      <PageHero
        label={privacyPage.eyebrow}
        title={privacyPage.title}
        accent={privacyPage.titleAccent}
        lede={privacyPage.intro}
      >
        <p className="mt-6 text-[15px] text-muted">Updated {booking.privacyUpdated}</p>
      </PageHero>
      <Section tone="alt">
        <div className="ledger ledger-two">
          {privacyPage.sections.map((section) => (
            <div key={section.title}>
              <h2 className="t">{section.title}</h2>
              <div className="space-y-4">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <div>
            <h2 className="t">Reach us</h2>
            <p>
              {name} ({legalName}), San Diego, California.{' '}
              <a href={`mailto:${email}`} className="link break-words">
                {email}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
