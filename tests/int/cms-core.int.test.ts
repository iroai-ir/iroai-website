import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'

let payload: Payload
const suffix = `${Date.now()}`
const createdUserIds: number[] = []
const createdCatalogIds: number[] = []
const createdEntryIds: number[] = []
const createdPageIds: number[] = []

async function makeUser(role: 'super_admin' | 'editor' | 'committee_member' | 'asset_manager', tag: string) {
  const user = await payload.create({
    collection: 'users',
    overrideAccess: true,
    context: { skipAudit: true, disableRevalidate: true },
    data: {
      email: `int-${tag}-${suffix}@test.local`,
      password: 'TestPassword123!',
      name: `Test ${role}`,
      role,
    },
  })
  createdUserIds.push(user.id)
  return { ...user, collection: 'users' as const }
}

describe('cms-core dynamic catalogs, validation, RBAC, and audit logs', () => {
  let superAdmin: Awaited<ReturnType<typeof makeUser>>
  let editor: Awaited<ReturnType<typeof makeUser>>
  let committeeMember: Awaited<ReturnType<typeof makeUser>>
  let assetManager: Awaited<ReturnType<typeof makeUser>>

  beforeAll(async () => {
    payload = await getPayload({ config })
    superAdmin = await makeUser('super_admin', 'sa')
    editor = await makeUser('editor', 'ed')
    committeeMember = await makeUser('committee_member', 'cm')
    assetManager = await makeUser('asset_manager', 'am')
  })

  afterAll(async () => {
    for (const id of createdEntryIds.reverse()) {
      await payload.delete({ collection: 'entries', id, overrideAccess: true, context: { skipAudit: true, disableRevalidate: true } }).catch(() => {})
    }
    for (const id of createdPageIds.reverse()) {
      await payload.delete({ collection: 'pages', id, overrideAccess: true, context: { skipAudit: true, disableRevalidate: true } }).catch(() => {})
    }
    for (const id of createdCatalogIds.reverse()) {
      await payload.delete({ collection: 'catalogs', id, overrideAccess: true, context: { skipAudit: true, disableRevalidate: true } }).catch(() => {})
    }
    for (const id of createdUserIds.reverse()) {
      await payload.delete({ collection: 'users', id, overrideAccess: true, context: { skipAudit: true, disableRevalidate: true } }).catch(() => {})
    }
    await payload.destroy()
  })

  it('validates dynamic fieldSchema, entry metadata, taxonomy, slug uniqueness, and delete guard', async () => {
    const sciCatalog = await payload.create({
      collection: 'catalogs',
      user: superAdmin,
      overrideAccess: false,
      locale: 'en',
      context: { disableRevalidate: true },
      data: {
        key: `workshops_${suffix}`,
        slug: `workshops-${suffix}`,
        title: 'Workshops',
        listLayout: 'cards',
        enableDetailPage: true,
        enableSiblingNav: false,
        committeeEditable: true,
        fieldSchema: [
          { name: 'year', label: 'Year', type: 'number', required: true, filterable: true, sortable: true, showInListCard: true },
          {
            name: 'level',
            label: 'Level',
            type: 'select',
            required: false,
            options: [
              { value: 'intro', label: 'Intro' },
              { value: 'advanced', label: 'Advanced' },
            ],
          },
        ],
        taxonomy: [{ value: 'ml', label: 'ML' }],
      },
    })
    createdCatalogIds.push(sciCatalog.id)

    const nonSciCatalog = await payload.create({
      collection: 'catalogs',
      user: superAdmin,
      overrideAccess: false,
      locale: 'en',
      context: { disableRevalidate: true },
      data: {
        key: `memos_${suffix}`,
        slug: `memos-${suffix}`,
        title: 'Memos',
        listLayout: 'list',
        committeeEditable: false,
        fieldSchema: [],
        taxonomy: [],
      },
    })
    createdCatalogIds.push(nonSciCatalog.id)

    // Missing required metadata throws ValidationError
    await expect(
      payload.create({
        collection: 'entries',
        user: editor,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: {
          catalog: sciCatalog.id,
          title: 'Invalid Entry',
          slug: `bad-meta-${suffix}`,
          metadata: { level: 'intro' },
        },
      }),
    ).rejects.toThrow()

    // Unknown taxonomy term throws ValidationError
    await expect(
      payload.create({
        collection: 'entries',
        user: editor,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: {
          catalog: sciCatalog.id,
          title: 'Bad Taxonomy',
          slug: `bad-tax-${suffix}`,
          metadata: { year: 2026 },
          taxonomyTerms: ['unknown_term'],
        },
      }),
    ).rejects.toThrow()

    // Valid draft creation
    const entry = await payload.create({
      collection: 'entries',
      user: committeeMember,
      overrideAccess: false,
      locale: 'en',
      draft: true,
      context: { disableRevalidate: true },
      data: {
        catalog: sciCatalog.id,
        title: 'Workshop 1',
        slug: `ws-1-${suffix}`,
        metadata: { year: 2026, level: 'intro' },
        taxonomyTerms: ['ml'],
        workflowStatus: 'review',
        _status: 'draft',
      },
    })
    createdEntryIds.push(entry.id)
    expect(entry.workflowStatus).toBe('review')

    // Duplicate slug within same catalog + locale rejected
    await expect(
      payload.create({
        collection: 'entries',
        user: editor,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: {
          catalog: sciCatalog.id,
          title: 'Duplicate Slug',
          slug: `ws-1-${suffix}`,
          metadata: { year: 2026 },
        },
      }),
    ).rejects.toThrow()

    // Deleting non-empty catalog rejected
    await expect(
      payload.delete({
        collection: 'catalogs',
        id: sciCatalog.id,
        user: superAdmin,
        overrideAccess: false,
        context: { disableRevalidate: true },
      }),
    ).rejects.toThrow()
  })

  it('enforces RBAC across all 4 roles and anonymous readers', async () => {
    const sciCatalog = createdCatalogIds[0]!
    const nonSciCatalog = createdCatalogIds[1]!
    const draftEntryId = createdEntryIds[0]!

    // committee_member cannot author in non-scientific catalog
    await expect(
      payload.create({
        collection: 'entries',
        user: committeeMember,
        overrideAccess: false,
        locale: 'en',
        draft: true,
        context: { disableRevalidate: true },
        data: {
          catalog: nonSciCatalog,
          title: 'Unauthorized Memo',
          slug: `unauth-memo-${suffix}`,
          metadata: {},
          _status: 'draft',
        },
      }),
    ).rejects.toThrow()

    // committee_member cannot publish
    await expect(
      payload.update({
        collection: 'entries',
        id: draftEntryId,
        user: committeeMember,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: {
          _status: 'published',
        },
      }),
    ).rejects.toThrow()

    // editor CAN publish the entry
    const published = await payload.update({
      collection: 'entries',
      id: draftEntryId,
      user: editor,
      overrideAccess: false,
      locale: 'en',
      context: { disableRevalidate: true },
      data: {
        _status: 'published',
      },
    })
    expect(published.workflowStatus).toBe('published')

    // Anonymous cannot read draft-only page, can read published entry
    const draftPage = await payload.create({
      collection: 'pages',
      user: editor,
      overrideAccess: false,
      locale: 'en',
      draft: true,
      context: { disableRevalidate: true },
      data: {
        title: 'Draft Only',
        slug: `draft-page-${suffix}`,
        blocks: [],
        _status: 'draft',
      },
    })
    createdPageIds.push(draftPage.id)

    const anonPages = await payload.find({
      collection: 'pages',
      where: { id: { equals: draftPage.id } },
      overrideAccess: false,
    })
    expect(anonPages.docs).toHaveLength(0)

    const anonEntries = await payload.find({
      collection: 'entries',
      where: { id: { equals: draftEntryId } },
      overrideAccess: false,
    })
    expect(anonEntries.docs).toHaveLength(1)

    // editor cannot mutate catalogs, users, or read audit logs
    await expect(
      payload.update({
        collection: 'catalogs',
        id: sciCatalog,
        user: editor,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: { title: 'Blocked' },
      }),
    ).rejects.toThrow()

    await expect(
      payload.find({
        collection: 'audit-logs',
        user: editor,
        overrideAccess: false,
      }),
    ).rejects.toThrow()

    // asset_manager cannot write pages or entries
    await expect(
      payload.create({
        collection: 'pages',
        user: assetManager,
        overrideAccess: false,
        locale: 'en',
        context: { disableRevalidate: true },
        data: { title: 'Nope', slug: `am-nope-${suffix}`, blocks: [] },
      }),
    ).rejects.toThrow()

    // Anonymous cannot read users
    await expect(
      payload.find({
        collection: 'users',
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  it('writes immutable audit logs that even super_admin cannot update or delete', async () => {
    const logs = await payload.find({
      collection: 'audit-logs',
      user: superAdmin,
      overrideAccess: false,
      limit: 10,
      sort: '-createdAt',
    })
    expect(logs.docs.length).toBeGreaterThan(0)
    const sampleLog = logs.docs[0]!

    await expect(
      payload.update({
        collection: 'audit-logs',
        id: sampleLog.id,
        user: superAdmin,
        overrideAccess: false,
        data: { summary: 'Tampered' },
      }),
    ).rejects.toThrow()

    await expect(
      payload.delete({
        collection: 'audit-logs',
        id: sampleLog.id,
        user: superAdmin,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })
})
