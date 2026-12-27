import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHero } from '@/components/site/PageHero'
import { Section } from '@/components/site/Section'
import { Faq } from '@/components/site/Faq'
import { formatDate } from '@/components/site/Byline'
import { BookCta } from '@/components/site/BookCta'
import { buildBreadcrumbSchema, buildBlogPostingSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/metadata'
import { blogPosts, getBlogPost } from '@/content/blog-data'
import { getServicePage } from '@/content/services-data'

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    publishedTime: post.publishedAt,
  })
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  const related = post.relatedService ? getServicePage(post.relatedService) : undefined

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={buildBlogPostingSchema(post)} />

      <PageHero label="Blog" title={post.title} lede={post.excerpt} updated={post.updatedAt}>
        <p className="mt-6 text-[15px] text-muted">
          <time dateTime={post.publishedAt}>Published {formatDate(post.publishedAt)}</time>
        </p>
      </PageHero>

      <Section tone="alt">
        <article className="max-w-3xl space-y-14">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15]">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          {related && (
            <aside className="paper contents">
              <h2 className="paper-title">Run it with your numbers</h2>
              <p className="mt-4">
                The {related.vertical} page has the same math with sliders, so you set the ticket size and the missed
                calls.
              </p>
              <Link href={`/services/${related.slug}`} className="link mt-4 inline-block py-2 font-semibold">
                {related.vertical} diagnostic
              </Link>
            </aside>
          )}
        </article>
      </Section>

      {post.faq && post.faq.length > 0 && <Faq faq={post.faq} title="Quick answers." tone="page" />}
      <BookCta />
    </>
  )
}
