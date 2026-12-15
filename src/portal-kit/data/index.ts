import { draftMode } from 'next/headers'
import { unstable_cache } from 'next/cache'

import type { PageView } from '@/contracts/blocks'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import type { CatalogView, EntryView } from '@/contracts/catalog'
import type { NavigationData } from '@/contracts/links'
import { LOCALES, type Locale } from '@/contracts/locales'
import type { SiteSettingsData } from '@/contracts/settings'
import type { ThemeConfigData } from '@/contracts/theme'
import type { RedirectRule } from '../links/redirects'
import { canPreview } from '../routing/preview'
import { normalizeTheme } from '../theme/themeToCss'
import { toCatalogView, toEntryView, toNavigation, toPageView, toSiteSettings } from './normalize'
import { getPayloadClient, safeRead, SLUGS, type FindArgs } from './payload'

type Doc = Record<string, unknown>
export type LocaleMap = Partial<Record<Locale, string>>

/** A localized document plus what the portal needs for the language switcher and fallback. */
export interface Localized<T> {
  doc: T
  /** Slug per locale (only locales where the document has its own slug). */
  slugs: LocaleMap
  /** Title per locale (only locales where the document has its own title). */
  titles: LocaleMap
  /** True when the requested locale has no translation and default-locale content is shown. */
  missingLocale: boolean
  /** Set when the URL slug belongs to another locale and a canonical localized slug exists. */
  canonicalSlug?: string
}

export async function isDraftMode(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled && (await canPreview())
  } catch {
    return false
  }
}

/** Wrap a read in `unstable_cache` with tags; draft reads always bypass the cache. */
function cachedRead<A extends unknown[], R>(
  name: string,
  fn: (draft: boolean, ...args: A) => Promise<R>,
  tags: (...args: NoInfer<A>) => string[],
  revalidate = 3600,
): (...args: A) => Promise<R> {
  return async (...args: A) => {
    const draft = await isDraftMode()
    if (draft) return fn(true, ...args)
    return unstable_cache(() => fn(false, ...args), ['portal-kit-v2', name, JSON.stringify(args)], {
      tags: tags(...args),
      revalidate,
    })()
  }
}

async function hasDrafts(collection: string): Promise<boolean> {
  const payload = await getPayloadClient()
  const col = payload.collections?.[collection] as { config?: { versions?: { drafts?: unknown } } } | undefined
  return !!col?.config?.versions?.drafts
}

async function find(args: FindArgs & { draft: boolean }): Promise<Doc[]> {
  const payload = await getPayloadClient()
  if (!payload.collections?.[args.collection]) return []
  const drafts = await hasDrafts(args.collection)
  const clauses: Record<string, unknown>[] = []
  if (args.where) clauses.push(args.where)
  if (drafts && !args.draft) clauses.push({ _status: { equals: 'published' } })
  const res = await payload.find<Doc>({
    ...args,
    fallbackLocale: args.fallbackLocale ?? (args.locale === 'fa' ? 'en' : 'fa'),
    draft: drafts ? args.draft : undefined,
    where: clauses.length ? { and: clauses } : undefined,
    // The portal is a trusted server-side reader: published-only filtering is explicit above.
    overrideAccess: true,
  })
  return res.docs ?? []
}

async function findGlobal(slug: string, locale: Locale | 'all', depth = 1): Promise<Doc | null> {
  const payload = await getPayloadClient()
  if (!payload.globals?.config?.some((g) => g.slug === slug)) return null
  return payload.findGlobal<Doc>({ slug, locale, depth })
}

/* ------------------------------------------------------------------------------------------ */
/* Globals                                                                                    */

export const getTheme = cachedRead(
  'theme',
  (_draft, locale: Locale): Promise<ThemeConfigData> =>
    safeRead('theme-config', async () => normalizeTheme(await findGlobal(SLUGS.theme, locale, 0)), normalizeTheme(null)),
  () => [CACHE_TAGS.theme],
)

export const getSettings = cachedRead(
  'settings',
  (_draft, locale: Locale): Promise<SiteSettingsData & { updatedAt?: string }> =>
    safeRead('site-settings', async () => toSiteSettings(await findGlobal(SLUGS.settings, locale, 0)), toSiteSettings(null)),
  () => [CACHE_TAGS.settings],
)

export const getNavigation = cachedRead(
  'navigation',
  (_draft, locale: Locale): Promise<NavigationData> =>
    safeRead('navigation', async () => toNavigation(await findGlobal(SLUGS.navigation, locale, 2)), toNavigation(null)),
  () => [CACHE_TAGS.navigation, CACHE_TAGS.pages, CACHE_TAGS.catalogs],
)

/* ------------------------------------------------------------------------------------------ */
/* Locale alternates                                                                          */

async function readAlternates(collection: string, id: number | string, draft: boolean) {
  const docs = await find({
    collection,
    where: { id: { equals: id } },
    locale: 'all',
    depth: 0,
    limit: 1,
    draft,
    select: { slug: true, title: true },
  })
  const doc = docs[0] ?? {}
  const pickMap = (v: unknown): LocaleMap => {
    const out: LocaleMap = {}
    if (v && typeof v === 'object') {
      for (const l of LOCALES) {
        const s = (v as Record<string, unknown>)[l]
        if (typeof s === 'string' && s.trim()) out[l] = s
      }
    }
    return out
  }
  return { slugs: pickMap(doc.slug), titles: pickMap(doc.title) }
}

/** Find a document by localized slug. Falls back to other locales' slugs so links to an
 * untranslated document still resolve (rendered with default-locale content + banner). */
async function findLocalizedBySlug(
  collection: string,
  locale: Locale,
  slug: string,
  draft: boolean,
  opts: { where?: Record<string, unknown>; depth?: number; select?: Record<string, unknown> } = {},
): Promise<Localized<Doc> | null> {
  const where = (l: Locale) => ({ and: [{ slug: { equals: slug } }, ...(opts.where ? [opts.where] : [])] })
  let doc = (await find({ collection, locale, where: where(locale), depth: opts.depth ?? 1, limit: 1, draft, select: opts.select }))[0]
  let matchedLocale: Locale = locale
  if (!doc) {
    for (const other of LOCALES.filter((l) => l !== locale)) {
      const hit = (await find({ collection, locale: other, where: where(other), depth: 0, limit: 1, draft, select: { slug: true } }))[0]
      if (hit) {
        doc = (
          await find({ collection, locale, where: { id: { equals: hit.id } }, depth: opts.depth ?? 1, limit: 1, draft, select: opts.select })
        )[0]
        matchedLocale = other
        break
      }
    }
  }
  if (!doc) return null
  return withAlternates(collection, doc, locale, matchedLocale, draft)
}

async function withAlternates(
  collection: string,
  doc: Doc,
  locale: Locale,
  matchedLocale: Locale,
  draft: boolean,
): Promise<Localized<Doc>> {
  const { slugs, titles } = await readAlternates(collection, doc.id as number | string, draft)
  const missingLocale = !titles[locale]
  const result: Localized<Doc> = { doc, slugs, titles, missingLocale }
  if (matchedLocale !== locale && slugs[locale]) result.canonicalSlug = slugs[locale]
  return result
}

/* ------------------------------------------------------------------------------------------ */
/* Pages                                                                                      */

const mapDoc = <T>(r: Localized<Doc> | null, fn: (d: Doc) => T): Localized<T> | null => (r ? { ...r, doc: fn(r.doc) } : null)

export const getHomePage = cachedRead(
  'home',
  (draft, locale: Locale): Promise<Localized<PageView> | null> =>
    safeRead(
      'home page',
      async () => {
        const doc = (await find({ collection: SLUGS.pages, locale, where: { isHome: { equals: true } }, depth: 2, limit: 1, draft }))[0]
        if (!doc) return null
        return mapDoc(await withAlternates(SLUGS.pages, doc, locale, locale, draft), toPageView)
      },
      null,
    ),
  () => [CACHE_TAGS.pages, CACHE_TAGS.catalogs],
)

export const getPageBySlug = cachedRead(
  'page',
  (draft, locale: Locale, slug: string): Promise<Localized<PageView> | null> =>
    safeRead(
      'page by slug',
      async () => mapDoc(await findLocalizedBySlug(SLUGS.pages, locale, slug, draft, { depth: 2 }), toPageView),
      null,
    ),
  () => [CACHE_TAGS.pages, CACHE_TAGS.catalogs],
)

/* ------------------------------------------------------------------------------------------ */
/* Catalogs and entries                                                                       */

export const getCatalogBySlug = cachedRead(
  'catalog',
  (draft, locale: Locale, slug: string): Promise<Localized<CatalogView> | null> =>
    safeRead(
      'catalog by slug',
      async () => mapDoc(await findLocalizedBySlug(SLUGS.catalogs, locale, slug, draft, { depth: 0 }), toCatalogView),
      null,
    ),
  () => [CACHE_TAGS.catalogs],
)

export const getCatalogById = cachedRead(
  'catalog-id',
  (draft, locale: Locale, id: number | string): Promise<CatalogView | null> =>
    safeRead(
      'catalog by id',
      async () => {
        const doc = (await find({ collection: SLUGS.catalogs, locale, where: { id: { equals: id } }, depth: 0, limit: 1, draft }))[0]
        return doc ? toCatalogView(doc) : null
      },
      null,
    ),
  () => [CACHE_TAGS.catalogs],
)

/** Resolve a block/link catalog reference (id or populated document). */
export async function resolveCatalogRef(
  ref: number | string | CatalogView | Record<string, unknown> | null | undefined,
  locale: Locale,
): Promise<CatalogView | null> {
  if (ref == null) return null
  if (typeof ref === 'object') {
    const id = (ref as { id?: number | string }).id
    // Re-read so the catalog is localized for this locale even when the block was populated
    // at a different depth; it is cached by the `catalogs` tag.
    return id != null ? getCatalogById(locale, id) : null
  }
  return getCatalogById(locale, ref)
}

/** All published entries of a catalog (without MDX bodies), cached by the catalog tag. Filtering,
 * sorting, grouping and pagination happen in memory from URL search params. */
export const getCatalogEntries = cachedRead(
  'entries',
  (draft, locale: Locale, catalog: { id: number | string; key: string }): Promise<EntryView[]> =>
    safeRead(
      'catalog entries',
      async () => {
        const docs = await find({
          collection: SLUGS.entries,
          locale,
          where: { catalog: { equals: catalog.id } },
          depth: 0,
          pagination: false,
          limit: 0,
          draft,
          select: { bodyMdx: false },
        })
        return docs.map(toEntryView)
      },
      [],
    ),
  (_locale, catalog) => [CACHE_TAGS.catalog(catalog.key), CACHE_TAGS.catalogs],
)

export const getEntryBySlug = cachedRead(
  'entry',
  (draft, locale: Locale, catalog: { id: number | string; key: string }, slug: string): Promise<Localized<EntryView> | null> =>
    safeRead(
      'entry by slug',
      async () =>
        mapDoc(
          await findLocalizedBySlug(SLUGS.entries, locale, slug, draft, {
            depth: 0,
            where: { catalog: { equals: catalog.id } },
          }),
          toEntryView,
        ),
      null,
    ),
  (_locale, catalog, _slug) => [CACHE_TAGS.catalog(catalog.key)],
)

/* ------------------------------------------------------------------------------------------ */
/* Redirects and sitemap                                                                      */

export const getRedirectRules = cachedRead(
  'redirects',
  (_draft): Promise<RedirectRule[]> =>
    safeRead(
      'redirects',
      async () => {
        const payload = await getPayloadClient()
        if (!payload.collections?.[SLUGS.redirects]) return []
        const res = await payload.find<Doc>({
          collection: SLUGS.redirects,
          pagination: false,
          limit: 0,
          depth: 0,
          overrideAccess: true,
        })
        return (res.docs ?? [])
          .filter((d) => d.enabled !== false && typeof d.from === 'string' && typeof d.to === 'string')
          .map((d) => ({
            from: d.from as string,
            to: d.to as string,
            statusCode: Number(d.statusCode) === 302 ? (302 as const) : (301 as const),
          }))
      },
      [],
    ),
  () => [CACHE_TAGS.redirects],
)

export interface SitemapRecord {
  kind: 'page' | 'catalog' | 'entry'
  slugs: LocaleMap
  catalogSlugs?: LocaleMap
  isHome?: boolean
  noIndex?: boolean
  updatedAt?: string
}

function localeMap(v: unknown): LocaleMap {
  const out: LocaleMap = {}
  if (v && typeof v === 'object') {
    for (const l of LOCALES) {
      const s = (v as Record<string, unknown>)[l]
      if (typeof s === 'string' && s.trim()) out[l] = s
    }
  } else if (typeof v === 'string' && v.trim()) {
    for (const l of LOCALES) out[l] = v
  }
  return out
}

export const getSitemapRecords = cachedRead(
  'sitemap',
  (_draft): Promise<SitemapRecord[]> =>
    safeRead(
      'sitemap',
      async () => {
        const base = { locale: 'all' as const, depth: 0, pagination: false, limit: 0, draft: false }
        const [pages, catalogs, entries] = await Promise.all([
          find({ ...base, collection: SLUGS.pages, select: { slug: true, isHome: true, seo: true, updatedAt: true } }),
          find({ ...base, collection: SLUGS.catalogs, select: { slug: true, key: true, enableDetailPage: true, updatedAt: true } }),
          find({ ...base, collection: SLUGS.entries, select: { slug: true, catalog: true, seo: true, updatedAt: true } }),
        ])
        const records: SitemapRecord[] = []
        const noIndex = (seo: unknown) =>
          !!seo && typeof seo === 'object' && Object.values(seo as Record<string, { noIndex?: boolean }>).some((s) => s?.noIndex === true)
        for (const p of pages) {
          records.push({ kind: 'page', slugs: localeMap(p.slug), isHome: p.isHome === true, noIndex: noIndex(p.seo), updatedAt: p.updatedAt as string })
        }
        const catalogById = new Map<string, Doc>()
        for (const c of catalogs) {
          catalogById.set(String(c.id), c)
          records.push({ kind: 'catalog', slugs: localeMap(c.slug), updatedAt: c.updatedAt as string })
        }
        for (const e of entries) {
          const cat = catalogById.get(String(e.catalog))
          if (!cat || cat.enableDetailPage === false) continue
          records.push({
            kind: 'entry',
            slugs: localeMap(e.slug),
            catalogSlugs: localeMap(cat.slug),
            noIndex: noIndex(e.seo),
            updatedAt: e.updatedAt as string,
          })
        }
        return records
      },
      [],
    ),
  () => [CACHE_TAGS.pages, CACHE_TAGS.catalogs, CACHE_TAGS.entries],
)
