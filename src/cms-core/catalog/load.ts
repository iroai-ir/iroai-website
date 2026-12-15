import type { PayloadRequest } from 'payload'
import type { CatalogFieldDef, CatalogTaxonomyTerm } from '@/contracts/catalog'

export interface CatalogRecord {
  id: number | string
  key: string
  committeeEditable?: boolean | null
  fieldSchema?: CatalogFieldDef[] | null
  taxonomy?: CatalogTaxonomyTerm[] | null
}

export function relationId(value: unknown): number | string | undefined {
  if (typeof value === 'number' || typeof value === 'string') return value === '' ? undefined : value
  if (value && typeof value === 'object' && 'id' in value) return (value as { id: number | string }).id
  if (value && typeof value === 'object' && 'value' in value) return relationId((value as { value: unknown }).value)
  return undefined
}

/** Load a catalog (depth 0, access bypassed) inside the caller's transaction. */
export async function loadCatalog(req: PayloadRequest, id: number | string | undefined): Promise<CatalogRecord | null> {
  if (id === undefined) return null
  const cache = ((req.context as Record<string, unknown>).catalogCache ??= new Map()) as Map<string, CatalogRecord | null>
  const cacheKey = `${String(id)}:${req.locale ?? ''}`
  if (cache.has(cacheKey)) return cache.get(cacheKey) ?? null
  try {
    const doc = (await req.payload.findByID({
      collection: 'catalogs',
      id,
      depth: 0,
      overrideAccess: true,
      req,
      disableErrors: true,
    })) as unknown as CatalogRecord | null
    cache.set(cacheKey, doc ?? null)
    return doc ?? null
  } catch {
    return null
  }
}

/** IDs of catalogs that committee members may author in. */
export async function committeeCatalogIds(req: PayloadRequest): Promise<(number | string)[]> {
  const result = await req.payload.find({
    collection: 'catalogs',
    where: { committeeEditable: { equals: true } },
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: true,
    select: {},
    req,
  })
  return result.docs.map((d) => d.id)
}
