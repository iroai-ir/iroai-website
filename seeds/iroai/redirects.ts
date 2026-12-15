import { type SeedContext, tally } from './lib/context'
import { SEED_CONTEXT } from './lib/upsert'

interface RedirectSeed {
  from: string
  to: string
  statusCode: '301' | '302'
  enabled: boolean
}

const REDIRECTS: RedirectSeed[] = [
  { from: '/old-resources', to: '/fa/manabe', statusCode: '301', enabled: true },
  { from: '/resources-legacy', to: '/fa/manabe', statusCode: '302', enabled: true },
  { from: '/archive', to: '/fa/soalat', statusCode: '301', enabled: true },
  { from: '/en/archive', to: '/en/problems', statusCode: '301', enabled: true },
  { from: '/rules', to: '/fa/darbareh', statusCode: '301', enabled: true },
]

export async function seedRedirects(ctx: SeedContext): Promise<void> {
  const { payload } = ctx
  for (const rule of REDIRECTS) {
    const existing = await payload.find({
      collection: 'redirects',
      where: { from: { equals: rule.from } },
      depth: 0,
      limit: 1,
      overrideAccess: true,
      pagination: false,
      context: SEED_CONTEXT,
    })
    const prev = existing.docs[0]
    if (prev) {
      await payload.update({
        collection: 'redirects',
        id: prev.id,
        data: rule,
        overrideAccess: true,
        context: SEED_CONTEXT,
      })
      tally(ctx, 'redirects', false)
    } else {
      await payload.create({
        collection: 'redirects',
        data: rule,
        overrideAccess: true,
        context: SEED_CONTEXT,
      })
      tally(ctx, 'redirects', true)
    }
  }
}
