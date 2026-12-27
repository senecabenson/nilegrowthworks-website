import type { Metadata } from 'next'

interface PageMeta {
  title: string
  description: string
  path: string
  publishedTime?: string
}

// Next drops the root share image as soon as a page sets its own openGraph, so name it here.
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'NILE GrowthWorks' }

/** Title, description, canonical and share tags for one page. */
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
      images: [image],
      ...(publishedTime ? { type: 'article' as const, publishedTime } : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
