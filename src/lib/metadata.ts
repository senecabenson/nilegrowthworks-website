import type { Metadata } from 'next'

interface PageMeta {
  title: string
  description: string
  path: string
  publishedTime?: string
}

/** Title, description, canonical and share tags for one page. Next adds the share image from app/opengraph-image. */
export function pageMetadata({ title, description, path, publishedTime }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `https://nilegrowthworks.com${path}`,
      siteName: 'NILE GrowthWorks',
      locale: 'en_US',
      ...(publishedTime ? { type: 'article' as const, publishedTime } : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}
