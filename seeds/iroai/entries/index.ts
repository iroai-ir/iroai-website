import { catalogId, type SeedContext, tally } from '../lib/context'
import { resolveLocale } from '../lib/l10n'
import { upsertBilingual } from '../lib/upsert'
import { committeeEntries } from './committee'
import { editionEntries } from './editions'
import { honorEntries } from './honors'
import { newsEntries } from './news'
import { problemEntries } from './problems'
import { resourceEntries } from './resources'
import type { EntrySeed } from './types'

export async function seedEntries(ctx: SeedContext): Promise<void> {
  const all: EntrySeed[] = [
    ...newsEntries(ctx),
    ...problemEntries(ctx),
    ...resourceEntries(),
    ...editionEntries(ctx),
    ...honorEntries(),
    ...committeeEntries(),
  ]

  for (const item of all) {
    const catId = catalogId(ctx, item.catalog)
    const faSlug = resolveLocale(item.slug, 'fa')
    const data = {
      catalog: catId,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      bodyMdx: item.bodyMdx,
      metadata: item.metadata,
      taxonomyTerms: item.taxonomyTerms ?? [],
      sortOrder: item.sortOrder ?? null,
      featured: item.featured ?? false,
      publishedAt: item.publishedAt ?? '2026-09-01T08:00:00.000Z',
      workflowStatus: 'published',
      coverAsset: item.coverAsset ?? null,
      seo: item.seo,
    }
    try {
      const { doc, created } = await upsertBilingual(
        ctx.payload,
        'entries' as never,
        { and: [{ catalog: { equals: catId } }, { slug: { equals: faSlug } }] },
        data,
        { publish: true },
      )
      ctx.entries.set(`${item.catalog}/${faSlug}`, doc.id)
      tally(ctx, `entries:${item.catalog}`, created)
    } catch (error) {
      const details = (error as { data?: unknown }).data
      ctx.log(`Entry upsert failed (${item.catalog}/${faSlug}): ${JSON.stringify(details ?? (error as Error).message)}`)
      throw error
    }
  }
}
