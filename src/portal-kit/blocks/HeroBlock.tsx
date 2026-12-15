import type { HeroBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { localizeDigits } from '../format'
import type { Dictionary } from '../i18n'
import { resolveCustomUrl } from '../links/resolveLink'
import { Prose } from '../mdx/Prose'
import { CtaGroup } from './CtaGroup'
import { Artwork } from './Artwork'

function HeroPanel({
  panel,
  locale,
  t,
}: {
  panel: HeroBlockData['panel']
  locale: Locale
  t: Dictionary
}) {
  if (!panel || panel.kind === 'none') return null

  if (panel.kind === 'emblem') {
    const src = resolveAssetUrl(panel.image)
    if (!src) return null
    return (
      <div className="pk-hero__panel pk-hero__panel--emblem">
        {panel.title ? <h2 className="pk-hero__panel-title">{panel.title}</h2> : null}
        <div className="pk-hero__emblem-box">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={panel.image?.alt ?? panel.title ?? ''} loading="eager" decoding="async" />
        </div>
      </div>
    )
  }

  if (panel.kind === 'notice') {
    return (
      <aside className="pk-hero__panel pk-hero__panel--notice" aria-label={panel.title || t.officialNotice}>
        <div className="pk-hero__panel-head">
          <span className="pk-hero__status-dot" aria-hidden="true" />
          <h2 className="pk-hero__panel-title">{panel.title || t.officialNotice}</h2>
        </div>
        <div className="pk-hero__panel-body">
          <Prose source={panel.bodyMdx} locale={locale} toc="never" tocTitle={t.onThisPage} width="full" />
        </div>
      </aside>
    )
  }

  if (panel.kind === 'keyDates') {
    const items = panel.items ?? []
    if (!items.length) return null
    return (
      <aside className="pk-hero__panel pk-hero__panel--dates" aria-label={panel.title || t.keyDates}>
        <div className="pk-hero__panel-head">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1m3 0h1M8 18h1m3 0h1" />
          </svg>
          <h2 className="pk-hero__panel-title">{panel.title || t.keyDates}</h2>
        </div>
        <dl className="pk-hero__dates">
          {items.map((item, i) => {
            const link = resolveCustomUrl(item.href, locale)
            const label = localizeDigits(item.label, locale)
            const value = localizeDigits(item.value, locale)
            return (
              <div key={i} className="pk-hero__date-row">
                <dt>
                  {link ? (
                    <a href={link.href} rel={link.external ? 'noopener noreferrer' : undefined}>
                      {label}
                    </a>
                  ) : (
                    label
                  )}
                </dt>
                <dd className="pk-tabular">{value}</dd>
              </div>
            )
          })}
        </dl>
      </aside>
    )
  }

  return null
}

/** Institutional hero with asymmetric grid split and structured utility panel. */
export function HeroBlock({
  block,
  locale,
  t,
}: {
  block: HeroBlockData
  locale: Locale
  t: Dictionary
}) {
  const hasPanel = !!block.panel && block.panel.kind !== 'none'
  return (
    <div className="pk-hero" data-variant={block.variant} data-has-panel={hasPanel ? 'true' : 'false'}>
      <Artwork asset={block.backgroundImage} className="pk-hero__art" />
      <div className="pk-container pk-hero__grid">
        <div className="pk-hero__main">
          {block.eyebrow ? <p className="pk-eyebrow">{localizeDigits(block.eyebrow, locale)}</p> : null}
          <h1 className="pk-hero__title">{localizeDigits(block.headline, locale)}</h1>
          {block.subtitle ? <p className="pk-hero__subtitle">{localizeDigits(block.subtitle, locale)}</p> : null}
          <CtaGroup ctas={block.ctas} locale={locale} className="pk-hero__ctas" />
        </div>
        {hasPanel ? <HeroPanel panel={block.panel} locale={locale} t={t} /> : null}
      </div>
    </div>
  )
}
