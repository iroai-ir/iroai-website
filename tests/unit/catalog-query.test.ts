import { describe, expect, it } from 'vitest'
import type { CatalogView, EntryView } from '@/contracts/catalog'
import {
  computeSiblings,
  filterEntries,
  groupEntries,
  normalizeSearchText,
  paginate,
  parseCatalogQuery,
  serializeCatalogQuery,
  sortEntries,
} from '@/portal-kit/catalog/query'

const CATALOG: CatalogView = {
  id: 1,
  key: 'problems',
  slug: 'problems',
  title: 'Problem Archive',
  listLayout: 'table',
  enableDetailPage: true,
  enableSiblingNav: true,
  defaultGroupByField: 'stage,editionNumber',
  defaultSort: { field: 'problemIndex', direction: 'asc' },
  pageSize: 2,
  fieldSchema: [
    {
      name: 'stage',
      label: 'Stage',
      type: 'select',
      filterable: true,
      sortable: true,
      options: [
        { value: 'stage_1', label: 'Stage 1' },
        { value: 'stage_2', label: 'Stage 2' },
      ],
    },
    { name: 'editionNumber', label: 'Edition', type: 'number', filterable: true, sortable: true },
    { name: 'examDate', label: 'Exam Date', type: 'date' },
    { name: 'problemIndex', label: 'No.', type: 'number', sortable: true },
  ],
  taxonomy: [{ value: 'featured_set', label: 'Featured' }],
}

const ENTRIES: EntryView[] = [
  {
    id: 1,
    catalog: 1,
    title: 'مسئله اول — یاردگیری',
    slug: 'p1',
    metadata: { stage: 'stage_1', editionNumber: 2, examDate: '2026-11-27', problemIndex: 2 },
    taxonomyTerms: ['featured_set'],
  },
  {
    id: 2,
    catalog: 1,
    title: 'مسئله دوم — كد',
    slug: 'p2',
    metadata: { stage: 'stage_1', editionNumber: 2, examDate: '2026-11-27', problemIndex: 1 },
  },
  {
    id: 3,
    catalog: 1,
    title: 'Stage 2 Task',
    slug: 'p3',
    metadata: { stage: 'stage_2', editionNumber: 2, problemIndex: 1 },
  },
]

describe('catalog query parsing, filtering, grouping, and siblings', () => {
  it('parses valid search params and drops unknown or invalid values', () => {
    const query = parseCatalogQuery(
      { stage: 'stage_1', editionNumber: '۲', badField: 'x', sort: '-problemIndex', page: '2' },
      CATALOG,
    )
    expect(query.filters).toEqual({ stage: 'stage_1', editionNumber: '2' })
    expect(query.sort).toEqual({ field: 'problemIndex', direction: 'desc' })
    expect(query.page).toBe(2)

    expect(serializeCatalogQuery(query, { stage: null })).toBe('?editionNumber=2&sort=-problemIndex')
  })

  it('normalizes Arabic/Persian glyphs and filters across metadata and taxonomy', () => {
    expect(normalizeSearchText('كلمهٔ يادگيري ۱۲')).toBe('کلمه یادگیری 12')
    const hit = filterEntries(ENTRIES, CATALOG, { filters: { stage: 'stage_1' }, term: null, q: 'کد' }, 'fa')
    expect(hit.map((e) => e.id)).toEqual([2])
  })

  it('sorts, groups nested fields, paginates, and scopes sibling nav per group', () => {
    const sorted = sortEntries(ENTRIES, CATALOG, null, 'en')
    expect(sorted.map((e) => e.id)).toEqual([3, 2, 1])

    const groups = groupEntries(sorted, CATALOG, 'en')
    expect(groups).toHaveLength(2)
    expect(groups[0]!.key).toBe('stage_1')
    expect(groups[0]!.children[0]!.dateHint).toBe('2026-11-27')
    expect(groups[0]!.children[0]!.entries.map((e) => e.id)).toEqual([2, 1])

    const page = paginate(sorted, 2, 2)
    expect(page.totalPages).toBe(2)
    expect(page.items.map((e) => e.id)).toEqual([1])

    const sibs = computeSiblings(ENTRIES, 2, CATALOG, 'en')
    expect(sibs.prev).toBeNull()
    expect(sibs.next?.id).toBe(1)
    expect(computeSiblings(ENTRIES, 3, CATALOG, 'en')).toEqual({ prev: null, next: null })
  })
})
