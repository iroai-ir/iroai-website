import type { AssetRef } from './asset'

/** Localized SEO group shared by pages and entries. */
export interface SeoData {
  title?: string | null
  description?: string | null
  ogImage?: AssetRef | null
  noIndex?: boolean | null
}
