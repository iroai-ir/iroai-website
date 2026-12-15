/** Reference-based link used by navigation, CTAs and footer columns. Resolved per locale
 * by the portal so localized slugs stay correct. */
export interface LinkRef {
  type: 'page' | 'catalog' | 'entry' | 'custom'
  /** Localized. */
  label: string
  page?: number | string | { id: number | string; slug?: string; isHome?: boolean } | null
  catalog?: number | string | { id: number | string; slug?: string; key?: string } | null
  entry?: number | string | { id: number | string; slug?: string; catalog?: unknown } | null
  /** Custom URL. Absolute (`https://...`), or a locale-less internal path (`/contact`). Localized. */
  url?: string | null
  /** Optional query string appended to page/catalog links, e.g. `category=reports`. */
  query?: string | null
  newTab?: boolean | null
  /** Optional short description (dropdown panels). Localized. */
  description?: string | null
}

export interface NavItem extends LinkRef {
  children?: LinkRef[] | null
}

export interface FooterColumn {
  title: string
  links: LinkRef[]
}

export const SOCIAL_PLATFORMS = [
  'telegram',
  'instagram',
  'x',
  'linkedin',
  'github',
  'youtube',
  'aparat',
  'eitaa',
  'bale',
  'email',
  'website',
] as const
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number]

export interface NavigationData {
  header: NavItem[]
  footerColumns: FooterColumn[]
  contact?: {
    email?: string | null
    phone?: string | null
    /** Localized. */
    address?: string | null
    /** Localized. */
    hours?: string | null
  } | null
  social?: { platform: SocialPlatform; url: string; label?: string | null }[] | null
}
