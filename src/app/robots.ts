import type { MetadataRoute } from 'next'
import { getSettings } from '@/portal-kit/data'
import { siteOrigin } from '@/portal-kit/seo'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings('fa')
  const origin = siteOrigin(settings)
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/next'],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  }
}
