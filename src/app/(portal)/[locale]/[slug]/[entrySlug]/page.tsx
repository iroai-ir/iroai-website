import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { isLocale } from '@/contracts/locales'
import { EntryDetailPage } from '@/portal-kit/catalog/EntryDetailPage'
import { computeSiblings, displayMetadataValue, filterableFields, groupFieldsOf } from '@/portal-kit/catalog/query'
import {
  getCatalogBySlug,
  getCatalogEntries,
  getEntryBySlug,
  getRedirectRules,
  getSettings,
  getTheme,
} from '@/portal-kit/data'
import { getDictionary } from '@/portal-kit/i18n'
import type { Crumb } from '@/portal-kit/layout/Breadcrumbs'
import { SiteShell } from '@/portal-kit/layout/SiteShell'
import { matchRedirect } from '@/portal-kit/links/redirects'
import { localizedPath } from '@/portal-kit/links/resolveLink'
import { docAlternates } from '@/portal-kit/routing/alternates'
import { buildPortalMetadata } from '@/portal-kit/seo'

export const dynamic = 'force-dynamic'

function decodeSegment(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; entrySlug: string }>
}): Promise<Metadata> {
  const { locale, slug: rawCat, entrySlug: rawEntry } = await params
  if (!isLocale(locale)) return {}
  const catSlug = decodeSegment(rawCat)
  const entrySlug = decodeSegment(rawEntry)

  const catalog = await getCatalogBySlug(locale, catSlug)
  if (!catalog || !catalog.doc.enableDetailPage) return {}

  const [entry, settings, theme] = await Promise.all([
    getEntryBySlug(locale, catalog.doc, entrySlug),
    getSettings(locale),
    getTheme(locale),
  ])
  if (!entry) return {}

  return buildPortalMetadata({
    locale,
    title: entry.doc.title,
    description: entry.doc.excerpt || catalog.doc.seoDefaults?.description,
    seo: entry.doc.seo,
    alternates: docAlternates(entry.slugs, catalog.slugs),
    settings,
    theme,
    titleTemplate: catalog.doc.seoDefaults?.titleTemplate,
    ogType: 'article',
  })
}

export default async function CatalogEntryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; entrySlug: string }>
}) {
  const { locale, slug: rawCat, entrySlug: rawEntry } = await params
  if (!isLocale(locale)) notFound()

  const catSlug = decodeSegment(rawCat)
  const entrySlug = decodeSegment(rawEntry)
  const t = getDictionary(locale)

  const catalog = await getCatalogBySlug(locale, catSlug)
  if (!catalog || !catalog.doc.enableDetailPage) {
    const matched = matchRedirect(`/${locale}/${catSlug}/${entrySlug}`, await getRedirectRules())
    if (matched) {
      if (matched.statusCode === 301) permanentRedirect(matched.location)
      redirect(matched.location)
    }
    notFound()
  }

  const entry = await getEntryBySlug(locale, catalog.doc, entrySlug)
  if (!entry) {
    const matched = matchRedirect(`/${locale}/${catSlug}/${entrySlug}`, await getRedirectRules())
    if (matched) {
      if (matched.statusCode === 301) permanentRedirect(matched.location)
      redirect(matched.location)
    }
    notFound()
  }

  if (catalog.canonicalSlug || entry.canonicalSlug) {
    redirect(
      localizedPath(
        locale,
        catalog.canonicalSlug ?? catalog.doc.slug,
        entry.canonicalSlug ?? entry.doc.slug,
      ),
    )
  }

  let siblings: { prev: typeof entry.doc | null; next: typeof entry.doc | null } | undefined
  if (catalog.doc.enableSiblingNav) {
    const all = await getCatalogEntries(locale, catalog.doc)
    siblings = computeSiblings(all, entry.doc.id, catalog.doc, locale)
  }

  const catalogBase = localizedPath(locale, catalog.doc.slug)
  const breadcrumbs: Crumb[] = [
    { label: t.home, href: localizedPath(locale) },
    { label: catalog.doc.title, href: catalogBase },
  ]
  const filters = new URLSearchParams()
  const filterable = filterableFields(catalog.doc)
  for (const field of groupFieldsOf(catalog.doc)) {
    const value = entry.doc.metadata?.[field.name]
    if (!filterable.includes(field) || value == null || value === '' || typeof value === 'object') continue
    const label = displayMetadataValue(field, value, locale)
    filters.set(field.name, String(value))
    breadcrumbs.push({
      label: field.type === 'number' ? `${field.label} ${label}` : label,
      href: `${catalogBase}?${filters}`,
    })
  }
  breadcrumbs.push({ label: entry.doc.title })

  return (
    <SiteShell
      locale={locale}
      alternates={docAlternates(entry.slugs, catalog.slugs)}
      breadcrumbs={breadcrumbs}
      fallback={entry.missingLocale ? {} : null}
      updatedAt={entry.doc.updatedAt}
    >
      <EntryDetailPage catalog={catalog.doc} entry={entry.doc} siblings={siblings} locale={locale} t={t} />
    </SiteShell>
  )
}
