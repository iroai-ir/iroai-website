import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { isLocale } from '@/contracts/locales'
import { BlockRenderer } from '@/portal-kit/blocks'
import { CatalogPage } from '@/portal-kit/catalog/CatalogPage'
import { parseCatalogQuery, type SearchParamsInput } from '@/portal-kit/catalog/query'
import {
  getCatalogBySlug,
  getCatalogEntries,
  getPageBySlug,
  getRedirectRules,
  getSettings,
  getTheme,
} from '@/portal-kit/data'
import { getDictionary } from '@/portal-kit/i18n'
import { SiteShell } from '@/portal-kit/layout/SiteShell'
import { matchRedirect } from '@/portal-kit/links/redirects'
import { localizedPath } from '@/portal-kit/links/resolveLink'
import { docAlternates } from '@/portal-kit/routing/alternates'
import { buildPortalMetadata } from '@/portal-kit/seo'

export const dynamic = 'force-dynamic'

function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug: rawSlug } = await params
  if (!isLocale(locale)) return {}
  const slug = decodeSlug(rawSlug)

  const [page, catalog, settings, theme] = await Promise.all([
    getPageBySlug(locale, slug),
    getCatalogBySlug(locale, slug),
    getSettings(locale),
    getTheme(locale),
  ])

  if (page) {
    return buildPortalMetadata({
      locale,
      title: page.doc.title,
      seo: page.doc.seo,
      alternates: docAlternates(page.slugs),
      settings,
      theme,
    })
  }
  if (catalog) {
    return buildPortalMetadata({
      locale,
      title: catalog.doc.title,
      description: catalog.doc.description || catalog.doc.seoDefaults?.description,
      alternates: docAlternates(catalog.slugs),
      settings,
      theme,
    })
  }
  return {}
}

export default async function SlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>
  searchParams: Promise<SearchParamsInput>
}) {
  const { locale, slug: rawSlug } = await params
  if (!isLocale(locale)) notFound()

  const slug = decodeSlug(rawSlug)
  const t = getDictionary(locale)

  const page = await getPageBySlug(locale, slug)
  if (page) {
    if (page.canonicalSlug) {
      redirect(localizedPath(locale, page.canonicalSlug))
    }
    if (page.doc.isHome) {
      redirect(localizedPath(locale))
    }
    return (
      <SiteShell
        locale={locale}
        alternates={docAlternates(page.slugs)}
        breadcrumbs={[{ label: t.home, href: localizedPath(locale) }, { label: page.doc.title }]}
        fallback={page.missingLocale ? {} : null}
        updatedAt={page.doc.updatedAt}
      >
        <BlockRenderer blocks={page.doc.blocks} locale={locale} />
      </SiteShell>
    )
  }

  const catalog = await getCatalogBySlug(locale, slug)
  if (catalog) {
    if (catalog.canonicalSlug) {
      redirect(localizedPath(locale, catalog.canonicalSlug))
    }
    const entries = await getCatalogEntries(locale, catalog.doc)
    const resolvedSearch = await searchParams
    const query = parseCatalogQuery(resolvedSearch, catalog.doc)
    const rssHref = catalog.doc.enableRss ? `${localizedPath(locale, catalog.doc.slug)}/rss.xml` : null

    return (
      <SiteShell
        locale={locale}
        alternates={docAlternates(catalog.slugs)}
        breadcrumbs={[{ label: t.home, href: localizedPath(locale) }, { label: catalog.doc.title }]}
        fallback={catalog.missingLocale ? {} : null}
      >
        <CatalogPage catalog={catalog.doc} entries={entries} query={query} locale={locale} t={t} rssHref={rssHref} />
      </SiteShell>
    )
  }

  const rules = await getRedirectRules()
  const matched = matchRedirect(`/${locale}/${slug}`, rules)
  if (matched) {
    if (matched.statusCode === 301) permanentRedirect(matched.location)
    redirect(matched.location)
  }

  notFound()
}
