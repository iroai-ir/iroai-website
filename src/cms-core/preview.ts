import type { PayloadRequest } from 'payload'
import { DEFAULT_LOCALE } from '@/contracts/locales'
import { relationId } from './catalog/load'

/** Keep the preview origin configurable after the container has been built. */
export function previewUrl(publicPath: string): string {
  const base = (process.env.SERVER_URL || process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '')
  const params = new URLSearchParams({ secret: process.env.PREVIEW_SECRET || '', path: publicPath })
  return `${base}/next/preview?${params.toString()}`
}

const enc = (segment: string) => encodeURIComponent(segment)

export function pagePath(locale: string, data: { slug?: unknown; isHome?: unknown }): string {
  if (data.isHome || typeof data.slug !== 'string' || !data.slug) return `/${locale}`
  return `/${locale}/${enc(data.slug)}`
}

export function pagePreviewUrl({ data, locale }: { data: Record<string, unknown>; locale?: { code: string } | string }): string {
  const code = (typeof locale === 'string' ? locale : locale?.code) || DEFAULT_LOCALE
  return previewUrl(pagePath(code, data))
}

export async function entryPreviewUrl({
  data,
  locale,
  req,
}: {
  data: Record<string, unknown>
  locale?: { code: string } | string
  req: PayloadRequest
}): Promise<string | null> {
  const code = (typeof locale === 'string' ? locale : locale?.code) || DEFAULT_LOCALE
  const catalogId = relationId(data.catalog)
  if (catalogId === undefined || typeof data.slug !== 'string' || !data.slug) return null
  const catalog = await req.payload.findByID({
    collection: 'catalogs',
    id: catalogId,
    depth: 0,
    locale: code as 'fa' | 'en',
    overrideAccess: true,
    disableErrors: true,
    select: { slug: true },
    req,
  })
  if (!catalog?.slug) return null
  return previewUrl(`/${code}/${enc(catalog.slug)}/${enc(data.slug)}`)
}
