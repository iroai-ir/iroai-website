import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import { seedIroai } from '../../seeds/iroai'

let payload: Payload

describe('IrOAI bilingual seed idempotency', () => {
  beforeAll(async () => {
    payload = await getPayload({ config })
  })

  afterAll(async () => {
    await payload.destroy()
  })

  it('seeds all IrOAI catalogs, pages, 25 migrated PDFs, assets, theme, and stays idempotent on rerun', async () => {
    await seedIroai(payload, () => {})
    const second = await seedIroai(payload, () => {})

    for (const [bucket, count] of Object.entries(second.counts)) {
      expect(count.created, `${bucket} should not create duplicates on rerun`).toBe(0)
    }

    const [catalogs, pages, resources, theme, nav] = await Promise.all([
      payload.find({ collection: 'catalogs', limit: 50, overrideAccess: true, pagination: false }),
      payload.find({ collection: 'pages', limit: 50, overrideAccess: true, pagination: false }),
      payload.find({
        collection: 'entries',
        where: { taxonomyTerms: { in: ['committee_notes'] } },
        limit: 100,
        overrideAccess: true,
        pagination: false,
      }),
      payload.findGlobal({ slug: 'theme-config', overrideAccess: true }),
      payload.findGlobal({ slug: 'navigation', locale: 'en', overrideAccess: true }),
    ])

    expect(catalogs.docs).toHaveLength(6)
    expect(pages.docs).toHaveLength(7)
    expect(pages.docs.filter((p) => p.isHome)).toHaveLength(1)
    expect(resources.docs).toHaveLength(25)
    expect(theme.radiusPreset).toBe('balanced')
    expect((nav.header ?? []).length).toBe(5)
    expect((nav.footerColumns ?? []).length).toBe(3)
  })
})
