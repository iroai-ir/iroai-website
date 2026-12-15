import config from '@payload-config'
import { getPayload } from 'payload'

/** Collection and global slugs the portal reads (owned by cms-core). */
export const SLUGS = {
  pages: 'pages',
  catalogs: 'catalogs',
  entries: 'entries',
  redirects: 'redirects',
  theme: 'theme-config',
  navigation: 'navigation',
  settings: 'site-settings',
} as const

export type LocaleArg = 'fa' | 'en' | 'all'

export interface FindArgs {
  collection: string
  where?: Record<string, unknown>
  locale?: LocaleArg
  fallbackLocale?: false | 'fa' | 'en'
  depth?: number
  limit?: number
  pagination?: boolean
  sort?: string | string[]
  draft?: boolean
  select?: Record<string, unknown>
}

export interface FindResult<T = Record<string, unknown>> {
  docs: T[]
  totalDocs: number
}

/** Structural view of the Payload Local API used by the portal. The portal reads generic
 * documents and normalizes them to the frozen contracts, so it does not depend on generated
 * collection types. */
interface LoosePayload {
  find<T = Record<string, unknown>>(args: FindArgs & { overrideAccess?: boolean }): Promise<FindResult<T>>
  findGlobal<T = Record<string, unknown>>(args: {
    slug: string
    locale?: LocaleArg
    fallbackLocale?: false | 'fa' | 'en'
    depth?: number
    draft?: boolean
  }): Promise<T>
  collections: Record<string, unknown>
  globals: { config: { slug: string }[] }
  logger: { warn(obj: unknown, msg?: string): void; error(obj: unknown, msg?: string): void }
}

export async function getPayloadClient(): Promise<LoosePayload> {
  const payload = await getPayload({ config })
  return payload as unknown as LoosePayload
}

export async function hasCollection(slug: string): Promise<boolean> {
  const payload = await getPayloadClient()
  return !!payload.collections?.[slug]
}

export async function hasGlobal(slug: string): Promise<boolean> {
  const payload = await getPayloadClient()
  return !!payload.globals?.config?.some((g) => g.slug === slug)
}

const warned = new Set<string>()

/** Run a read and degrade to `fallback` when the collection/global is missing or the database is
 * unreachable, so an unconfigured platform still renders. */
export async function safeRead<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    if (!warned.has(label)) {
      warned.add(label)
      console.warn(`[portal-kit] ${label} failed: ${(error as Error)?.message ?? error}`)
    }
    return fallback
  }
}

/** Collections with Payload drafts expose `_status`; published reads filter on it. */
export const PUBLISHED = { _status: { equals: 'published' } } as const
