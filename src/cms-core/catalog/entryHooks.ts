import {
  Forbidden,
  ValidationError,
  type CollectionAfterChangeHook,
  type CollectionBeforeChangeHook,
  type PayloadRequest,
  type ValidationFieldError,
} from 'payload'
import { storedStatus } from '../hooks/auditTrail'
import { reqCan } from '../access/roles'
import { loadCatalog, relationId, type CatalogRecord } from './load'
import { formatMetadataErrors } from './errors'
import { unknownTaxonomyTerms, validateMetadata } from './validator'

type EntryData = Record<string, unknown> & {
  catalog?: unknown
  metadata?: unknown
  taxonomyTerms?: unknown
  slug?: unknown
  _status?: string
  workflowStatus?: string
  publishedAt?: string | null
}

/** Throws Forbidden when the user may not author entries in this catalog or attempts to publish
 * without permission. Create access cannot use Where constraints, so this is enforced here. */
export function assertEntryWriteAllowed(
  req: PayloadRequest,
  catalog: CatalogRecord | null,
  data: EntryData,
  originalDoc: EntryData | undefined,
): void {
  if (!req.user) return
  if (!reqCan(req, 'entries.write')) {
    if (!reqCan(req, 'entries.writeScientific') || !catalog?.committeeEditable) throw new Forbidden(req.t)
  }
  if (!reqCan(req, 'entries.publish')) {
    const publishing = data._status === 'published'
    const settingPublished =
      data.workflowStatus === 'published' && originalDoc?.workflowStatus !== 'published'
    if (publishing || settingPublished) throw new Forbidden(req.t)
  }
}

async function slugConflicts(
  req: PayloadRequest,
  catalogId: number | string,
  slug: string,
  locale: string | undefined,
  selfId: number | string | undefined,
): Promise<boolean> {
  const result = await req.payload.find({
    collection: 'entries',
    where: {
      and: [
        { catalog: { equals: catalogId } },
        { slug: { equals: slug } },
        ...(selfId !== undefined ? [{ id: { not_equals: selfId } }] : []),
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
  return result.docs.length > 0
}

export const entryBeforeChange: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  const entry = data as EntryData
  const original = originalDoc as EntryData | undefined
  const catalogId = relationId(entry.catalog ?? original?.catalog)
  const catalog = await loadCatalog(req, catalogId)
  const errors: ValidationFieldError[] = []

  if (!req.context?.skipEntryAccessCheck) assertEntryWriteAllowed(req, catalog, entry, original)

  if (!catalog) {
    errors.push({ path: 'catalog', message: 'A valid catalog is required.' })
    throw new ValidationError({ collection: 'entries', errors, req }, req.t)
  }

  const catalogChanged = operation === 'update' && relationId(original?.catalog) !== relationId(catalog.id)
  const checkAll = operation === 'create' || catalogChanged

  if (checkAll || 'metadata' in entry) {
    const input = 'metadata' in entry ? entry.metadata : original?.metadata
    const result = validateMetadata(catalog.fieldSchema ?? [], input)
    if (result.success) entry.metadata = result.data
    else errors.push({ path: 'metadata', message: formatMetadataErrors(result.errors) })
  }

  if (checkAll || 'taxonomyTerms' in entry) {
    const terms = 'taxonomyTerms' in entry ? entry.taxonomyTerms : original?.taxonomyTerms
    const unknown = unknownTaxonomyTerms(terms, catalog.taxonomy)
    if (unknown.length) {
      errors.push({ path: 'taxonomyTerms', message: `Unknown taxonomy terms: ${unknown.join(', ')}` })
    }
  }

  const slug = entry.slug
  if (slug !== undefined && slug !== null && slug !== '') {
    const perLocale: [string | undefined, unknown][] =
      typeof slug === 'object' ? Object.entries(slug as Record<string, unknown>) : [[req.locale ?? undefined, slug]]
    for (const [locale, value] of perLocale) {
      if (typeof value !== 'string' || !value) continue
      if (await slugConflicts(req, catalog.id, value, locale, original?.id as number | string | undefined)) {
        errors.push({ path: 'slug', message: `The slug "${value}" is already used in this catalog.` })
      }
    }
  }

  if (errors.length) throw new ValidationError({ collection: 'entries', errors, req }, req.t)

  // Workflow status mirrors the Payload publication status.
  if (entry._status === 'published') {
    entry.workflowStatus = 'published'
    if (!entry.publishedAt && !original?.publishedAt) entry.publishedAt = new Date().toISOString()
  } else if (entry._status === 'draft') {
    const current = entry.workflowStatus ?? original?.workflowStatus
    entry.workflowStatus = current === 'review' ? 'review' : 'draft'
  }
  return entry
}

/** Committee members may save drafts over published entries but never unpublish them. The check
 * runs after the write so the stored status can be inspected; throwing rolls the transaction back. */
export const entryGuardUnpublish: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update' || !req.user || reqCan(req, 'entries.publish')) return doc
  if (previousDoc?._status === 'published' && doc._status === 'draft') {
    if ((await storedStatus(req, 'entries', doc.id)) === 'draft') throw new Forbidden(req.t)
  }
  return doc
}
