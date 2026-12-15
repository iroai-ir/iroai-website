import { z } from 'zod'
import { isAssetRef, type AssetRef } from '@/contracts/asset'
import {
  CATALOG_FIELD_TYPES,
  type CatalogFieldDef,
  type EntryMetadata,
  type MetadataValue,
} from '@/contracts/catalog'
import { LOCALES, type LocalizedValue } from '@/contracts/locales'
import type { MetadataError } from './errors'

export { formatMetadataErrors, parseMetadataErrors, type MetadataError } from './errors'

export const FIELD_NAME_RE = /^[a-z][a-zA-Z0-9_]*$/
export const RESERVED_FIELD_NAMES = ['title', 'slug', 'excerpt', 'id', 'q', 'page', 'sort'] as const

export type MetadataValidationResult =
  | { success: true; data: EntryMetadata }
  | { success: false; errors: MetadataError[] }

const ASSET_KEYS: (keyof AssetRef)[] = [
  'id',
  'provider',
  'url',
  'name',
  'mime',
  'size',
  'width',
  'height',
  'alt',
  'title',
]

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function normalizeEmpty(value: unknown): unknown {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed === '' ? undefined : trimmed
  }
  return value === null ? undefined : value
}

function normalizeLocalized(value: unknown): LocalizedValue<string> | undefined | false {
  if (value === undefined) return undefined
  if (typeof value === 'string') return { fa: value }
  if (!isPlainObject(value)) return false
  const out: LocalizedValue<string> = {}
  for (const locale of LOCALES) {
    const v = value[locale]
    if (v === undefined || v === null) continue
    if (typeof v !== 'string') return false
    const trimmed = v.trim()
    if (trimmed) out[locale] = trimmed
  }
  return Object.keys(out).length ? out : undefined
}

function isValidCalendarDate(iso: string): boolean {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
}

export function normalizeDate(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const match = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)(Z|[+-]\d{2}:?\d{2})?)?$/.exec(
    value,
  )
  if (!match) return null
  const [, datePart, timePart, zone] = match
  if (!isValidCalendarDate(datePart)) return null
  if (timePart && zone && zone !== 'Z' && !/^[+-]00:?00$/.test(zone)) {
    // Timestamps with an offset are converted to their UTC calendar date.
    const parsed = new Date(value)
    if (Number.isNaN(parsed.getTime())) return null
    return parsed.toISOString().slice(0, 10)
  }
  return datePart
}

export function isAllowedUrl(value: string): boolean {
  if (value.startsWith('/')) return !value.startsWith('//') && !/\s/.test(value)
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function pickAssetRef(ref: AssetRef): AssetRef {
  const out: Record<string, unknown> = {}
  for (const key of ASSET_KEYS) {
    if (ref[key] !== undefined && ref[key] !== null) out[key] = ref[key]
  }
  return out as unknown as AssetRef
}

type Coerce = (value: unknown) => { ok: true; value: MetadataValue } | { ok: false; message: string }

function coercerFor(def: CatalogFieldDef): Coerce {
  switch (def.type) {
    case 'text':
      return (v) =>
        typeof v === 'string' || typeof v === 'number'
          ? { ok: true, value: String(v) }
          : { ok: false, message: 'Must be text' }
    case 'number':
      return (v) => {
        const n = typeof v === 'number' ? v : typeof v === 'string' && /^[+-]?(\d+\.?\d*|\.\d+)$/.test(v) ? Number(v) : NaN
        return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, message: 'Must be a number' }
      }
    case 'date':
      return (v) => {
        const date = normalizeDate(v)
        return date ? { ok: true, value: date } : { ok: false, message: 'Must be a date (YYYY-MM-DD)' }
      }
    case 'boolean':
      return (v) => {
        if (typeof v === 'boolean') return { ok: true, value: v }
        if (v === 'true' || v === 'false') return { ok: true, value: v === 'true' }
        return { ok: false, message: 'Must be true or false' }
      }
    case 'select': {
      const allowed = (def.options ?? []).map((o) => o.value)
      return (v) =>
        typeof v === 'string' && allowed.includes(v)
          ? { ok: true, value: v }
          : { ok: false, message: `Must be one of: ${allowed.join(', ')}` }
    }
    case 'url':
      return (v) =>
        typeof v === 'string' && isAllowedUrl(v)
          ? { ok: true, value: v }
          : { ok: false, message: 'Must be an http(s) URL or a path starting with /' }
    case 'asset':
      return (v) =>
        isAssetRef(v) ? { ok: true, value: pickAssetRef(v) } : { ok: false, message: 'Must be an asset reference' }
    case 'localized_text':
      return (v) => ({ ok: true, value: v as MetadataValue })
  }
}

function fieldSchemaFor(def: CatalogFieldDef): z.ZodType<MetadataValue | undefined> {
  const coerce = coercerFor(def)
  return z.unknown().transform((raw, ctx): MetadataValue | undefined => {
    let value: unknown
    if (def.type === 'localized_text') {
      const localized = normalizeLocalized(normalizeEmpty(raw))
      if (localized === false) {
        ctx.addIssue({ code: 'custom', message: 'Must be text per language' })
        return z.NEVER
      }
      value = localized
    } else {
      value = normalizeEmpty(raw)
    }
    if (value === undefined) {
      if (def.required) {
        ctx.addIssue({ code: 'custom', message: 'Required' })
        return z.NEVER
      }
      return undefined
    }
    const result = coerce(value)
    if (!result.ok) {
      ctx.addIssue({ code: 'custom', message: result.message })
      return z.NEVER
    }
    return result.value
  })
}

/** Compile a Zod schema for `entries.metadata` from a catalog field schema. Unknown keys are
 * stripped and missing optional values are omitted from the output. */
export function buildMetadataSchema(fieldSchema: CatalogFieldDef[]) {
  const shape: Record<string, z.ZodType<MetadataValue | undefined>> = {}
  for (const def of fieldSchema) shape[def.name] = fieldSchemaFor(def)
  const object = z.object(shape)
  return z
    .unknown()
    .transform((input) => {
      const source = isPlainObject(input) ? input : {}
      const full: Record<string, unknown> = {}
      for (const def of fieldSchema) full[def.name] = source[def.name]
      return full
    })
    .pipe(object)
    .transform((parsed) => {
      const out: EntryMetadata = {}
      for (const [key, value] of Object.entries(parsed)) {
        if (value !== undefined) out[key] = value
      }
      return out
    })
}

export function validateMetadata(fieldSchema: CatalogFieldDef[], input: unknown): MetadataValidationResult {
  const result = buildMetadataSchema(fieldSchema).safeParse(input)
  if (result.success) return { success: true, data: result.data }
  return {
    success: false,
    errors: result.error.issues.map((issue) => ({
      field: String(issue.path[0] ?? ''),
      message: issue.message,
    })),
  }
}

/** Validate a catalog's own field schema definition. Returns human-readable error messages. */
export function validateFieldSchema(fieldSchema: unknown): string[] {
  if (fieldSchema === undefined || fieldSchema === null) return []
  if (!Array.isArray(fieldSchema)) return ['Field schema must be a list']
  const errors: string[] = []
  const seen = new Set<string>()
  fieldSchema.forEach((raw, index) => {
    const def = (isPlainObject(raw) ? raw : {}) as Partial<CatalogFieldDef>
    const where = `Field #${index + 1}${def.name ? ` (${def.name})` : ''}`
    const name = typeof def.name === 'string' ? def.name : ''
    if (!FIELD_NAME_RE.test(name)) {
      errors.push(`${where}: name must start with a lowercase letter and contain only letters, digits or _`)
    } else if ((RESERVED_FIELD_NAMES as readonly string[]).includes(name)) {
      errors.push(`${where}: name "${name}" is reserved`)
    } else if (seen.has(name)) {
      errors.push(`${where}: duplicate name "${name}"`)
    }
    if (name) seen.add(name)
    if (!def.type || !(CATALOG_FIELD_TYPES as readonly string[]).includes(def.type)) {
      errors.push(`${where}: unknown type "${String(def.type)}"`)
    }
    if (def.type === 'select') {
      const options = Array.isArray(def.options) ? def.options : []
      if (options.length === 0) errors.push(`${where}: select fields need at least one option`)
      const values = new Set<string>()
      for (const option of options) {
        const value = isPlainObject(option) ? option.value : undefined
        if (typeof value !== 'string' || !value.trim()) {
          errors.push(`${where}: every option needs a value`)
        } else if (values.has(value)) {
          errors.push(`${where}: duplicate option value "${value}"`)
        } else values.add(value)
      }
    }
  })
  return errors
}

/** Validate that every term is defined in the catalog taxonomy. Returns the unknown terms. */
export function unknownTaxonomyTerms(terms: unknown, taxonomy: { value: string }[] | null | undefined): string[] {
  if (!Array.isArray(terms)) return []
  const allowed = new Set((taxonomy ?? []).map((t) => t.value))
  return terms.filter((t): t is string => typeof t === 'string' && !allowed.has(t))
}
