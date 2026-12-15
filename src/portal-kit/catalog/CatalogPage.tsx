import Link from 'next/link'
import type { CatalogView, EntryView } from '@/contracts/catalog'
import type { Locale } from '@/contracts/locales'
import { formatNumber, localizeDigits } from '../format'
import { interpolate, type Dictionary } from '../i18n'
import { localizedPath } from '../links/resolveLink'
import { AutoSubmit } from './AutoSubmit'
import { CatalogItems } from './layouts'
import {
  displayMetadataValue,
  distinctValues,
  fieldByName,
  filterableFields,
  filterEntries,
  groupEntries,
  hasActiveFilters,
  paginate,
  serializeCatalogQuery,
  sortableFieldNames,
  sortEntries,
  type CatalogQuery,
} from './query'

function FilterBar({
  catalog,
  entries,
  query,
  basePath,
  locale,
  t,
}: {
  catalog: CatalogView
  entries: EntryView[]
  query: CatalogQuery
  basePath: string
  locale: Locale
  t: Dictionary
}) {
  const fields = filterableFields(catalog)
  const sortable = sortableFieldNames(catalog).filter((n) => n === 'title' || n === 'publishedAt' || fieldByName(catalog, n))
  const sortLabel = (name: string) =>
    name === 'title' ? t.title : name === 'publishedAt' ? t.published : fieldByName(catalog, name)?.label ?? name
  const sortValue = query.sort ? `${query.sort.direction === 'desc' ? '-' : ''}${query.sort.field}` : ''
  const id = (name: string) => `f-${catalog.key}-${name}`

  return (
    <form method="get" action={basePath} className="pk-filters" data-testid="catalog-filters" role="search">
      <div className="pk-filters__row">
        <div className="pk-field pk-field--search">
          <label htmlFor={id('q')}>{t.search}</label>
          <input id={id('q')} type="search" name="q" defaultValue={query.q ?? ''} placeholder={t.searchPlaceholder} />
        </div>
        {catalog.taxonomy.length ? (
          <div className="pk-field">
            <label htmlFor={id('term')}>{t.category}</label>
            <select id={id('term')} name="term" defaultValue={query.term ?? ''} data-autosubmit>
              <option value="">{t.all}</option>
              {catalog.taxonomy.map((term) => (
                <option key={term.value} value={term.value}>
                  {term.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        {fields.map((f) => {
          const value = query.filters[f.name] ?? ''
          if (f.type === 'select' || f.type === 'boolean' || f.type === 'number') {
            const options =
              f.type === 'select'
                ? (f.options ?? []).map((o) => ({ value: o.value, label: o.label }))
                : f.type === 'boolean'
                  ? [
                      { value: 'true', label: t.yes },
                      { value: 'false', label: t.no },
                    ]
                  : distinctValues(entries, f).map((v) => ({ value: v, label: displayMetadataValue(f, Number(v), locale) }))
            return (
              <div className="pk-field" key={f.name}>
                <label htmlFor={id(f.name)}>{f.label}</label>
                <select id={id(f.name)} name={f.name} defaultValue={value} data-autosubmit>
                  <option value="">{t.all}</option>
                  {options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            )
          }
          return (
            <div className="pk-field" key={f.name}>
              <label htmlFor={id(f.name)}>{f.label}</label>
              <input id={id(f.name)} type="text" name={f.name} defaultValue={value} />
            </div>
          )
        })}
        {sortable.length > 1 ? (
          <div className="pk-field">
            <label htmlFor={id('sort')}>{t.sortBy}</label>
            <select id={id('sort')} name="sort" defaultValue={sortValue} data-autosubmit>
              <option value="">{t.defaultOrder}</option>
              {sortable.flatMap((n) => [
                <option key={n} value={n}>
                  {sortLabel(n)} ({t.sortAscending})
                </option>,
                <option key={`-${n}`} value={`-${n}`}>
                  {sortLabel(n)} ({t.sortDescending})
                </option>,
              ])}
            </select>
          </div>
        ) : null}
        <div className="pk-field pk-field--actions">
          <button type="submit" className="pk-btn pk-btn--primary">
            {t.applyFilters}
          </button>
        </div>
      </div>
      <AutoSubmit />
    </form>
  )
}

function Chips({ catalog, query, basePath, locale, t }: { catalog: CatalogView; query: CatalogQuery; basePath: string; locale: Locale; t: Dictionary }) {
  if (!hasActiveFilters(query)) return null
  const chips: { key: string; label: string; value: string }[] = []
  if (query.q) chips.push({ key: 'q', label: t.search, value: query.q })
  if (query.term) {
    chips.push({ key: 'term', label: t.category, value: catalog.taxonomy.find((x) => x.value === query.term)?.label ?? query.term })
  }
  for (const [name, raw] of Object.entries(query.filters)) {
    const f = fieldByName(catalog, name)
    if (!f) continue
    const value =
      f.type === 'number'
        ? displayMetadataValue(f, Number(raw), locale)
        : f.type === 'boolean'
          ? raw === 'true'
            ? t.yes
            : t.no
          : displayMetadataValue(f, raw, locale) || raw
    chips.push({ key: name, label: f.label, value })
  }
  const clearHref = `${basePath}${serializeCatalogQuery({ filters: {}, term: null, q: null, sort: query.sort, page: 1 })}`
  return (
    <div className="pk-chips" aria-label={t.activeFilters} role="group">
      {chips.map((c) => (
        <Link
          key={c.key}
          href={`${basePath}${serializeCatalogQuery(query, { [c.key]: null })}`}
          className="pk-chip"
          data-testid="filter-chip"
          prefetch={false}
          scroll={false}
          aria-label={`${t.removeFilter}: ${c.label} ${c.value}`}
        >
          <span className="pk-chip__label">{c.label}:</span> <span>{c.value}</span>
          <span aria-hidden="true" className="pk-chip__x">
            ×
          </span>
        </Link>
      ))}
      <Link href={clearHref} className="pk-chips__clear" prefetch={false} scroll={false}>
        {t.clearAll}
      </Link>
    </div>
  )
}

function Pagination({ page, totalPages, query, basePath, locale, t }: { page: number; totalPages: number; query: CatalogQuery; basePath: string; locale: Locale; t: Dictionary }) {
  if (totalPages <= 1) return null
  const href = (p: number) => `${basePath}${serializeCatalogQuery(query, { page: p })}`
  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= totalPages))
  const sorted = [...pages].sort((a, b) => a - b)
  return (
    <nav className="pk-pagination" aria-label={t.pagination}>
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" prefetch={false}>
          {t.previousPage}
        </Link>
      ) : (
        <span aria-disabled="true">{t.previousPage}</span>
      )}
      <ol>
        {sorted.map((p, i) => (
          <li key={p}>
            {i > 0 && p - sorted[i - 1]! > 1 ? <span className="pk-pagination__gap">…</span> : null}
            <Link href={href(p)} aria-current={p === page ? 'page' : undefined} className="pk-tabular" prefetch={false}>
              {formatNumber(p, locale)}
            </Link>
          </li>
        ))}
      </ol>
      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" prefetch={false}>
          {t.nextPage}
        </Link>
      ) : (
        <span aria-disabled="true">{t.nextPage}</span>
      )}
    </nav>
  )
}

/** Full catalog listing: header, filter bar, chips, results, pagination and empty states. */
export function CatalogPage({
  catalog,
  entries,
  query,
  locale,
  t,
  rssHref,
}: {
  catalog: CatalogView
  entries: EntryView[]
  query: CatalogQuery
  locale: Locale
  t: Dictionary
  rssHref?: string | null
}) {
  const basePath = localizedPath(locale, catalog.slug)
  const filtered = filterEntries(entries, catalog, query, locale)
  const sorted = sortEntries(filtered, catalog, query.sort, locale)
  const pageData = paginate(sorted, query.page, catalog.pageSize)
  // Groups follow the default order; an explicit visitor sort shows a flat list.
  const groups = query.sort ? null : groupEntries(pageData.items, catalog, locale)
  const hasFilterUi = filterableFields(catalog).length > 0 || catalog.taxonomy.length > 0 || entries.length > 8
  const countText = filtered.length === 1 ? t.resultCountOne : interpolate(t.resultsCount, { count: formatNumber(filtered.length, locale) })

  return (
    <div className="pk-catalog">
      <header className="pk-page-head">
        <div className="pk-container">
          <h1 className="pk-page-title">{catalog.title}</h1>
          {catalog.description ? <p className="pk-lead">{catalog.description}</p> : null}
        </div>
      </header>
      <div className="pk-container pk-catalog__body">
        {hasFilterUi && entries.length ? (
          <FilterBar catalog={catalog} entries={entries} query={query} basePath={basePath} locale={locale} t={t} />
        ) : null}
        <Chips catalog={catalog} query={query} basePath={basePath} locale={locale} t={t} />
        {entries.length ? (
          <div className="pk-catalog__meta">
            <p className="pk-results-count pk-tabular" aria-live="polite">
              {localizeDigits(countText, locale)}
            </p>
            {rssHref ? (
              <a href={rssHref} className="pk-rss-link" type="application/rss+xml">
                {t.rssFeed}
              </a>
            ) : null}
          </div>
        ) : null}
        {!entries.length ? (
          <div className="pk-empty">
            <p>{t.emptyCatalog}</p>
          </div>
        ) : !filtered.length ? (
          <div className="pk-empty">
            <p className="pk-empty__title">{t.noResults}</p>
            <p>{t.noResultsHint}</p>
            <Link href={basePath} className="pk-btn pk-btn--secondary" prefetch={false}>
              {t.clearAll}
            </Link>
          </div>
        ) : (
          <CatalogItems
            catalog={catalog}
            entries={pageData.items}
            layout={catalog.listLayout}
            locale={locale}
            t={t}
            groups={groups}
            sort={{ query, basePath }}
          />
        )}
        <Pagination page={pageData.page} totalPages={pageData.totalPages} query={query} basePath={basePath} locale={locale} t={t} />
      </div>
    </div>
  )
}
