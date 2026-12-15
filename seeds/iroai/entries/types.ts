import type { AssetRef } from '../../../src/contracts/asset'
import type { Loc } from '../lib/l10n'

export type SeedMetadataValue =
  | string
  | number
  | boolean
  | null
  | { fa: string; en: string }
  | AssetRef
  | undefined

export interface EntrySeed {
  catalog: string
  slug: Loc
  title: Loc
  excerpt?: Loc
  bodyMdx?: Loc
  metadata: Record<string, SeedMetadataValue>
  taxonomyTerms?: string[]
  sortOrder?: number
  featured?: boolean
  /** ISO timestamp. */
  publishedAt?: string
  coverAsset?: AssetRef
  seo?: { title?: Loc; description?: Loc }
}
