import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { siteContent } from '@/content/site'
import { booking, privacyPage } from '@/content/booking'

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Privacy', path: '/privacy' },
])

export default function PrivacyPage() {
  const { email, legalName, name } = siteContent.organization

  return (
    <>
      <JsonLd data={breadcrumb} />
      <section className="pt-12 pb-20 md:pt-24 md:pb-32 bg-navy">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="text-eyebrow font-sans uppercase tracking-[0.2em] text-teal">
              {privacyPage.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] text-mist leading-[1.02] text-balance">
              {privacyPage.title}{' '}
              <em className="italic font-light text-ember">{privacyPage.titleAccent}</em>
            </h1>
            <p className="mt-6 text-sm text-slate">Updated {booking.privacyUpdated}</p>
            <p className="mt-8 text-body text-mist leading-relaxed">{privacyPage.intro}</p>

            {privacyPage.sections.map((section) => (
              <div key={section.title} className="mt-12 border-t border-mist/10 pt-8">
                <h2 className="font-display text-2xl text-mist">{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-body text-fog leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div className="mt-12 border-t border-mist/10 pt-8">
              <h2 className="font-display text-2xl text-mist">Reach us</h2>
              <p className="mt-4 text-body text-fog leading-relaxed">
                {name} ({legalName}), San Diego, California.{' '}
                <a
                  href={`mailto:${email}`}
                  className="text-mist underline decoration-ember underline-offset-4 hover:text-ember break-words"
                >
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
