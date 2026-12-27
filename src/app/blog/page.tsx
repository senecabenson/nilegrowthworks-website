import Link from 'next/link'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { formatDate } from '@/components/site/Byline'
import { BookCta } from '@/components/site/BookCta'
import { blogPosts } from '@/content/blog-data'
import { SITE_UPDATED } from '@/content/site'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Revenue Leak Blog for San Diego Service Businesses · NILE',
  description:
    'Revenue leak breakdowns and system-building notes for San Diego service businesses, written by Seneca Benson, the founder of NILE GrowthWorks.',
  path: '/blog',
})

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />

      <PageHero
        label="Blog"
        title="Where revenue"
        accent="actually leaks."
        lede="Where San Diego service businesses lose revenue, and what it takes to stop it."
        updated={SITE_UPDATED}
      />

      <Section tone="alt" label="Latest" title="Recent posts.">
        <ul className="ledger ledger-two">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <h3 className="t">
                <span>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                <Link href={`/blog/${post.slug}`} className="link">
                  {post.title}
                </Link>
              </h3>
              <p>{post.excerpt}</p>
            </li>
          ))}
        </ul>
      </Section>

      <BookCta />
    </>
  )
}
