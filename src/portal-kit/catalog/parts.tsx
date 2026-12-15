import Link from 'next/link'
import type { ReactNode } from 'react'
import { isAssetRef, type AssetRef } from '@/contracts/asset'
import type { CatalogFieldDef, CatalogView, EntryView, MetadataValue } from '@/contracts/catalog'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { formatBytes, formatDate, formatLabel, toIsoDate } from '../format'
import type { Dictionary } from '../i18n'
import { PERSIAN_HONORIFIC } from '../i18n/fa'
import { localizedPath, resolveCustomUrl } from '../links/resolveLink'
import { displayMetadataValue } from './query'

/** Select values that render as honor (medal) badges with a start accent rule. */
const MEDAL_VALUES = new Set(['gold', 'silver', 'bronze', 'honorable', 'honourable', 'honorable_mention'])

export function entryHref(catalog: CatalogView, entry: EntryView, locale: Locale): string | null {
  return catalog.enableDetailPage ? localizedPath(locale, catalog.slug, entry.slug) : null
}

/** First external URL metadata value: used as the item link when there is no detail page. */
export function entryExternalUrl(catalog: CatalogView, entry: EntryView, locale: Locale): string | null {
  for (const f of catalog.fieldSchema) {
    if (f.type !== 'url') continue
    const v = entry.metadata?.[f.name]
    if (typeof v === 'string') {
      const r = resolveCustomUrl(v, locale)
      if (r) return r.href
    }
  }
  return null
}

export function EntryTitleLink({
  catalog,
  entry,
  locale,
  className,
  children,
}: {
  catalog: CatalogView
  entry: EntryView
  locale: Locale
  className?: string
  children?: ReactNode
}) {
  const label = children ?? entry.title
  const href = entryHref(catalog, entry, locale)
  if (href) {
    return (
      <Link href={href} className={className} prefetch={false}>
        {label}
      </Link>
    )
  }
  const ext = entryExternalUrl(catalog, entry, locale)
  if (ext) {
    return (
      <a href={ext} className={className} rel="noopener noreferrer" target="_blank">
        {label}
      </a>
    )
  }
  return <span className={className}>{label}</span>
}

export function Badge({ children, value, kind }: { children: ReactNode; value?: string; kind?: 'medal' | 'tag' | 'term' }) {
  const isMedal = kind === 'medal' || (value ? MEDAL_VALUES.has(value) : false)
  return (
    <span className="pk-badge" data-kind={isMedal ? 'medal' : kind ?? 'tag'} data-value={value}>
      {children}
    </span>
  )
}

export function DateText({ value, locale, style = 'long' }: { value: string | null | undefined; locale: Locale; style?: 'long' | 'medium' | 'short' }) {
  if (!value) return null
  return (
    <time dateTime={toIsoDate(value)} className="pk-tabular">
      {formatDate(value, locale, style)}
    </time>
  )
}

export function AssetLink({ asset, label, t, locale }: { asset: AssetRef; label?: string; t: Dictionary; locale: Locale }) {
  const href = resolveAssetUrl(asset)
  if (!href) return null
  const format = formatLabel(asset.mime, asset.name)
  const size = formatBytes(asset.size, locale)
  return (
    <a href={href} className="pk-asset-link" download={asset.name || undefined} rel="noopener">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span>{label || asset.title || t.download}</span>
      {format ? <span className="pk-asset-link__fmt">{format}</span> : null}
      {size ? <span className="pk-asset-link__size pk-tabular">{size}</span> : null}
    </a>
  )
}

/** Render one metadata value according to its field type. */
export function MetaValue({
  field,
  value,
  locale,
  t,
}: {
  field: CatalogFieldDef
  value: MetadataValue | undefined
  locale: Locale
  t: Dictionary
}) {
  if (value == null || value === '') return null
  switch (field.type) {
    case 'select':
      return <Badge value={String(value)}>{displayMetadataValue(field, value, locale)}</Badge>
    case 'date':
      return typeof value === 'string' ? <DateText value={value} locale={locale} style="medium" /> : null
    case 'url': {
      const r = typeof value === 'string' ? resolveCustomUrl(value, locale) : null
      if (!r) return null
      return (
        <a href={r.href} rel={r.external ? 'noopener noreferrer' : undefined} target={r.external ? '_blank' : undefined} className="pk-ext-link">
          {t.open}
          <span aria-hidden="true" className="pk-ext-link__icon">
            ↗
          </span>
        </a>
      )
    }
    case 'asset':
      return isAssetRef(value) ? <AssetLink asset={value} label={field.label} t={t} locale={locale} /> : null
    case 'number':
      return <span className="pk-tabular">{displayMetadataValue(field, value, locale)}</span>
    default: {
      const text = displayMetadataValue(field, value, locale, { yes: t.yes, no: t.no })
      return text ? <span>{text}</span> : null
    }
  }
}

export function TermBadges({ catalog, entry }: { catalog: CatalogView; entry: EntryView }) {
  const terms = (entry.taxonomyTerms ?? [])
    .map((v) => catalog.taxonomy.find((t) => t.value === v))
    .filter((t): t is NonNullable<typeof t> => !!t)
  if (!terms.length) return null
  return (
    <span className="pk-badges">
      {terms.map((term) => (
        <Badge key={term.value} value={term.value} kind="term">
          {term.label}
        </Badge>
      ))}
    </span>
  )
}

/** Fields shown in list cards: `showInListCard` fields, else a few compact ones. */
export function cardFields(catalog: CatalogView): CatalogFieldDef[] {
  const marked = catalog.fieldSchema.filter((f) => f.showInListCard)
  return marked
}

/** Primary date of an entry: the first date metadata field, else publishedAt. */
export function entryDate(catalog: CatalogView, entry: EntryView): string | null {
  for (const f of catalog.fieldSchema) {
    if (f.type !== 'date') continue
    const v = entry.metadata?.[f.name]
    if (typeof v === 'string' && v) return v
  }
  return entry.publishedAt ?? null
}

/* ------------------------------------------------------------------------------------------ */
/* People                                                                                     */

export interface PersonCardData {
  name: string
  lines: ReactNode[]
  avatarUrl: string | null
  href: string | null
  external: boolean
}

export function initials(name: string): string {
  const words = name
    .replace(/^(dr\.?|prof\.?)\s+/i, '')
    .replace(PERSIAN_HONORIFIC, '')
    .split(/\s+/)
    .filter(Boolean)
  return words
    .slice(0, 2)
    .map((w) => Array.from(w)[0])
    .join('')
    .toUpperCase()
}

export function PersonCardView({ person }: { person: PersonCardData }) {
  const name = person.href ? (
    person.external ? (
      <a href={person.href} rel="noopener noreferrer" target="_blank">
        {person.name}
      </a>
    ) : (
      <Link href={person.href} prefetch={false}>
        {person.name}
      </Link>
    )
  ) : (
    person.name
  )
  return (
    <article className="pk-person">
      {person.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="pk-person__avatar" src={person.avatarUrl} alt="" width={72} height={72} loading="lazy" decoding="async" />
      ) : (
        <span className="pk-person__avatar pk-person__initials" aria-hidden="true">
          {initials(person.name)}
        </span>
      )}
      <div className="pk-person__text">
        <h3 className="pk-person__name">{name}</h3>
        {person.lines.map((line, i) => (
          <p key={i} className={i === 0 ? 'pk-person__role' : 'pk-person__aff'}>
            {line}
          </p>
        ))}
      </div>
    </article>
  )
}

/** Map a catalog entry onto a directory card generically: title = name, avatar = cover or first
 * image asset field, lines = list-card fields (text values), link = detail page or first URL. */
export function entryToPerson(catalog: CatalogView, entry: EntryView, locale: Locale, t: Dictionary): PersonCardData {
  let avatar: AssetRef | null = entry.coverAsset ?? null
  if (!avatar) {
    for (const f of catalog.fieldSchema) {
      const v = entry.metadata?.[f.name]
      if (f.type === 'asset' && isAssetRef(v) && (!v.mime || v.mime.startsWith('image/'))) {
        avatar = v
        break
      }
    }
  }
  const lines: ReactNode[] = []
  for (const f of cardFields(catalog)) {
    if (f.type === 'asset' || f.type === 'url') continue
    const text = displayMetadataValue(f, entry.metadata?.[f.name], locale, { yes: t.yes, no: t.no })
    if (text) lines.push(text)
  }
  if (!lines.length && entry.excerpt) lines.push(entry.excerpt)
  const detail = entryHref(catalog, entry, locale)
  const ext = detail ? null : entryExternalUrl(catalog, entry, locale)
  return {
    name: entry.title,
    lines,
    avatarUrl: resolveAssetUrl(avatar),
    href: detail ?? ext,
    external: !detail && !!ext,
  }
}
