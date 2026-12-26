import Link from 'next/link'
import ContactForm from '@/components/booking/ContactForm'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { siteContent } from '@/content/site'
import { booking, contactPage } from '@/content/booking'

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
])

export default function ContactPage() {
  const { email, legalName, name } = siteContent.organization

  return (
    <>
      <JsonLd data={breadcrumb} />
      <section className="pt-12 pb-20 md:pt-24 md:pb-32 bg-navy">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-eyebrow font-sans uppercase tracking-[0.2em] text-teal">
              {contactPage.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] text-mist leading-[1.02] text-balance">
              {contactPage.title}{' '}
              <em className="italic font-light text-ember">{contactPage.titleAccent}</em>
            </h1>
            <p className="mt-8 text-body text-fog max-w-xl leading-relaxed">{contactPage.intro}</p>

            <dl className="mt-12 max-w-xl">
              <div className="border-t border-mist/10 py-6">
                <dt className="text-sm text-slate">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${email}`}
                    className="text-lg text-mist underline decoration-ember underline-offset-4 hover:text-ember break-words"
                  >
                    {email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-mist/10 py-6">
                <dt className="text-sm text-slate">Where we are</dt>
                <dd className="mt-1 text-lg text-mist">{siteContent.footer.location}</dd>
              </div>
              <div className="border-t border-mist/10 py-6">
                <dt className="text-sm text-slate">Business name</dt>
                <dd className="mt-1 text-lg text-mist">
                  {name}, part of {legalName}
                </dd>
              </div>
              <div className="border-y border-mist/10 py-6">
                <dt className="text-sm text-slate">Want the diagnostic?</dt>
                <dd className="mt-1 text-lg text-mist">
                  <Link
                    href="/book"
                    className="underline decoration-ember underline-offset-4 hover:text-ember"
                  >
                    Book it here
                  </Link>{' '}
                  <span className="text-fog">for {booking.priceLabel}</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-ember/40 bg-gradient-to-br from-navy-deep to-navy p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
