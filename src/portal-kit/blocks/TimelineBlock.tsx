import type { TimelineBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { localizeDigits } from '../format'
import type { Dictionary } from '../i18n'
import { SmartLink } from '../layout/SmartLink'
import { resolveLink } from '../links/resolveLink'

/** Vertical or horizontal milestone timeline. */
export function TimelineBlock({
  block,
  locale,
  t,
}: {
  block: TimelineBlockData
  locale: Locale
  t: Dictionary
}) {
  if (!block.items?.length) return null
  const statusLabel = (s: 'done' | 'current' | 'upcoming' | null | undefined) =>
    s === 'done' ? t.statusDone : s === 'current' ? t.statusCurrent : s === 'upcoming' ? t.statusUpcoming : null

  return (
    <div className="pk-container pk-section">
      {block.heading || block.intro ? (
        <header className="pk-section__head">
          {block.heading ? <h2 className="pk-section__title">{block.heading}</h2> : null}
          {block.intro ? <p className="pk-section__intro">{block.intro}</p> : null}
        </header>
      ) : null}
      <ol className="pk-timeline" data-orientation={block.orientation}>
        {block.items.map((item, i) => {
          const link = resolveLink(item.link, locale)
          const st = statusLabel(item.status)
          return (
            <li key={i} className="pk-timeline__item" data-status={item.status ?? undefined}>
              <div className="pk-timeline__rail" aria-hidden="true">
                <span className="pk-timeline__dot" />
              </div>
              <div className="pk-timeline__card">
                <div className="pk-timeline__meta">
                  {item.dateLabel ? (
                    <span className="pk-timeline__date pk-tabular">{localizeDigits(item.dateLabel, locale)}</span>
                  ) : null}
                  {st ? (
                    <span className="pk-badge" data-value={item.status ?? undefined}>
                      {st}
                    </span>
                  ) : null}
                </div>
                <h3 className="pk-timeline__title">
                  {link ? <SmartLink link={link}>{item.title}</SmartLink> : item.title}
                </h3>
                {item.description ? <p className="pk-timeline__desc">{item.description}</p> : null}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
