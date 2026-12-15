import type { PayloadRequest } from 'payload'

/** Pages and catalogs share the `/<locale>/<slug>` namespace. Returns true when another page or
 * catalog already uses `slug` in `locale`. */
export async function topLevelSlugTaken(
  req: PayloadRequest,
  slug: string,
  locale: string | undefined,
  self: { collection: 'pages' | 'catalogs'; id?: number | string },
): Promise<boolean> {
  for (const collection of ['pages', 'catalogs'] as const) {
    const result = await req.payload.find({
      collection,
      where: {
        and: [
          { slug: { equals: slug } },
          ...(collection === self.collection && self.id !== undefined ? [{ id: { not_equals: self.id } }] : []),
        ],
      },
      locale: (locale as 'fa' | 'en') ?? undefined,
      depth: 0,
      limit: 1,
      pagination: false,
      overrideAccess: true,
      select: {},
      req,
    })
    if (result.docs.length) return true
  }
  return false
}

/** Iterate the slug value per locale (`locale: 'all'` writes pass an object). */
export function slugsByLocale(slug: unknown, fallbackLocale: string | undefined): [string | undefined, string][] {
  if (typeof slug === 'string') return slug ? [[fallbackLocale, slug]] : []
  if (slug && typeof slug === 'object') {
    return Object.entries(slug as Record<string, unknown>).filter(
      (pair): pair is [string, string] => typeof pair[1] === 'string' && pair[1] !== '',
    )
  }
  return []
}
