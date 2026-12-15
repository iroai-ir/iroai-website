import type { LinkRef } from '@/contracts/links'
import { isLocale, type Locale } from '@/contracts/locales'

export interface ResolvedLink {
  href: string
  label: string
  external: boolean
  /** Spread onto the anchor: `target`/`rel` for safe external or new-tab links. */
  target?: '_blank'
  rel?: string
  description?: string | null
}

/** Optional id -> slug lookups for references that were not populated. */
export interface LinkLookup {
  pages?: Record<string, { slug?: string | null; isHome?: boolean | null }>
  catalogs?: Record<string, { slug?: string | null }>
  entries?: Record<string, { slug?: string | null; catalogSlug?: string | null }>
}

type Ref = number | string | { id: number | string; [key: string]: unknown } | null | undefined

function refId(ref: Ref): string | null {
  if (ref == null) return null
  if (typeof ref === 'object') return ref.id != null ? String(ref.id) : null
  return String(ref)
}

function refField<T>(ref: Ref, key: string): T | undefined {
  return ref && typeof ref === 'object' ? (ref[key] as T | undefined) : undefined
}

function encodeSegment(segment: string): string {
  return encodeURIComponent(segment.trim())
}

/** Locale-prefixed portal path for a sequence of (already decoded) slug segments. */
export function localizedPath(locale: Locale, ...segments: (string | null | undefined)[]): string {
  const parts = segments.filter((s): s is string => !!s && s.trim() !== '').map(encodeSegment)
  return `/${locale}${parts.length ? `/${parts.join('/')}` : ''}`
}

function withQuery(path: string, query?: string | null): string {
  const q = query?.trim().replace(/^[?&]+/, '')
  if (!q) return path
  return `${path}${path.includes('?') ? '&' : '?'}${q}`
}

const ABSOLUTE_SAFE = /^(https?:)?\/\//i
const SCHEME_SAFE = /^(mailto|tel):/i

/** Classify and normalize a custom URL. Unsafe schemes (javascript:, data:) resolve to null. */
export function resolveCustomUrl(
  url: string | null | undefined,
  locale: Locale,
): { href: string; external: boolean } | null {
  const raw = url?.trim()
  if (!raw || /[\\\u0000-\u001f]/.test(raw)) return null
  if (ABSOLUTE_SAFE.test(raw)) return { href: raw.startsWith('//') ? `https:${raw}` : raw, external: true }
  if (SCHEME_SAFE.test(raw)) return { href: raw, external: true }
  if (raw.startsWith('#') || raw.startsWith('?')) return { href: raw, external: false }
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return null
  const path = raw.startsWith('/') ? raw : `/${raw}`
  // Payload-owned and static routes are not localized.
  if (/^\/(admin|api|next|s)(\/|$|\?|#)/.test(path) || /\/[^/?#]+\.[a-z0-9]{2,5}([?#].*)?$/i.test(path)) {
    return { href: path, external: false }
  }
  const first = path.split(/[/?#]/)[1]
  if (isLocale(first)) return { href: path, external: false }
  if (path === '/') return { href: `/${locale}`, external: false }
  return { href: `/${locale}${path}`, external: false }
}

/** Resolve a LinkRef for a locale. Returns null when the target cannot be resolved (e.g. a
 * deleted page), so callers can skip the link instead of rendering a dead anchor. */
export function resolveLink(
  link: LinkRef | null | undefined,
  locale: Locale,
  lookup: LinkLookup = {},
): ResolvedLink | null {
  if (!link) return null
  let href: string | null = null
  let external = false

  switch (link.type) {
    case 'page': {
      const id = refId(link.page as Ref)
      const known = id ? lookup.pages?.[id] : undefined
      const isHome = refField<boolean>(link.page as Ref, 'isHome') ?? known?.isHome
      const slug = refField<string>(link.page as Ref, 'slug') ?? known?.slug
      if (isHome) href = localizedPath(locale)
      else if (slug) href = localizedPath(locale, slug)
      if (href) href = withQuery(href, link.query)
      break
    }
    case 'catalog': {
      const id = refId(link.catalog as Ref)
      const slug = refField<string>(link.catalog as Ref, 'slug') ?? (id ? lookup.catalogs?.[id]?.slug : undefined)
      if (slug) href = withQuery(localizedPath(locale, slug), link.query)
      break
    }
    case 'entry': {
      const id = refId(link.entry as Ref)
      const known = id ? lookup.entries?.[id] : undefined
      const slug = refField<string>(link.entry as Ref, 'slug') ?? known?.slug
      const catalog = refField<Ref>(link.entry as Ref, 'catalog')
      const catalogId = refId(catalog)
      const catalogSlug =
        refField<string>(catalog, 'slug') ??
        known?.catalogSlug ??
        (catalogId ? lookup.catalogs?.[catalogId]?.slug : undefined)
      if (slug && catalogSlug) href = localizedPath(locale, catalogSlug, slug)
      break
    }
    case 'custom':
    default: {
      const custom = resolveCustomUrl(link.url, locale)
      if (custom) {
        href = custom.href
        external = custom.external
      }
    }
  }

  if (!href) return null
  const newTab = link.newTab === true
  const result: ResolvedLink = { href, label: link.label ?? '', external, description: link.description ?? null }
  if (newTab) result.target = '_blank'
  if (newTab || external) result.rel = external ? 'noopener noreferrer' : 'noopener'
  return result
}

/** Strip the locale prefix from a portal path (`/fa/news` -> `/news`). */
export function stripLocale(pathname: string): { locale: Locale | null; rest: string } {
  const seg = pathname.split('/')[1]
  if (isLocale(seg)) {
    const rest = pathname.slice(seg.length + 1) || '/'
    return { locale: seg, rest }
  }
  return { locale: null, rest: pathname }
}
