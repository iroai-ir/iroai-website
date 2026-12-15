import type { CollectionSlug, GlobalSlug, Payload, Where } from 'payload'
import { injectRowIds, resolveLocale } from './l10n'

export const SEED_CONTEXT = { disableRevalidate: true, seed: true } as const

type AnyDoc = Record<string, unknown> & { id: number | string }

export interface UpsertOptions {
  /** Collection has versions/drafts: publish both locales. */
  publish?: boolean
}

/**
 * Bilingual idempotent upsert. Writes the `fa` resolution first (create or update), then updates
 * the `en` resolution reusing the array/block row ids returned by the `fa` write so that localized
 * values inside rows stay attached to the same rows.
 */
export async function upsertBilingual(
  payload: Payload,
  collection: CollectionSlug,
  where: Where,
  data: unknown,
  options: UpsertOptions = {},
): Promise<{ doc: AnyDoc; created: boolean }> {
  const status = options.publish ? { _status: 'published' } : {}
  const existing = await payload.find({
    collection,
    where,
    locale: 'fa',
    depth: 0,
    limit: 1,
    draft: options.publish ? true : undefined,
    overrideAccess: true,
    pagination: false,
    context: SEED_CONTEXT,
  })
  const prev = existing.docs[0] as unknown as AnyDoc | undefined
  const fa = { ...(resolveLocale(data, 'fa') as Record<string, unknown>), ...status }

  let faDoc: AnyDoc
  if (prev) {
    faDoc = (await payload.update({
      collection,
      id: prev.id,
      locale: 'fa',
      depth: 0,
      data: injectRowIds(fa, prev) as never,
      draft: false,
      overrideAccess: true,
      context: SEED_CONTEXT,
    })) as unknown as AnyDoc
  } else {
    faDoc = (await payload.create({
      collection,
      locale: 'fa',
      depth: 0,
      data: fa as never,
      draft: false,
      overrideAccess: true,
      context: SEED_CONTEXT,
    })) as unknown as AnyDoc
  }

  const en = { ...(resolveLocale(data, 'en') as Record<string, unknown>), ...status }
  const enDoc = (await payload.update({
    collection,
    id: faDoc.id,
    locale: 'en',
    depth: 0,
    data: injectRowIds(en, faDoc) as never,
    draft: false,
    overrideAccess: true,
    context: SEED_CONTEXT,
  })) as unknown as AnyDoc

  return { doc: enDoc, created: !prev }
}

/** Bilingual global update (fa first, then en with the fa row ids). */
export async function upsertGlobalBilingual(
  payload: Payload,
  slug: GlobalSlug,
  data: unknown,
): Promise<Record<string, unknown>> {
  const prev = (await payload.findGlobal({
    slug,
    locale: 'fa',
    depth: 0,
    overrideAccess: true,
    context: SEED_CONTEXT,
  })) as unknown as Record<string, unknown>
  const fa = resolveLocale(data, 'fa') as Record<string, unknown>
  const faDoc = (await payload.updateGlobal({
    slug,
    locale: 'fa',
    depth: 0,
    data: injectRowIds(fa, prev) as never,
    overrideAccess: true,
    context: SEED_CONTEXT,
  })) as unknown as Record<string, unknown>
  const en = resolveLocale(data, 'en') as Record<string, unknown>
  return (await payload.updateGlobal({
    slug,
    locale: 'en',
    depth: 0,
    data: injectRowIds(en, faDoc) as never,
    overrideAccess: true,
    context: SEED_CONTEXT,
  })) as unknown as Record<string, unknown>
}
