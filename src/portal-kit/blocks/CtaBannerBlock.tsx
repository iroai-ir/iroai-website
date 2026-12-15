import type { CtaBannerBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { CtaGroup } from './CtaGroup'

/** Institutional call-to-action banner with start accent stripe by semantic tone. */
export function CtaBannerBlock({ block, locale }: { block: CtaBannerBlockData; locale: Locale }) {
  return (
    <div className="pk-container pk-section">
      <div className="pk-cta-banner" data-tone={block.tone || 'official'}>
        <div className="pk-cta-banner__text">
          {block.eyebrow ? <p className="pk-eyebrow">{block.eyebrow}</p> : null}
          <h2 className="pk-cta-banner__title">{block.title}</h2>
          {block.body ? <p className="pk-cta-banner__body">{block.body}</p> : null}
        </div>
        <CtaGroup ctas={block.ctas} locale={locale} className="pk-cta-banner__actions" />
      </div>
    </div>
  )
}
