import type { MetadataRoute } from 'next'
import { LOCALES, type Locale } from '@/contracts/locales'
import { getSettings, getSitemapRecords } from '@/portal-kit/data'
import { localizedPath } from '@/portal-kit/links/resolveLink'
import { siteOrigin } from '@/portal-kit/seo'

export const dynamic = 'force-dynamic'

function urlFor(origin: string, locale: Locale, rec: Awaited<ReturnType<typeof getSitemapRecords>>[number]): string | null {
  if (rec.kind === 'page' && rec.isHome) return `${origin}${localizedPath(locale)}`
  const slug = rec.slugs[locale] ?? LOCALES.map((l) => rec.slugs[l]).find(Boolean)
  if (!slug) return null
  if (rec.kind === 'entry') {
    const catSlug = rec.catalogSlugs?.[locale] ?? LOCALES.map((l) => rec.catalogSlugs?.[l]).find(Boolean)
    if (!catSlug) return null
    return `${origin}${localizedPath(locale, catSlug, slug)}`
  }
  return `${origin}${localizedPath(locale, slug)}`
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [records, settings] = await Promise.all([getSitemapRecords(), getSettings(settingsDefault())])
  const origin = siteOrigin(settings)
  const items: MetadataRoute.Sitemap = []

  for (const rec of records) {
    if (rec.noIndex) continue
    const languages: Record<string, string> = {}
    for (const l of LOCALES) {
      const u = urlFor(origin, l, rec)
      if (u) languages[l] = u
    }
    for (const l of LOCALES) {
      const url = languages[l]
      if (!url) continue
      items.push({
        url,
        lastModified: rec.updatedAt ? new Date(rec.updatedAt) : undefined,
        alternates: { languages },
      })
    }
  }
  return items
}

function settingsDefault(): Locale {
  return 'fa'
}
