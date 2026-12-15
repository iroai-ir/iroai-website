import type { StatsBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { localizeDigits } from '../format'
import { Artwork } from './Artwork'

/** Key metric strip or grid rendered with tabular numerals. */
export function StatsBlock({ block, locale }: { block: StatsBlockData; locale: Locale }) {
  if (!block.items?.length) return null
  return (
    <div className="pk-container pk-section">
      {block.heading ? <h2 className="pk-section__title pk-section__title--spaced">{block.heading}</h2> : null}
      <dl className="pk-stats" data-variant={block.variant}>
        {block.items.map((item, i) => (
          <div key={i} className="pk-stats__item">
            <dt className="pk-stats__label">{item.label}</dt>
            <dd className="pk-stats__value pk-tabular">
              <Artwork asset={item.icon} className="pk-stats__icon" />
              <bdi>{localizeDigits(item.value, locale)}</bdi>
            </dd>
            {item.note ? <dd className="pk-stats__note">{localizeDigits(item.note, locale)}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  )
}
