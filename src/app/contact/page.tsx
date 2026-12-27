import Link from 'next/link'
import ContactForm from '@/components/booking/ContactForm'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { booking, contactPage } from '@/content/booking'
import { siteContent } from '@/content/site'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Contact NILE GrowthWorks · San Diego, CA',
  description:
    'Contact NILE GrowthWorks, a revenue operations and automation firm in San Diego. Ask about a Full Engagement, a Custom Build, or the Client Admin Autopilot.',
  path: '/contact',
})

export default function ContactPage() {
  const { email, legalName, name } = siteContent.organization

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <PageHero
        label={contactPage.eyebrow}
        title={contactPage.title}
        accent={contactPage.titleAccent}
        lede={contactPage.intro}
        aside={
          <div className="paper slip">
            <ContactForm />
          </div>
        }
      >
        <dl className="mt-10 border-t-2 border-fg">
          <div className="border-b border-rule py-5">
            <dt className="text-sm text-muted">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${email}`} className="link break-words text-lg">
                {email}
              </a>
            </dd>
          </div>
          <div className="border-b border-rule py-5">
            <dt className="text-sm text-muted">Where we are</dt>
            <dd className="mt-1 text-lg">{siteContent.footer.location}</dd>
          </div>
          <div className="border-b border-rule py-5">
            <dt className="text-sm text-muted">Business name</dt>
            <dd className="mt-1 text-lg">
              {name}, part of {legalName}
            </dd>
          </div>
          <div className="border-b border-rule py-5">
            <dt className="text-sm text-muted">Want the diagnostic?</dt>
            <dd className="mt-1 text-lg">
              <Link href="/book" className="link">
                Book it here
              </Link>{' '}
              for {booking.priceLabel}
            </dd>
          </div>
        </dl>
      </PageHero>
    </>
  )
}
