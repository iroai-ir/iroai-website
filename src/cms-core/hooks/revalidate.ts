import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

type Doc = Record<string, unknown> & { id?: number | string; _status?: string }

/** Invalidate Next cache tags. No-op when `req.context.disableRevalidate` is set; errors (e.g.
 * outside a Next request context such as `payload run`) are swallowed. */
export function revalidateTags(req: Pick<PayloadRequest, 'context' | 'payload'> | undefined, tags: string[]): void {
  if (req?.context?.disableRevalidate) return
  for (const tag of new Set(tags)) {
    try {
      revalidateTag(tag, { expire: 0 })
    } catch (error) {
      req?.payload?.logger.debug({ msg: `revalidateTag skipped: ${tag}`, err: error })
    }
  }
}

/** Pure draft saves that never touched a published document do not affect the public site. */
function isInvisibleDraft(doc: Doc | undefined, previousDoc: Doc | undefined): boolean {
  return doc?._status === 'draft' && previousDoc?._status !== 'published'
}

type TagResolver = (args: { doc: Doc; previousDoc?: Doc; req: PayloadRequest }) => string[] | Promise<string[]>

export function revalidateCollection(resolve: TagResolver): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  const run = async (req: PayloadRequest, doc: Doc, previousDoc?: Doc) => {
    if (req.context?.disableRevalidate) return
    try {
      revalidateTags(req, await resolve({ doc, previousDoc, req }))
    } catch (error) {
      req.payload.logger.warn({ msg: 'Revalidation failed', err: error })
    }
  }
  return {
    afterChange: async ({ doc, previousDoc, req }) => {
      if (!isInvisibleDraft(doc, previousDoc)) await run(req, doc, previousDoc)
      return doc
    },
    afterDelete: async ({ doc, req }) => {
      await run(req, doc)
      return doc
    },
  }
}

export function revalidateGlobal(...tags: string[]): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    revalidateTags(req, tags)
    return doc
  }
}
