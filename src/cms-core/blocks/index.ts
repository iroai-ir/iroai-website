import type { Block } from 'payload'
import type { BlockType } from '@/contracts/blocks'
import { CatalogFeedBlock } from './catalogFeed'
import { CtaBannerBlock } from './ctaBanner'
import { DownloadsBlock } from './downloads'
import { FaqBlock } from './faq'
import { HeroBlock } from './hero'
import { MdxSectionBlock } from './mdxSection'
import { PeopleGridBlock } from './peopleGrid'
import { SpacerDividerBlock } from './spacerDivider'
import { StatsBlock } from './stats'
import { TimelineBlock } from './timeline'

/** Page builder blocks keyed by `BlockType` so a missing block fails type-checking. */
export const BLOCKS_BY_TYPE: Record<BlockType, Block> = {
  hero: HeroBlock,
  mdxSection: MdxSectionBlock,
  catalogFeed: CatalogFeedBlock,
  stats: StatsBlock,
  timeline: TimelineBlock,
  peopleGrid: PeopleGridBlock,
  downloads: DownloadsBlock,
  faq: FaqBlock,
  ctaBanner: CtaBannerBlock,
  spacerDivider: SpacerDividerBlock,
}

export const pageBlocks: Block[] = Object.values(BLOCKS_BY_TYPE)

export {
  CatalogFeedBlock,
  CtaBannerBlock,
  DownloadsBlock,
  FaqBlock,
  HeroBlock,
  MdxSectionBlock,
  PeopleGridBlock,
  SpacerDividerBlock,
  StatsBlock,
  TimelineBlock,
}
