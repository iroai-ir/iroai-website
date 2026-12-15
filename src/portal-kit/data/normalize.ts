import { isAssetRef, type AssetRef } from '@/contracts/asset'
import type { PageBlockData, PageView } from '@/contracts/blocks'
import {
  LIST_LAYOUTS,
  type CatalogFieldDef,
  type CatalogView,
  type EntryMetadata,
  type EntryView,
  type ListLayout,
} from '@/contracts/catalog'
import type { FooterColumn, LinkRef, NavigationData, NavItem } from '@/contracts/links'
import { DEFAULT_LOCALE, isLocale } from '@/contracts/locales'
import type { SeoData } from '@/contracts/seo'
import type { SiteSettingsData } from '@/contracts/settings'

type Doc = Record<string, unknown>

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() !== '' ? v : null)
const arr = <T = Doc>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])
const obj = (v: unknown): Doc => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Doc) : {})
export const asset = (v: unknown): AssetRef | null => (isAssetRef(v) ? v : null)

function seo(v: unknown): SeoData | null {
  const o = obj(v)
  if (!Object.keys(o).length) return null
  return {
    title: str(o.title),
    description: str(o.description),
    ogImage: asset(o.ogImage),
    noIndex: o.noIndex === true,
  }
}

export function toCatalogView(doc: Doc): CatalogView {
  const layout = LIST_LAYOUTS.includes(doc.listLayout as ListLayout) ? (doc.listLayout as ListLayout) : 'list'
  const fieldSchema: CatalogFieldDef[] = arr(doc.fieldSchema)
    .map((f) => ({
      name: String(f.name ?? ''),
      label: str(f.label) ?? String(f.name ?? ''),
      type: (str(f.type) ?? 'text') as CatalogFieldDef['type'],
      options: arr(f.options).map((o) => ({ value: String(o.value ?? ''), label: str(o.label) ?? String(o.value ?? '') })),
      required: f.required === true,
      filterable: f.filterable === true,
      sortable: f.sortable === true,
      showInListCard: f.showInListCard === true,
      helpText: str(f.helpText) ?? undefined,
    }))
    .filter((f) => f.name)
  const defaultSort = obj(doc.defaultSort)
  const seoDefaults = obj(doc.seoDefaults)
  return {
    id: doc.id as number | string,
    key: String(doc.key ?? ''),
    slug: str(doc.slug) ?? String(doc.key ?? ''),
    title: str(doc.title) ?? String(doc.key ?? ''),
    description: str(doc.description),
    listLayout: layout,
    enableDetailPage: doc.enableDetailPage !== false,
    enableSiblingNav: doc.enableSiblingNav === true,
    defaultGroupByField: str(doc.defaultGroupByField),
    defaultSort: str(defaultSort.field)
      ? { field: String(defaultSort.field), direction: defaultSort.direction === 'desc' ? 'desc' : 'asc' }
      : null,
    pageSize: typeof doc.pageSize === 'number' ? doc.pageSize : null,
    fieldSchema,
    taxonomy: arr(doc.taxonomy).map((t) => ({ value: String(t.value ?? ''), label: str(t.label) ?? String(t.value ?? '') })),
    committeeEditable: doc.committeeEditable === true,
    enableRss: doc.enableRss === true,
    seoDefaults: { titleTemplate: str(seoDefaults.titleTemplate), description: str(seoDefaults.description) },
  }
}

function taxonomyTerms(v: unknown): string[] {
  return arr<unknown>(v)
    .map((t) => (typeof t === 'string' ? t : str(obj(t).value) ?? str(obj(t).term)))
    .filter((t): t is string => !!t)
}

export function toEntryView(doc: Doc): EntryView {
  const catalog = doc.catalog
  return {
    id: doc.id as number | string,
    catalog: catalog && typeof catalog === 'object' ? toCatalogView(catalog as Doc) : (catalog as number | string),
    title: str(doc.title) ?? '',
    slug: str(doc.slug) ?? String(doc.id),
    excerpt: str(doc.excerpt),
    coverAsset: asset(doc.coverAsset),
    bodyMdx: str(doc.bodyMdx),
    metadata: obj(doc.metadata) as EntryMetadata,
    taxonomyTerms: taxonomyTerms(doc.taxonomyTerms),
    sortOrder: typeof doc.sortOrder === 'number' ? doc.sortOrder : null,
    featured: doc.featured === true,
    publishedAt: str(doc.publishedAt),
    workflowStatus: (str(doc.workflowStatus) as EntryView['workflowStatus']) ?? null,
    seo: seo(doc.seo),
    updatedAt: str(doc.updatedAt) ?? undefined,
    createdAt: str(doc.createdAt) ?? undefined,
  }
}

export function toPageView(doc: Doc): PageView {
  return {
    id: doc.id as number | string,
    title: str(doc.title) ?? '',
    slug: str(doc.slug) ?? String(doc.id),
    isHome: doc.isHome === true,
    blocks: arr<PageBlockData>(doc.blocks).filter((b) => b && typeof b.blockType === 'string'),
    seo: seo(doc.seo),
    updatedAt: str(doc.updatedAt) ?? undefined,
  }
}

function linkRef(v: unknown): LinkRef {
  const o = obj(v)
  return {
    type: (['page', 'catalog', 'entry', 'custom'].includes(String(o.type)) ? o.type : 'custom') as LinkRef['type'],
    label: str(o.label) ?? '',
    page: (o.page as LinkRef['page']) ?? null,
    catalog: (o.catalog as LinkRef['catalog']) ?? null,
    entry: (o.entry as LinkRef['entry']) ?? null,
    url: str(o.url),
    query: str(o.query),
    newTab: o.newTab === true,
    description: str(o.description),
  }
}

/** Payload groups a LinkRef either flat on the row or under a `link` group; accept both. */
function rowLink(row: Doc): LinkRef {
  return row.link && typeof row.link === 'object' ? { ...linkRef(row.link), ...pickDefined(linkRef(row)) } : linkRef(row)
}

function pickDefined(link: LinkRef): Partial<LinkRef> {
  const out: Partial<LinkRef> = {}
  if (link.label) out.label = link.label
  if (link.description) out.description = link.description
  return out
}

export function toNavigation(doc: Doc | null): NavigationData {
  const d = obj(doc)
  const header: NavItem[] = arr(d.header).map((row) => ({
    ...rowLink(row),
    children: arr(row.children).map(rowLink),
  }))
  const footerColumns: FooterColumn[] = arr(d.footerColumns).map((col) => ({
    title: str(col.title) ?? '',
    links: arr(col.links).map(rowLink),
  }))
  const contact = obj(d.contact)
  return {
    header,
    footerColumns,
    contact: {
      email: str(contact.email),
      phone: str(contact.phone),
      address: str(contact.address),
      hours: str(contact.hours),
    },
    social: arr(d.social)
      .map((s) => ({
        platform: String(s.platform ?? 'website') as NonNullable<NavigationData['social']>[number]['platform'],
        url: String(s.url ?? ''),
        label: str(s.label),
      }))
      .filter((s) => s.url),
  }
}

export function toSiteSettings(doc: Doc | null): SiteSettingsData & { updatedAt?: string } {
  const d = obj(doc)
  const s = obj(d.seo)
  const analytics = obj(d.analytics)
  return {
    siteName: str(d.siteName) ?? '',
    siteShortName: str(d.siteShortName),
    tagline: str(d.tagline),
    organizationName: str(d.organizationName),
    governingBodyName: str(d.governingBodyName),
    defaultLocale: isLocale(d.defaultLocale) ? d.defaultLocale : DEFAULT_LOCALE,
    fallbackNotice: str(d.fallbackNotice),
    seo: {
      titleTemplate: str(s.titleTemplate),
      defaultDescription: str(s.defaultDescription),
      defaultOgImage: asset(s.defaultOgImage),
    },
    siteUrl: str(d.siteUrl),
    analytics: str(analytics.provider)
      ? {
          provider: analytics.provider as NonNullable<SiteSettingsData['analytics']>['provider'],
          siteId: str(analytics.siteId),
          scriptUrl: str(analytics.scriptUrl),
        }
      : null,
    footerNote: str(d.footerNote),
    lastUpdatedNotice: d.lastUpdatedNotice === true,
    updatedAt: str(d.updatedAt) ?? undefined,
  }
}
