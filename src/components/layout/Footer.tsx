import Link from 'next/link'
import { siteContent } from '@/content/site'
import { servicePages } from '@/content/services-data'

export function Footer() {
  const { footer, organization } = siteContent

  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="grid gap-9 md:grid-cols-[2.2fr_1fr_1.4fr_1.4fr]">
          <div>
            <p className="tag">{footer.tagline}</p>
            <p className="mt-4 max-w-sm text-muted">{footer.about}</p>
          </div>
          <div>
            <h2>Site</h2>
            <ul>
              {footer.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Diagnostic by trade</h2>
            <ul>
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/services/${page.slug}`}>{page.vertical}</Link>
                </li>
              ))}
              <li>
                <Link href="/client-admin-autopilot">Client Admin Autopilot</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${organization.email}`} className="break-words">
                  {organization.email}
                </a>
              </li>
              <li>
                <Link href="/contact">Send a note</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li className="py-2">{footer.location}</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-rule pt-5 text-sm text-muted">{footer.copyright}</p>
      </div>
    </footer>
  )
}
