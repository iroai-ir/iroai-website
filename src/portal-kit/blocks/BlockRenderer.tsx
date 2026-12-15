import type { PageBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { getDictionary } from '../i18n'
import { CatalogFeedBlock } from './CatalogFeedBlock'
import { CtaBannerBlock } from './CtaBannerBlock'
import { DownloadsBlock } from './DownloadsBlock'
import { FaqBlock } from './FaqBlock'
import { HeroBlock } from './HeroBlock'
import { MdxSectionBlock } from './MdxSectionBlock'
import { PeopleGridBlock } from './PeopleGridBlock'
import { SpacerDividerBlock } from './SpacerDividerBlock'
import { StatsBlock } from './StatsBlock'
import { TimelineBlock } from './TimelineBlock'

/** Render an ordered sequence of CMS blocks with stable `data-block` selectors. */
export function BlockRenderer({ blocks, locale }: { blocks: PageBlockData[]; locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id ?? `${block.blockType}-${index}`
        if (block.blockType === 'spacerDivider') {
          return (
            <div key={key} data-block="spacerDivider">
              <SpacerDividerBlock block={block} />
            </div>
          )
        }
        return (
          <section key={key} className={`pk-block pk-block--${block.blockType}`} data-block={block.blockType}>
            {block.blockType === 'hero' ? <HeroBlock block={block} locale={locale} t={t} /> : null}
            {block.blockType === 'mdxSection' ? <MdxSectionBlock block={block} locale={locale} first={index === 0} t={t} /> : null}
            {block.blockType === 'catalogFeed' ? <CatalogFeedBlock block={block} locale={locale} t={t} /> : null}
            {block.blockType === 'stats' ? <StatsBlock block={block} locale={locale} /> : null}
            {block.blockType === 'timeline' ? <TimelineBlock block={block} locale={locale} t={t} /> : null}
            {block.blockType === 'peopleGrid' ? <PeopleGridBlock block={block} locale={locale} t={t} /> : null}
            {block.blockType === 'downloads' ? <DownloadsBlock block={block} locale={locale} t={t} /> : null}
            {block.blockType === 'faq' ? <FaqBlock block={block} locale={locale} /> : null}
            {block.blockType === 'ctaBanner' ? <CtaBannerBlock block={block} locale={locale} /> : null}
          </section>
        )
      })}
    </>
  )
}
