import { isLocale } from '@/contracts/locales'
import { sortEntries } from '@/portal-kit/catalog/query'
import { getCatalogBySlug, getCatalogEntries, getSettings } from '@/portal-kit/data'
import { localizedPath } from '@/portal-kit/links/resolveLink'
import { siteOrigin } from '@/portal-kit/seo'

const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!)

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> },
) {
  const { locale, slug: rawSlug } = await params
  if (!isLocale(locale)) return new Response('Not found', { status: 404 })

  let slug = rawSlug
  try {
    slug = decodeURIComponent(rawSlug)
  } catch {
    /* keep raw */
  }

  const catalog = await getCatalogBySlug(locale, slug)
  if (!catalog || !catalog.doc.enableRss) return new Response('Not found', { status: 404 })

  const [entries, settings] = await Promise.all([getCatalogEntries(locale, catalog.doc), getSettings(locale)])
  const origin = siteOrigin(settings)
  const sorted = sortEntries(entries, catalog.doc, { field: 'publishedAt', direction: 'desc' }, locale).slice(0, 30)
  const channelUrl = `${origin}${localizedPath(locale, catalog.doc.slug)}`

  const items = sorted
    .map((entry) => {
      const link = catalog.doc.enableDetailPage
        ? `${origin}${localizedPath(locale, catalog.doc.slug, entry.slug)}`
        : channelUrl
      const date = entry.publishedAt || entry.updatedAt || entry.createdAt
      return [
        '<item>',
        `<title>${escapeXml(entry.title)}</title>`,
        `<link>${escapeXml(link)}</link>`,
        `<guid isPermaLink="true">${escapeXml(link)}</guid>`,
        entry.excerpt ? `<description>${escapeXml(entry.excerpt)}</description>` : '',
        date ? `<pubDate>${new Date(date).toUTCString()}</pubDate>` : '',
        '</item>',
      ]
        .filter(Boolean)
        .join('')
    })
    .join('')

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">` +
    `<channel>` +
    `<title>${escapeXml(catalog.doc.title)}</title>` +
    `<link>${escapeXml(channelUrl)}</link>` +
    `<description>${escapeXml(catalog.doc.description || settings.siteName || catalog.doc.title)}</description>` +
    `<language>${locale}</language>` +
    `<atom:link href="${escapeXml(`${channelUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />` +
    items +
    `</channel></rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
