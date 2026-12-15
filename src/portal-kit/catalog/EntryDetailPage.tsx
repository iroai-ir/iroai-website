import Link from 'next/link'
import type { CatalogView, EntryView } from '@/contracts/catalog'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import type { Dictionary } from '../i18n'
import { localizedPath } from '../links/resolveLink'
import { Prose } from '../mdx/Prose'
import { DateText, MetaValue, TermBadges } from './parts'
import { displayMetadataValue } from './query'

/** Full detail page for a catalog entry: header, typed metadata strip, MDX body + TOC, and sibling nav. */
export function EntryDetailPage({
  catalog,
  entry,
  siblings,
  locale,
  t,
}: {
  catalog: CatalogView
  entry: EntryView
  siblings?: { prev: EntryView | null; next: EntryView | null }
  locale: Locale
  t: Dictionary
}) {
  const cover = resolveAssetUrl(entry.coverAsset)
  const metaItems = (catalog.fieldSchema ?? [])
    .map((field) => {
      const value = entry.metadata?.[field.name]
      const empty =
        value == null ||
        value === '' ||
        (field.type === 'localized_text' && !displayMetadataValue(field, value, locale))
      return empty ? null : { field, value }
    })
    .filter((x): x is NonNullable<typeof x> => !!x)

  const hasSiblings = !!(siblings?.prev || siblings?.next)

  return (
    <article className="pk-entry" data-testid="entry-detail">
      <header className="pk-page-head pk-entry__head">
        <div className="pk-container">
          <div className="pk-entry__kicker">
            <TermBadges catalog={catalog} entry={entry} />
            {entry.publishedAt ? <DateText value={entry.publishedAt} locale={locale} style="long" /> : null}
          </div>
          <h1 className="pk-page-title">{entry.title}</h1>
          {entry.excerpt ? <p className="pk-lead">{entry.excerpt}</p> : null}
        </div>
      </header>

      {cover ? (
        <div className="pk-container pk-entry__cover-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pk-entry__cover"
            src={cover}
            alt={entry.coverAsset?.alt ?? entry.title}
            decoding="async"
          />
        </div>
      ) : null}

      {metaItems.length ? (
        <div className="pk-container pk-entry__meta-wrap">
          <dl className="pk-entry-meta" data-testid="entry-meta">
            {metaItems.map(({ field, value }) => (
              <div key={field.name} className="pk-entry-meta__item" data-field={field.name}>
                <dt>{field.label}</dt>
                <dd>
                  <MetaValue field={field} value={value} locale={locale} t={t} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {entry.bodyMdx?.trim() ? (
        <div className="pk-container pk-entry__body">
          <Prose source={entry.bodyMdx} locale={locale} toc="auto" tocTitle={t.onThisPage} width="prose" />
        </div>
      ) : null}

      {hasSiblings ? (
        <nav className="pk-container pk-siblings" aria-label={t.siblingNavigation}>
          <div className="pk-siblings__grid">
            {siblings?.prev ? (
              <Link
                href={localizedPath(locale, catalog.slug, siblings.prev.slug)}
                className="pk-siblings__link pk-siblings__link--prev"
                data-testid="sibling-prev"
                rel="prev"
                prefetch={false}
              >
                <span className="pk-siblings__kicker">
                  <span aria-hidden="true">←</span> {t.previousEntry}
                </span>
                <span className="pk-siblings__title">{siblings.prev.title}</span>
              </Link>
            ) : (
              <div className="pk-siblings__spacer" />
            )}
            {siblings?.next ? (
              <Link
                href={localizedPath(locale, catalog.slug, siblings.next.slug)}
                className="pk-siblings__link pk-siblings__link--next"
                data-testid="sibling-next"
                rel="next"
                prefetch={false}
              >
                <span className="pk-siblings__kicker">
                  {t.nextEntry} <span aria-hidden="true">→</span>
                </span>
                <span className="pk-siblings__title">{siblings.next.title}</span>
              </Link>
            ) : (
              <div className="pk-siblings__spacer" />
            )}
          </div>
        </nav>
      ) : null}
    </article>
  )
}
