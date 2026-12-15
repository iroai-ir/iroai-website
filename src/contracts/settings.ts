import type { AssetRef } from './asset'
import type { Locale } from './locales'

export interface SiteSettingsData {
  siteName: string // localized
  siteShortName?: string | null // localized
  tagline?: string | null // localized
  organizationName?: string | null // localized
  governingBodyName?: string | null // localized
  defaultLocale: Locale
  fallbackNotice?: string | null // localized; shown when content falls back to another locale
  seo?: {
    titleTemplate?: string | null // localized, e.g. "%s | Portal"
    defaultDescription?: string | null // localized
    defaultOgImage?: AssetRef | null
  } | null
  /** Public site origin, e.g. https://example.org */
  siteUrl?: string | null
  analytics?: { provider: 'none' | 'plausible' | 'umami' | 'matomo'; siteId?: string | null; scriptUrl?: string | null } | null
  footerNote?: string | null // localized (copyright / license line)
  lastUpdatedNotice?: boolean | null
}
