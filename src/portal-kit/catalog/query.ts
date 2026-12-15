import { isAssetRef } from '@/contracts/asset'
import type {
  CatalogFieldDef,
  CatalogSortSpec,
  CatalogView,
  EntryView,
  MetadataValue,
} from '@/contracts/catalog'
import type { Locale } from '@/contracts/locales'
import { PERSIAN_SEARCH_REPLACEMENTS } from '../i18n/fa'
import { formatDate, formatNumber, localizeDigits, toAsciiDigits } from '../format'

/** Search params owned by the catalog engine; metadata filters use field names directly. */
export const RESERVED_PARAMS = ['q', 'term', 'sort', 'page'] as const
export const BUILTIN_SORT_FIELDS = ['title', 'publishedAt', 'sortOrder'] as const

export type SearchParamsInput =
  | URLSearchParams
  | Record<string, string | string[] | undefined>
  | null
  | undefined

export interface CatalogQuery {
  /** Metadata field name -> raw filter value. Only `filterable` fields are kept. */
  filters: Record<string, string>
  term: string | null
  q: string | null
  /** Explicit sort from the URL (null = catalog default order). */
  sort: CatalogSortSpec | null
  page: number
}

function readParam(params: SearchParamsInput, key: string): string | null {
  if (!params) return null
  const raw = params instanceof URLSearchParams ? params.get(key) : params[key]
  const value = Array.isArray(raw) ? raw[0] : raw
  if (typeof value !== 'string') return null
  const trimmed = value.trim().slice(0, 200)
  return trimmed === '' ? null : trimmed
}

export function filterableFields(catalog: Pick<CatalogView, 'fieldSchema'>): CatalogFieldDef[] {
  return (catalog.fieldSchema ?? []).filter(
    (f) => f.filterable && f.type !== 'asset' && !(RESERVED_PARAMS as readonly string[]).includes(f.name),
  )
}

export function sortableFieldNames(catalog: Pick<CatalogView, 'fieldSchema'>): string[] {
  return [
    ...BUILTIN_SORT_FIELDS,
    ...(catalog.fieldSchema ?? []).filter((f) => f.sortable && f.type !== 'asset').map((f) => f.name),
  ]
}

/** Parse URL search params against a catalog definition. Unknown keys and invalid values are
 * dropped so arbitrary query strings never reach the filtering logic. */
export function parseCatalogQuery(params: SearchParamsInput, catalog: CatalogView): CatalogQuery {
  const filters: Record<string, string> = {}
  for (const field of filterableFields(catalog)) {
    const value = readParam(params, field.name)
    if (value == null) continue
    if (field.type === 'select' && !(field.options ?? []).some((o) => o.value === value)) continue
    if (field.type === 'boolean' && value !== 'true' && value !== 'false') continue
    if (field.type === 'number' && !Number.isFinite(Number(toAsciiDigits(value)))) continue
    filters[field.name] = field.type === 'number' ? toAsciiDigits(value) : value
  }

  const termRaw = readParam(params, 'term')
  const term = termRaw && (catalog.taxonomy ?? []).some((t) => t.value === termRaw) ? termRaw : null

  let sort: CatalogSortSpec | null = null
  const sortRaw = readParam(params, 'sort')
  if (sortRaw) {
    const desc = sortRaw.startsWith('-')
    const field = desc ? sortRaw.slice(1) : sortRaw
    if (sortableFieldNames(catalog).includes(field)) sort = { field, direction: desc ? 'desc' : 'asc' }
  }

  const pageRaw = Number(toAsciiDigits(readParam(params, 'page') ?? '1'))
  const page = Number.isInteger(pageRaw) && pageRaw > 0 ? Math.min(pageRaw, 10_000) : 1

  return { filters, term, q: readParam(params, 'q'), sort, page }
}

/** Serialize a query back to a search string. `overrides` set (or with null, remove) keys. */
export function serializeCatalogQuery(
  query: CatalogQuery,
  overrides: Record<string, string | number | null | undefined> = {},
): string {
  const entries: [string, string][] = Object.entries(query.filters)
  if (query.term) entries.push(['term', query.term])
  if (query.q) entries.push(['q', query.q])
  if (query.sort) entries.push(['sort', `${query.sort.direction === 'desc' ? '-' : ''}${query.sort.field}`])
  if (query.page > 1) entries.push(['page', String(query.page)])
  const map = new Map(entries)
  for (const [key, value] of Object.entries(overrides)) {
    if (value == null || value === '') map.delete(key)
    else map.set(key, String(value))
  }
  // A changed filter resets pagination unless the caller sets the page itself.
  if (!('page' in overrides) && Object.keys(overrides).length) map.delete('page')
  if (map.get('page') === '1') map.delete('page')
  const search = new URLSearchParams([...map.entries()]).toString()
  return search ? `?${search}` : ''
}

export function hasActiveFilters(query: CatalogQuery): boolean {
  return Object.keys(query.filters).length > 0 || !!query.term || !!query.q
}

/* ------------------------------------------------------------------------------------------ */
/* Value helpers                                                                              */

export function fieldByName(catalog: Pick<CatalogView, 'fieldSchema'>, name: string): CatalogFieldDef | undefined {
  return (catalog.fieldSchema ?? []).find((f) => f.name === name)
}

function localizedOf(value: MetadataValue | undefined, locale: Locale): string | null {
  if (value && typeof value === 'object' && !isAssetRef(value)) {
    const lv = value as Partial<Record<Locale, string>>
    return lv[locale] ?? lv.fa ?? lv.en ?? null
  }
  return null
}

/** Human-readable metadata value (select labels, localized text, Jalali dates, localized numbers). */
export function displayMetadataValue(
  field: CatalogFieldDef,
  value: MetadataValue | undefined,
  locale: Locale,
  labels: { yes: string; no: string } = { yes: 'Yes', no: 'No' },
): string {
  if (value == null || value === '') return ''
  switch (field.type) {
    case 'select':
      return field.options?.find((o) => o.value === String(value))?.label ?? String(value)
    case 'boolean':
      return value === true || value === 'true' ? labels.yes : labels.no
    case 'number': {
      const n = typeof value === 'number' ? value : Number(value)
      return Number.isFinite(n) ? formatNumber(n, locale, { useGrouping: false }) : String(value)
    }
    case 'date':
      return typeof value === 'string' ? formatDate(value, locale) : ''
    case 'localized_text':
      return localizedOf(value, locale) ?? (typeof value === 'string' ? value : '')
    case 'asset':
      return isAssetRef(value) ? (value.title ?? value.name ?? '') : ''
    default:
      return typeof value === 'string' || typeof value === 'number' ? localizeDigits(String(value), locale) : ''
  }
}

/** Normalize text for accent/script-insensitive search (Arabic vs Persian letters, ZWNJ, digits). */
export function normalizeSearchText(text: string): string {
  let value = toAsciiDigits(text.normalize('NFKC')).toLowerCase()
  for (const [pattern, replacement] of PERSIAN_SEARCH_REPLACEMENTS) {
    value = value.replace(pattern, replacement)
  }
  return value.replace(/\s+/g, ' ').trim()
}

function searchHaystack(entry: EntryView, catalog: CatalogView, locale: Locale): string {
  const parts: string[] = [entry.title ?? '', entry.excerpt ?? '']
  const meta = entry.metadata ?? {}
  for (const field of catalog.fieldSchema ?? []) {
    const v = meta[field.name]
    if (v == null) continue
    if (field.type === 'localized_text' && typeof v === 'object' && !isAssetRef(v)) {
      parts.push(...Object.values(v as Record<string, string>).filter((s) => typeof s === 'string'))
    } else if (field.type === 'select') {
      parts.push(String(v), displayMetadataValue(field, v, locale))
    } else if (typeof v === 'string' || typeof v === 'number') {
      parts.push(String(v))
    }
  }
  for (const t of entry.taxonomyTerms ?? []) {
    parts.push(t, catalog.taxonomy?.find((x) => x.value === t)?.label ?? '')
  }
  return normalizeSearchText(parts.join(' \u0001 '))
}

function matchesFilter(field: CatalogFieldDef, value: MetadataValue | undefined, wanted: string, locale: Locale): boolean {
  if (value == null) return false
  switch (field.type) {
    case 'select':
      return String(value) === wanted
    case 'boolean':
      return (value === true || value === 'true') === (wanted === 'true')
    case 'number':
      return Number(value) === Number(wanted)
    case 'date':
      return typeof value === 'string' && value.startsWith(toAsciiDigits(wanted))
    case 'localized_text': {
      const text = localizedOf(value, locale) ?? ''
      return normalizeSearchText(text).includes(normalizeSearchText(wanted))
    }
    default:
      return normalizeSearchText(String(value)).includes(normalizeSearchText(wanted))
  }
}

/** Apply metadata filters, taxonomy term and full-text search. */
export function filterEntries(
  entries: readonly EntryView[],
  catalog: CatalogView,
  query: Pick<CatalogQuery, 'filters' | 'term' | 'q'>,
  locale: Locale,
): EntryView[] {
  const fields = Object.keys(query.filters)
    .map((name) => fieldByName(catalog, name))
    .filter((f): f is CatalogFieldDef => !!f)
  const tokens = query.q ? normalizeSearchText(query.q).split(' ').filter(Boolean) : []
  return entries.filter((entry) => {
    for (const field of fields) {
      if (!matchesFilter(field, entry.metadata?.[field.name], query.filters[field.name]!, locale)) return false
    }
    if (query.term && !(entry.taxonomyTerms ?? []).includes(query.term)) return false
    if (tokens.length) {
      const hay = searchHaystack(entry, catalog, locale)
      if (!tokens.every((t) => hay.includes(t))) return false
    }
    return true
  })
}

/* ------------------------------------------------------------------------------------------ */
/* Sorting                                                                                    */

type SortValue = number | string | null

function sortValue(entry: EntryView, field: string, catalog: CatalogView, locale: Locale): SortValue {
  switch (field) {
    case 'title':
      return entry.title ?? null
    case 'publishedAt':
      return entry.publishedAt ?? entry.createdAt ?? null
    case 'sortOrder':
      return typeof entry.sortOrder === 'number' ? entry.sortOrder : null
    case 'createdAt':
      return entry.createdAt ?? null
  }
  const def = fieldByName(catalog, field)
  const v = entry.metadata?.[field]
  if (v == null || v === '') return null
  if (def?.type === 'select') {
    const idx = def.options?.findIndex((o) => o.value === String(v)) ?? -1
    return idx >= 0 ? idx : String(v)
  }
  if (def?.type === 'number') return Number.isFinite(Number(v)) ? Number(v) : null
  if (def?.type === 'boolean') return v === true || v === 'true' ? 1 : 0
  if (def?.type === 'localized_text') return localizedOf(v, locale)
  if (typeof v === 'string' || typeof v === 'number') return v
  return null
}

function compareValues(a: SortValue, b: SortValue, locale: Locale): number {
  if (a == null && b == null) return 0
  if (a == null) return 1
  if (b == null) return -1
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b), locale, { numeric: true })
}

/** The order a catalog list uses when the visitor has not chosen one. */
export function defaultSortOf(catalog: CatalogView): CatalogSortSpec {
  const s = catalog.defaultSort
  if (s?.field && (s.direction === 'asc' || s.direction === 'desc')) return { field: s.field, direction: s.direction }
  return { field: 'sortOrder', direction: 'asc' }
}

/** Stable sort with deterministic tie-breakers (sortOrder, publishedAt desc, title, id). Missing
 * values always sort last regardless of direction. */
export function sortEntries(
  entries: readonly EntryView[],
  catalog: CatalogView,
  sort: CatalogSortSpec | null,
  locale: Locale,
): EntryView[] {
  const primary = sort ?? defaultSortOf(catalog)
  const chain: CatalogSortSpec[] = [
    primary,
    { field: 'sortOrder', direction: 'asc' },
    { field: 'publishedAt', direction: 'desc' },
    { field: 'title', direction: 'asc' },
  ]
  return [...entries].sort((ea, eb) => {
    for (const spec of chain) {
      const a = sortValue(ea, spec.field, catalog, locale)
      const b = sortValue(eb, spec.field, catalog, locale)
      if (a == null || b == null) {
        const c = compareValues(a, b, locale)
        if (c !== 0) return c
        continue
      }
      const c = compareValues(a, b, locale)
      if (c !== 0) return spec.direction === 'desc' ? -c : c
    }
    return String(ea.id).localeCompare(String(eb.id), 'en', { numeric: true })
  })
}

/* ------------------------------------------------------------------------------------------ */
/* Grouping, pagination, siblings                                                             */

/** `defaultGroupByField` may list several comma-separated fields for nested groups
 * (e.g. `category,year`). Unknown fields are ignored. */
export function groupFieldsOf(catalog: CatalogView): CatalogFieldDef[] {
  const raw = catalog.defaultGroupByField ?? ''
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => fieldByName(catalog, name))
    .filter((f): f is CatalogFieldDef => !!f && f.type !== 'asset')
}

export interface EntryGroup {
  field: CatalogFieldDef
  /** Raw value key ('' when the entry has no value). */
  key: string
  /** Display label of the value (empty when missing). */
  label: string
  /** First date-typed metadata value found in the group (for archive headings). */
  dateHint: string | null
  entries: EntryView[]
  children: EntryGroup[]
}

function groupKey(entry: EntryView, field: CatalogFieldDef): string {
  const v = entry.metadata?.[field.name]
  if (v == null || v === '') return ''
  if (field.type === 'localized_text' && typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

function firstDate(entries: readonly EntryView[], catalog: CatalogView): string | null {
  const dateFields = (catalog.fieldSchema ?? []).filter((f) => f.type === 'date')
  for (const e of entries) {
    for (const f of dateFields) {
      const v = e.metadata?.[f.name]
      if (typeof v === 'string' && v) return v
    }
  }
  return null
}

/** Group already-sorted entries. Select fields follow the option order; other fields keep the
 * order of first appearance (so the active sort decides). Entries without a value go last. */
export function groupEntries(
  entries: readonly EntryView[],
  catalog: CatalogView,
  locale: Locale,
  fields: CatalogFieldDef[] = groupFieldsOf(catalog),
): EntryGroup[] {
  const [field, ...rest] = fields
  if (!field) return []
  const buckets = new Map<string, EntryView[]>()
  for (const e of entries) {
    const k = groupKey(e, field)
    const list = buckets.get(k)
    if (list) list.push(e)
    else buckets.set(k, [e])
  }
  let keys = [...buckets.keys()]
  if (field.type === 'select') {
    const order = (field.options ?? []).map((o) => o.value)
    keys = keys.sort((a, b) => {
      const ia = a === '' ? Infinity : order.indexOf(a) === -1 ? order.length : order.indexOf(a)
      const ib = b === '' ? Infinity : order.indexOf(b) === -1 ? order.length : order.indexOf(b)
      return ia - ib
    })
  } else {
    keys = [...keys.filter((k) => k !== ''), ...keys.filter((k) => k === '')]
  }
  return keys.map((key) => {
    const list = buckets.get(key)!
    const sample = list[0]?.metadata?.[field.name]
    return {
      field,
      key,
      label: key === '' ? '' : displayMetadataValue(field, sample, locale),
      dateHint: firstDate(list, catalog),
      entries: list,
      children: rest.length ? groupEntries(list, catalog, locale, rest) : [],
    }
  })
}

export interface Paginated<T> {
  items: T[]
  page: number
  totalPages: number
  total: number
  pageSize: number
}

export function paginate<T>(items: readonly T[], page: number, pageSize: number | null | undefined): Paginated<T> {
  const size = pageSize && pageSize > 0 ? Math.floor(pageSize) : items.length || 1
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(Math.max(1, page), totalPages)
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    totalPages,
    total: items.length,
    pageSize: size,
  }
}

/** Previous/next entries ordered like the default list and scoped to the same group values. */
export function computeSiblings(
  entries: readonly EntryView[],
  currentId: number | string,
  catalog: CatalogView,
  locale: Locale,
): { prev: EntryView | null; next: EntryView | null } {
  const sorted = sortEntries(entries, catalog, null, locale)
  const current = sorted.find((e) => String(e.id) === String(currentId))
  if (!current) return { prev: null, next: null }
  const fields = groupFieldsOf(catalog)
  const scopeKey = (e: EntryView) => fields.map((f) => groupKey(e, f)).join('\u0001')
  const scope = fields.length ? sorted.filter((e) => scopeKey(e) === scopeKey(current)) : sorted
  const idx = scope.findIndex((e) => String(e.id) === String(currentId))
  return { prev: idx > 0 ? scope[idx - 1]! : null, next: idx < scope.length - 1 ? scope[idx + 1]! : null }
}

/** Distinct values of a metadata field (for number filters rendered as selects). */
export function distinctValues(entries: readonly EntryView[], field: CatalogFieldDef): string[] {
  const set = new Set<string>()
  for (const e of entries) {
    const v = e.metadata?.[field.name]
    if (v != null && v !== '' && (typeof v === 'string' || typeof v === 'number')) set.add(String(v))
  }
  const values = [...set]
  return field.type === 'number' ? values.sort((a, b) => Number(b) - Number(a)) : values.sort()
}
