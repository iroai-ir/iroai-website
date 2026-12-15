import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionAfterLoginHook,
  CollectionSlug,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

export const AUDIT_ACTIONS = [
  'create',
  'update',
  'delete',
  'publish',
  'unpublish',
  'role_change',
  'schema_change',
  'login',
] as const
export type AuditAction = (typeof AUDIT_ACTIONS)[number]

type Doc = Record<string, unknown> & { id?: number | string; _status?: string }

/** Never diffed (secrets / bookkeeping). */
const IGNORED_FIELDS = new Set([
  'id',
  'createdAt',
  'updatedAt',
  'hash',
  'salt',
  'password',
  'resetPasswordToken',
  'resetPasswordExpiration',
  'loginAttempts',
  'lockUntil',
  'sessions',
  'apiKey',
  'apiKeyIndex',
  'sizes',
])
/** Large bodies: only record that they changed. */
const BODY_FIELDS = new Set(['bodyMdx', 'blocks', 'customCss', 'body'])
const MAX_INLINE = 300

const SCHEMA_FIELDS = ['fieldSchema', 'taxonomy']

export type AuditDiff = Record<string, { from?: unknown; to?: unknown; changed?: true }>

function stable(value: unknown): string {
  return JSON.stringify(value ?? null, (_key, v) => {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      return Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b)))
    }
    return v
  })
}

function normalizeRelation(value: unknown): unknown {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'id' in value && 'createdAt' in value) {
    return (value as { id: unknown }).id
  }
  return value
}

/** Shallow diff of top-level fields. Large or body fields are recorded as `{ changed: true }`. */
export function shallowDiff(before: Doc | undefined | null, after: Doc | undefined | null): AuditDiff {
  const diff: AuditDiff = {}
  const keys = new Set([...Object.keys(before ?? {}), ...Object.keys(after ?? {})])
  for (const key of keys) {
    if (IGNORED_FIELDS.has(key)) continue
    const from = normalizeRelation(before?.[key])
    const to = normalizeRelation(after?.[key])
    const a = stable(from)
    const b = stable(to)
    if (a === b) continue
    if (BODY_FIELDS.has(key) || a.length > MAX_INLINE || b.length > MAX_INLINE) diff[key] = { changed: true }
    else diff[key] = { from: from ?? null, to: to ?? null }
  }
  return diff
}

function docLabel(doc: Doc | undefined): string {
  const candidate = doc?.title ?? doc?.name ?? doc?.email ?? doc?.key ?? doc?.from ?? doc?.filename
  if (typeof candidate === 'string' && candidate) return ` "${candidate.slice(0, 80)}"`
  return ''
}

export interface AuditEntry {
  action: AuditAction
  resource: string
  resourceId?: number | string | null
  summary: string
  diff?: unknown
  /** Do not reference the actor row (e.g. a user deleting their own account). */
  omitActor?: boolean
}

/** Writes an audit row. Uses the caller's request transaction when mutating `users` (including
 * login) so foreign-key checks on `actor_id` never deadlock against the open user row lock; other
 * resources write outside the caller's transaction so logging errors never abort content writes. */
export async function writeAudit(req: PayloadRequest, entry: AuditEntry): Promise<void> {
  if (req.context?.skipAudit) return
  const user = req.user as { id?: number | string; email?: string; collection?: string } | null | undefined
  const isUser = user?.collection === 'users'
  const shareTx = entry.resource === 'users' && req.transactionID !== undefined
  const auditReq = shareTx
    ? ({ ...req, context: { ...req.context, skipAudit: true, disableRevalidate: true } } as PayloadRequest)
    : undefined
  try {
    await req.payload.create({
      collection: 'audit-logs',
      ...(auditReq ? { req: auditReq } : {}),
      overrideAccess: true,
      depth: 0,
      context: { skipAudit: true, disableRevalidate: true },
      data: {
        actor: isUser && !entry.omitActor ? (user?.id as number) : null,
        actorEmail: isUser ? (user?.email ?? null) : null,
        action: entry.action,
        resource: entry.resource,
        resourceId: entry.resourceId == null ? null : String(entry.resourceId),
        summary: entry.summary.slice(0, 500),
        diff: (entry.diff ?? null) as never,
      },
    })
  } catch (error) {
    req.payload.logger.error({ msg: `Audit log write failed for ${entry.resource}`, err: error })
  }
}

/** Status of the stored (main) document, which distinguishes an unpublish from a draft saved on
 * top of a published document. */
export async function storedStatus(
  req: PayloadRequest,
  collection: string,
  id: number | string | undefined,
): Promise<string | undefined> {
  if (id === undefined) return undefined
  const row = (await req.payload.db.findOne({
    collection: collection as CollectionSlug,
    where: { id: { equals: id } },
    req,
  })) as Doc | null
  return row?._status
}

export function resolveCollectionAction(args: {
  resource: string
  operation: 'create' | 'update'
  doc: Doc
  previousDoc?: Doc
  stored?: string
}): AuditAction {
  const { resource, operation, doc, previousDoc, stored } = args
  if (operation === 'create') return 'create'
  if (resource === 'users' && previousDoc && previousDoc.role !== doc.role) return 'role_change'
  if (
    resource === 'catalogs' &&
    SCHEMA_FIELDS.some((f) => stable(previousDoc?.[f]) !== stable(doc[f]))
  ) {
    return 'schema_change'
  }
  if (doc._status === 'published' && previousDoc?._status !== 'published') return 'publish'
  if (previousDoc?._status === 'published' && doc._status === 'draft' && stored === 'draft') return 'unpublish'
  return 'update'
}

function summarize(action: AuditAction, resource: string, doc: Doc, previousDoc: Doc | undefined, diff: AuditDiff) {
  const target = `${resource} #${doc.id ?? '?'}${docLabel(doc)}`
  const changed = Object.keys(diff).filter((k) => k !== '_status')
  const fields = changed.length ? ` (${changed.slice(0, 8).join(', ')}${changed.length > 8 ? ', ...' : ''})` : ''
  switch (action) {
    case 'role_change':
      return `Role of ${target} changed from ${String(previousDoc?.role)} to ${String(doc.role)}`
    case 'schema_change':
      return `Schema of ${target} changed${fields}`
    case 'publish':
      return `Published ${target}`
    case 'unpublish':
      return `Unpublished ${target}`
    case 'create':
      return `Created ${target}${doc._status === 'published' ? ' (published)' : ''}`
    default:
      return `Updated ${target}${doc._status === 'draft' && previousDoc?._status === 'published' ? ' (draft)' : ''}${fields}`
  }
}

/** Audit trail hooks for a collection. */
export function auditTrail(resource: string): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: async ({ doc, previousDoc, operation, req, collection }) => {
      if (req.context?.skipAudit) return doc
      try {
        const prev = operation === 'update' ? (previousDoc as Doc) : undefined
        const versioned = !!collection.versions?.drafts
        const stored =
          versioned && prev?._status === 'published' && doc._status === 'draft'
            ? await storedStatus(req, collection.slug, doc.id)
            : undefined
        const diff = shallowDiff(prev, doc)
        if (operation === 'update' && Object.keys(diff).length === 0) return doc
        const action = resolveCollectionAction({ resource, operation, doc, previousDoc: prev, stored })
        await writeAudit(req, {
          action,
          resource,
          resourceId: doc.id,
          summary: summarize(action, resource, doc, prev, diff),
          diff: operation === 'create' ? null : diff,
        })
      } catch (error) {
        req.payload.logger.error({ msg: `Audit failed for ${resource}`, err: error })
      }
      return doc
    },
    afterDelete: async ({ doc, id, req }) => {
      const selfDelete = resource === 'users' && String((req.user as Doc | null)?.id) === String(id)
      await writeAudit(req, {
        action: 'delete',
        resource,
        omitActor: selfDelete,
        resourceId: id,
        summary: `Deleted ${resource} #${id}${docLabel(doc as Doc)}`,
      })
      return doc
    },
  }
}

/** Audit trail hook for a global. */
export function auditGlobal(resource: string): GlobalAfterChangeHook {
  return async ({ doc, previousDoc, req }) => {
    try {
      const diff = shallowDiff(previousDoc as Doc, doc as Doc)
      if (Object.keys(diff).length === 0) return doc
      const changed = Object.keys(diff)
      await writeAudit(req, {
        action: 'update',
        resource,
        summary: `Updated ${resource} (${changed.slice(0, 8).join(', ')})`,
        diff,
      })
    } catch (error) {
      req.payload.logger.error({ msg: `Audit failed for ${resource}`, err: error })
    }
    return doc
  }
}

export const auditLogin: CollectionAfterLoginHook = async ({ req, user }) => {
  const u = user as Doc
  await writeAudit({ ...req, user: { ...u, collection: 'users' } } as PayloadRequest, {
    action: 'login',
    resource: 'users',
    resourceId: u.id,
    summary: `Login ${String(u.email ?? u.id)}`,
  })
  return user
}
