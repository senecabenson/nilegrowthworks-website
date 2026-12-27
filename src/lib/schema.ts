import { siteContent } from '@/content/site'
import type { ServicePage } from '@/content/services-data'
import type { BlogPost } from '@/content/blog-data'
import { booking } from '@/content/booking'

const SITE_URL = 'https://nilegrowthworks.com'

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/about/#seneca-benson`,
  name: siteContent.organization.founder,
  jobTitle: 'Founder',
  url: `${SITE_URL}/about`,
}

/** Drops keys whose value is an empty string, empty array, or undefined. */
function omitEmpty<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Partial<T> = {}
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null) continue
    if (typeof value === 'string' && value.trim() === '') continue
    if (Array.isArray(value) && value.length === 0) continue
    out[key as keyof T] = value as T[keyof T]
  }
  return out
}

export function buildOrganizationSchema() {
  const org = siteContent.organization

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#org`,
    name: org.name,
    legalName: org.legalName,
    description: org.description,
    url: SITE_URL,
    email: org.email,
    telephone: org.telephone,
    founder: PERSON,
    address: omitEmpty({
      '@type': 'PostalAddress',
      addressLocality: org.addressLocality,
      addressRegion: org.addressRegion,
      addressCountry: 'US',
    }),
    areaServed: [...org.areaServed],
    sameAs: [...org.sameAs],
    priceRange: '$500 to $5,000',
    knowsAbout: [
      'Revenue operations',
      'GoHighLevel',
      'n8n',
      'Lifecycle automation',
      'CRM implementation',
      'Lead follow-up automation',
    ],
  })
}

export function buildWebsiteSchema() {
  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: siteContent.organization.name,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#org` },
  })
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  })
}

export function buildServiceSchema() {
  const { tiers } = siteContent.services

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/#service`,
    name: 'Revenue Leak Diagnostic',
    serviceType: 'Revenue Leak Diagnostic',
    provider: { '@id': `${SITE_URL}/#org` },
    areaServed: [...siteContent.organization.areaServed],
    description: siteContent.organization.description,
    offers: tiers.map((tier, i) => ({
      '@type': 'Offer',
      name: tier.name,
      description: tier.blurb,
      ...(i === 0 && { price: booking.minPrice, priceCurrency: 'USD', url: `${SITE_URL}/book` }),
    })),
  })
}

export function buildVerticalServiceSchema(page: ServicePage) {
  const url = `${SITE_URL}/services/${page.slug}`

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}/#service`,
    name: page.title,
    serviceType: 'Revenue Leak Diagnostic',
    provider: { '@id': `${SITE_URL}/#org` },
    areaServed: [...siteContent.organization.areaServed],
    audience: {
      '@type': 'Audience',
      audienceType: page.vertical,
    },
    description: page.metaDescription,
    url,
    offers: {
      '@type': 'Offer',
      name: 'Revenue Leak Diagnostic',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: booking.minPrice,
        maxPrice: booking.maxPrice,
        priceCurrency: 'USD',
      },
    },
  })
}

export function buildBookingServiceSchema() {
  const url = `${SITE_URL}/book`

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}/#service`,
    name: 'Revenue Leak Diagnostic',
    serviceType: 'Revenue Leak Diagnostic',
    provider: { '@id': `${SITE_URL}/#org` },
    areaServed: [...siteContent.organization.areaServed],
    description: siteContent.services.tiers[0].blurb,
    url,
    offers: {
      '@type': 'Offer',
      name: 'Revenue Leak Diagnostic',
      url,
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: booking.minPrice,
        maxPrice: booking.maxPrice,
        priceCurrency: 'USD',
      },
    },
  })
}

export function buildAboutSchema(updated: string) {
  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE_URL}/about`,
    dateModified: updated,
    mainEntity: PERSON,
    publisher: { '@id': `${SITE_URL}/#org` },
  })
}

export function buildBlogPostingSchema(post: BlogPost) {
  const url = `${SITE_URL}/blog/${post.slug}`

  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}/#post`,
    headline: post.title,
    description: post.metaDescription,
    url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: PERSON,
    publisher: { '@id': `${SITE_URL}/#org` },
    mainEntityOfPage: url,
  })
}

export function buildFaqSchema(faq: { question: string; answer: string }[]) {
  return omitEmpty({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  })
}
