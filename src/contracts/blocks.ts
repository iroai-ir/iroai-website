import type { AssetRef } from './asset'
import type { CatalogView, ListLayout } from './catalog'
import type { LinkRef } from './links'

/** Block data as consumed by the portal (localized fields resolved). Fields marked
 * "localized" are localized in the CMS. `blockType` values are the Payload block slugs. */

export interface CtaLink extends LinkRef {
  variant?: 'primary' | 'secondary' | 'link' | null
}

export interface HeroBlockData {
  blockType: 'hero'
  id?: string | null
  variant: 'institutional-editorial' | 'split-visual' | 'academic-banner'
  eyebrow?: string | null // localized
  headline: string // localized
  backgroundImage?: AssetRef | null
  subtitle?: string | null // localized
  ctas?: CtaLink[] | null
  panel?: {
    kind: 'none' | 'notice' | 'keyDates' | 'emblem'
    title?: string | null // localized
    bodyMdx?: string | null // localized
    items?: { label: string; value: string; href?: string | null }[] | null // label/value localized
    image?: AssetRef | null
  } | null
}

export interface MdxSectionBlockData {
  blockType: 'mdxSection'
  id?: string | null
  eyebrow?: string | null // localized
  heading?: string | null // localized
  body: string // localized MDX
  width: 'prose' | 'wide' | 'full'
  showToc?: boolean | null
}

export interface CatalogFeedBlockData {
  blockType: 'catalogFeed'
  id?: string | null
  heading?: string | null // localized
  intro?: string | null // localized
  catalog: number | string | CatalogView
  taxonomyTerm?: string | null
  metadataField?: string | null
  metadataValue?: string | null
  featuredOnly?: boolean | null
  limit: number
  layout?: ListLayout | 'auto' | null
  showViewAll?: boolean | null
  viewAllLabel?: string | null // localized
}

export interface StatsBlockData {
  blockType: 'stats'
  id?: string | null
  heading?: string | null // localized
  variant: 'strip' | 'grid'
  items: { value: string; label: string; note?: string | null; icon?: AssetRef | null }[] // localized
}

export interface TimelineBlockData {
  blockType: 'timeline'
  id?: string | null
  heading?: string | null // localized
  intro?: string | null // localized
  orientation: 'vertical' | 'horizontal'
  items: {
    dateLabel?: string | null // localized
    title: string // localized
    description?: string | null // localized
    status?: 'done' | 'current' | 'upcoming' | null
    link?: LinkRef | null
  }[]
}

export interface PersonCard {
  name: string // localized
  role?: string | null // localized
  affiliation?: string | null // localized
  avatar?: AssetRef | null
  profileUrl?: string | null
}

export interface PeopleGridBlockData {
  blockType: 'peopleGrid'
  id?: string | null
  heading?: string | null // localized
  intro?: string | null // localized
  source: 'manual' | 'catalog'
  catalog?: number | string | CatalogView | null
  /** Optional metadata filter when bound to a catalog, e.g. field `group`, value `scientific_committee`. */
  metadataField?: string | null
  metadataValue?: string | null
  people?: PersonCard[] | null
  columns: '3' | '4'
}

export interface DownloadItem {
  title: string // localized
  description?: string | null // localized
  asset?: AssetRef | null
  url?: string | null
  format?: string | null
  size?: string | null
  dateLabel?: string | null // localized
}

export interface DownloadsBlockData {
  blockType: 'downloads'
  id?: string | null
  heading?: string | null // localized
  variant: 'table' | 'list'
  items: DownloadItem[]
}

export interface FaqBlockData {
  blockType: 'faq'
  id?: string | null
  heading?: string | null // localized
  emitJsonLd?: boolean | null
  items: { question: string; answerMdx: string }[] // localized
}

export interface CtaBannerBlockData {
  blockType: 'ctaBanner'
  id?: string | null
  tone: 'info' | 'notice' | 'official' | 'warning'
  eyebrow?: string | null // localized
  title: string // localized
  body?: string | null // localized
  ctas?: CtaLink[] | null
}

export interface SpacerDividerBlockData {
  blockType: 'spacerDivider'
  id?: string | null
  size: 'sm' | 'md' | 'lg' | 'xl'
  rule: 'none' | 'hairline' | 'strong' | 'accent'
}

export type PageBlockData =
  | HeroBlockData
  | MdxSectionBlockData
  | CatalogFeedBlockData
  | StatsBlockData
  | TimelineBlockData
  | PeopleGridBlockData
  | DownloadsBlockData
  | FaqBlockData
  | CtaBannerBlockData
  | SpacerDividerBlockData

export type BlockType = PageBlockData['blockType']

export const BLOCK_TYPES: readonly BlockType[] = [
  'hero',
  'mdxSection',
  'catalogFeed',
  'stats',
  'timeline',
  'peopleGrid',
  'downloads',
  'faq',
  'ctaBanner',
  'spacerDivider',
]

export interface PageView {
  id: number | string
  title: string
  slug: string
  isHome?: boolean | null
  blocks: PageBlockData[]
  seo?: import('./seo').SeoData | null
  updatedAt?: string
}
