import type { MetadataRoute } from 'next'
import { servicePages } from '@/content/services-data'
import { blogPosts } from '@/content/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://nilegrowthworks.com'
  const now = new Date()
  return [
    { url: `${base}/`, lastModified: now, priority: 1.0 },
    { url: `${base}/services`, lastModified: now, priority: 0.8 },
    { url: `${base}/book`, lastModified: now, priority: 0.9 },
    { url: `${base}/contact`, lastModified: now, priority: 0.5 },
    { url: `${base}/privacy`, lastModified: now, priority: 0.2 },
    { url: `${base}/about`, lastModified: now, priority: 0.6 },
    { url: `${base}/client-admin-autopilot`, lastModified: now, priority: 0.7 },
    ...servicePages.map((page) => ({
      url: `${base}/services/${page.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
    { url: `${base}/blog`, lastModified: now, priority: 0.6 },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      priority: 0.6,
    })),
  ]
}
