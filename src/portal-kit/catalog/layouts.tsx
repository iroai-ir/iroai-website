import Link from 'next/link'
import type { ReactNode } from 'react'
import type { CatalogFieldDef, CatalogView, EntryView, ListLayout } from '@/contracts/catalog'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import type { Dictionary } from '../i18n'
import { serializeCatalogQuery, type CatalogQuery, type EntryGroup } from './query'
import {
  Badge,
  cardFields,
  DateText,
  entryDate,
  entryToPerson,
  EntryTitleLink,
  MetaValue,
  PersonCardView,
  TermBadges,
} from './parts'

export interface SortContext {
  query: CatalogQuery
  basePath: string
}

interface LayoutProps {
  catalog: CatalogView
  entries: EntryView[]
  locale: Locale
  t: Dictionary
  /** Fields already expressed by the grouping (omitted from rows). */
  hiddenFields?: string[]
}

function MetaInline({ catalog, entry, locale, t, hiddenFields = [] }: { catalog: CatalogView; entry: EntryView; locale: Locale; t: Dictionary; hiddenFields?: string[] }) {
  const fields = cardFields(catalog).filter((f) => !hiddenFields.includes(f.name) && f.type !== 'date')
  const items = fields
    .map((f) => ({ f, node: <MetaValue field={f} value={entry.metadata?.[f.name]} locale={locale} t={t} /> }))
    .filter((x) => entry.metadata?.[x.f.name] != null && entry.metadata?.[x.f.name] !== '')
  if (!items.length) return null
  return (
    <dl className="pk-meta-inline">
      {items.map(({ f, node }) => (
        <div key={f.name}>
          <dt>{f.label}</dt>
          <dd>{node}</dd>
        </div>
      ))}
    </dl>
  )
}

function Cards({ catalog, entries, locale, t, hiddenFields }: LayoutProps) {
  return (
    <ul className="pk-cards">
      {entries.map((e) => {
        const cover = resolveAssetUrl(e.coverAsset)
        const date = entryDate(catalog, e)
        return (
          <li key={e.id} data-testid="catalog-item" className="pk-card">
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="pk-card__cover" src={cover} alt={e.coverAsset?.alt ?? ''} loading="lazy" decoding="async" />
            ) : null}
            <div className="pk-card__body">
              <div className="pk-card__kicker">
                {date ? <DateText value={date} locale={locale} style="medium" /> : null}
                <TermBadges catalog={catalog} entry={e} />
              </div>
              <h3 className="pk-card__title">
                <EntryTitleLink catalog={catalog} entry={e} locale={locale} className="pk-stretched" />
              </h3>
              {e.excerpt ? <p className="pk-card__excerpt">{e.excerpt}</p> : null}
              <MetaInline catalog={catalog} entry={e} locale={locale} t={t} hiddenFields={hiddenFields} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function List({ catalog, entries, locale, t, hiddenFields }: LayoutProps) {
  return (
    <ul className="pk-list">
      {entries.map((e) => {
        const date = entryDate(catalog, e)
        return (
          <li key={e.id} data-testid="catalog-item" className="pk-list__item">
            <div className="pk-list__date">{date ? <DateText value={date} locale={locale} style="medium" /> : null}</div>
            <div className="pk-list__main">
              <TermBadges catalog={catalog} entry={e} />
              <h3 className="pk-list__title">
                <EntryTitleLink catalog={catalog} entry={e} locale={locale} />
              </h3>
              {e.excerpt ? <p className="pk-list__excerpt">{e.excerpt}</p> : null}
              <MetaInline catalog={catalog} entry={e} locale={locale} t={t} hiddenFields={hiddenFields} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Timeline({ catalog, entries, locale, t, hiddenFields }: LayoutProps) {
  return (
    <ol className="pk-ctimeline">
      {entries.map((e) => {
        const date = entryDate(catalog, e)
        const status = catalog.fieldSchema.find((f) => f.name === 'status' && f.type === 'select')
        const statusValue = status ? String(e.metadata?.status ?? '') : ''
        return (
          <li key={e.id} data-testid="catalog-item" className="pk-ctimeline__item" data-status={statusValue || undefined}>
            <span className="pk-ctimeline__marker" aria-hidden="true" />
            <div className="pk-ctimeline__date">{date ? <DateText value={date} locale={locale} /> : null}</div>
            <h3 className="pk-ctimeline__title">
              <EntryTitleLink catalog={catalog} entry={e} locale={locale} />
            </h3>
            {e.excerpt ? <p className="pk-ctimeline__excerpt">{e.excerpt}</p> : null}
            <MetaInline catalog={catalog} entry={e} locale={locale} t={t} hiddenFields={hiddenFields} />
          </li>
        )
      })}
    </ol>
  )
}

function People({ catalog, entries, locale, t }: LayoutProps) {
  return (
    <ul className="pk-people" data-columns="4">
      {entries.map((e) => (
        <li key={e.id} data-testid="catalog-item">
          <PersonCardView person={entryToPerson(catalog, e, locale, t)} />
        </li>
      ))}
    </ul>
  )
}

/** Columns of the archive table: list-card fields, else the first few scalar fields. */
export function tableColumns(catalog: CatalogView, hidden: string[] = []): CatalogFieldDef[] {
  const usable = catalog.fieldSchema.filter((f) => !hidden.includes(f.name))
  const marked = usable.filter((f) => f.showInListCard)
  if (marked.length) return marked
  return usable.filter((f) => f.type !== 'localized_text' && f.type !== 'asset' && f.type !== 'url').slice(0, 4)
}

function SortHeader({ field, label, sort, numeric }: { field: string; label: string; sort?: SortContext; numeric?: boolean }) {
  const cls = numeric ? 'pk-num' : undefined
  if (!sort) return <th scope="col" className={cls}>{label}</th>
  const active = sort.query.sort?.field === field ? sort.query.sort.direction : null
  const nextDir = active === 'asc' ? 'desc' : 'asc'
  const href = `${sort.basePath}${serializeCatalogQuery(sort.query, { sort: `${nextDir === 'desc' ? '-' : ''}${field}` })}`
  return (
    <th scope="col" className={cls} aria-sort={active === 'asc' ? 'ascending' : active === 'desc' ? 'descending' : undefined}>
      <Link href={href} className="pk-sort" prefetch={false} scroll={false}>
        {label}
        <svg viewBox="0 0 10 12" width="8" height="10" aria-hidden="true" data-dir={active ?? 'none'}>
          <path d="M5 1 8.5 4.5h-7zM5 11 1.5 7.5h7z" fill="currentColor" />
        </svg>
      </Link>
    </th>
  )
}

function TableRows({ catalog, entries, locale, t, columns }: LayoutProps & { columns: CatalogFieldDef[] }) {
  return (
    <>
      {entries.map((e) => (
        <tr key={e.id} data-testid="catalog-item">
          <th scope="row" className="pk-table__title">
            <EntryTitleLink catalog={catalog} entry={e} locale={locale} />
          </th>
          {columns.map((f) => (
            <td key={f.name} className={f.type === 'number' ? 'pk-num' : f.type === 'date' ? 'pk-tabular' : undefined} data-field={f.name}>
              <MetaValue field={f} value={e.metadata?.[f.name]} locale={locale} t={t} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

function GroupHeading({ group, locale, level }: { group: EntryGroup; locale: Locale; level: 2 | 3 }) {
  const label = group.label
  const Tag = level === 2 ? 'h2' : 'h3'
  const prefix = group.field.type === 'select' ? null : group.field.label
  return (
    <Tag className="pk-group__title">
      {prefix ? <span className="pk-group__field">{prefix}</span> : null}
      <span className={group.field.type === 'number' ? 'pk-tabular' : undefined}>{label || '—'}</span>
      {group.dateHint && level === 3 ? (
        <span className="pk-group__date">
          <DateText value={group.dateHint} locale={locale} />
        </span>
      ) : null}
    </Tag>
  )
}

function Table({
  catalog,
  entries,
  locale,
  t,
  hiddenFields = [],
  sort,
  groups,
}: LayoutProps & { sort?: SortContext; groups?: EntryGroup[] | null }) {
  const columns = tableColumns(catalog, hiddenFields)
  const head = (
    <thead>
      <tr>
        <SortHeader field="title" label={t.title} sort={sort} />
        {columns.map((f) =>
          f.sortable ? (
            <SortHeader key={f.name} field={f.name} label={f.label} sort={sort} numeric={f.type === 'number'} />
          ) : (
            <th key={f.name} scope="col" className={f.type === 'number' ? 'pk-num' : f.type === 'date' ? 'pk-tabular' : undefined}>
              {f.label}
            </th>
          ),
        )}
      </tr>
    </thead>
  )
  const colSpan = columns.length + 1
  const body = groups?.length ? (
    groups.map((g) => (
      <tbody key={g.key || '_'}>
        <tr className="pk-table__group">
          <th colSpan={colSpan} scope="rowgroup">
            <div className="pk-table__group-head">
              {g.field.type === 'select' ? null : <span className="pk-group__field">{g.field.label}</span>}
              <span className={g.field.type === 'number' ? 'pk-tabular' : undefined}>{g.label || '—'}</span>
              {g.dateHint ? (
                <span className="pk-group__date">
                  <DateText value={g.dateHint} locale={locale} />
                </span>
              ) : null}
            </div>
          </th>
        </tr>
        <TableRows catalog={catalog} entries={g.entries} locale={locale} t={t} columns={columns} />
      </tbody>
    ))
  ) : (
    <tbody>
      <TableRows catalog={catalog} entries={entries} locale={locale} t={t} columns={columns} />
    </tbody>
  )
  return (
    <div className="pk-table-wrap" tabIndex={0} role="region" aria-label={catalog.title}>
      <table className="pk-table">
        {head}
        {body}
      </table>
    </div>
  )
}

export function LayoutItems(props: LayoutProps & { layout: ListLayout; sort?: SortContext; groups?: EntryGroup[] | null }) {
  switch (props.layout) {
    case 'cards':
      return <Cards {...props} />
    case 'timeline':
      return <Timeline {...props} />
    case 'people-grid':
      return <People {...props} />
    case 'table':
      return <Table {...props} />
    case 'list':
    default:
      return <List {...props} />
  }
}

/** Render entries in a layout, optionally grouped (nested groups become sub-headings, or
 * `<tbody>` row groups for tables). */
export function CatalogItems({
  catalog,
  entries,
  layout,
  locale,
  t,
  groups,
  sort,
}: {
  catalog: CatalogView
  entries: EntryView[]
  layout: ListLayout
  locale: Locale
  t: Dictionary
  groups?: EntryGroup[] | null
  sort?: SortContext
}): ReactNode {
  if (!groups?.length) {
    return (
      <div data-testid="catalog-view" data-layout={layout} className="pk-catalog-view">
        <LayoutItems catalog={catalog} entries={entries} layout={layout} locale={locale} t={t} sort={sort} />
      </div>
    )
  }
  const hidden = [groups[0]!.field.name, ...(groups[0]!.children[0] ? [groups[0]!.children[0].field.name] : [])]
  return (
    <div data-testid="catalog-view" data-layout={layout} className="pk-catalog-view" data-grouped="true">
      {groups.map((g) => (
        <section key={g.key || '_'} className="pk-group">
          <GroupHeading group={g} locale={locale} level={2} />
          {layout === 'table' ? (
            <LayoutItems
              catalog={catalog}
              entries={g.entries}
              layout={layout}
              locale={locale}
              t={t}
              sort={sort}
              groups={g.children.length ? g.children : null}
              hiddenFields={hidden}
            />
          ) : g.children.length ? (
            g.children.map((c) => (
              <section key={c.key || '_'} className="pk-group pk-group--nested">
                <GroupHeading group={c} locale={locale} level={3} />
                <LayoutItems catalog={catalog} entries={c.entries} layout={layout} locale={locale} t={t} hiddenFields={hidden} />
              </section>
            ))
          ) : (
            <LayoutItems catalog={catalog} entries={g.entries} layout={layout} locale={locale} t={t} hiddenFields={hidden} />
          )}
        </section>
      ))}
    </div>
  )
}

export { Badge }
