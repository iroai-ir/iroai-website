import type { Payload } from 'payload'
import type { AssetRef } from '../../../src/contracts/asset'

export interface SeedContext {
  payload: Payload
  log: (message: string) => void
  /** Brand/seed files by filename. */
  assets: Map<string, AssetRef>
  /** Catalog ids by key. */
  catalogs: Map<string, number | string>
  /** Page ids by `fa` slug. */
  pages: Map<string, number | string>
  /** Entry ids by `<catalogKey>/<fa slug>`. */
  entries: Map<string, number | string>
  counts: Record<string, { created: number; updated: number }>
}

export function createContext(payload: Payload, log: (m: string) => void = () => {}): SeedContext {
  return {
    payload,
    log,
    assets: new Map(),
    catalogs: new Map(),
    pages: new Map(),
    entries: new Map(),
    counts: {},
  }
}

export function tally(ctx: SeedContext, bucket: string, created: boolean): void {
  const c = (ctx.counts[bucket] ??= { created: 0, updated: 0 })
  if (created) c.created++
  else c.updated++
}

export function assetRef(ctx: SeedContext, filename: string): AssetRef {
  const ref = ctx.assets.get(filename)
  if (!ref) throw new Error(`Seed asset not uploaded: ${filename}`)
  return ref
}

export function optionalAsset(ctx: SeedContext, filename: string): AssetRef | undefined {
  return ctx.assets.get(filename)
}

export function catalogId(ctx: SeedContext, key: string): number | string {
  const id = ctx.catalogs.get(key)
  if (id == null) throw new Error(`Seed catalog missing: ${key}`)
  return id
}

export function pageId(ctx: SeedContext, faSlug: string): number | string {
  const id = ctx.pages.get(faSlug)
  if (id == null) throw new Error(`Seed page missing: ${faSlug}`)
  return id
}
