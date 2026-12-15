import type { Locale } from '../../../src/contracts/locales'

/** A value localized in the CMS (stored per locale by Payload). */
export class Loc {
  constructor(
    readonly fa: string,
    readonly en: string,
  ) {}
}

/** Localized CMS value: `t('فارسی', 'English')`. */
export const t = (fa: string, en: string): Loc => new Loc(fa, en)

/** Non-localized JSON value carrying both languages (e.g. `localized_text` catalog metadata). */
export const both = (fa: string, en: string): { fa: string; en: string } => ({ fa, en })

/** Deep-resolves every `Loc` to the string for `locale`. Plain objects/arrays are copied. */
export function resolveLocale<T>(value: T, locale: Locale): Resolved<T> {
  if (value instanceof Loc) return value[locale] as Resolved<T>
  if (Array.isArray(value)) return value.map((v) => resolveLocale(v, locale)) as Resolved<T>
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined) continue
      out[k] = resolveLocale(v, locale)
    }
    return out as Resolved<T>
  }
  return value as Resolved<T>
}

export type Resolved<T> = T extends Loc
  ? string
  : T extends (infer U)[]
    ? Resolved<U>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T

/** True if the value tree contains any `Loc`. */
export function hasLoc(value: unknown): boolean {
  if (value instanceof Loc) return true
  if (Array.isArray(value)) return value.some(hasLoc)
  if (value && typeof value === 'object') return Object.values(value).some(hasLoc)
  return false
}

/** Keys whose values are JSON (AssetRef / metadata) and must never receive row ids. */
const JSON_KEYS = new Set([
  'metadata',
  'coverAsset',
  'asset',
  'image',
  'icon',
  'backgroundImage',
  'avatar',
  'ogImage',
  'defaultOgImage',
  'logos',
  'primaryLight',
  'primaryDark',
  'secondaryLight',
  'secondaryDark',
  'favicon',
  'diff',
])

/**
 * Copies Payload array/block row ids from `existing` (a previously saved doc) into `data`, matching
 * rows by index (and by `blockType` for blocks). Updating another locale with the same row ids keeps
 * the localized values of the other locale attached to those rows.
 */
export function injectRowIds<T>(data: T, existing: unknown): T {
  if (!existing || typeof existing !== 'object') return data
  if (Array.isArray(data)) {
    if (!Array.isArray(existing)) return data
    return data.map((row, i) => {
      const prev = existing[i] as Record<string, unknown> | undefined
      if (!row || typeof row !== 'object' || Array.isArray(row) || !prev || typeof prev !== 'object') {
        return row
      }
      const r = row as Record<string, unknown>
      if (r.blockType && prev.blockType && r.blockType !== prev.blockType) return row
      const next = injectRowIds(r, prev) as Record<string, unknown>
      if (prev.id != null) next.id = prev.id
      return next
    }) as T
  }
  if (data && typeof data === 'object') {
    const out: Record<string, unknown> = { ...(data as Record<string, unknown>) }
    for (const [k, v] of Object.entries(out)) {
      if (JSON_KEYS.has(k)) continue
      if (v && typeof v === 'object') out[k] = injectRowIds(v, (existing as Record<string, unknown>)[k])
    }
    return out as T
  }
  return data
}
