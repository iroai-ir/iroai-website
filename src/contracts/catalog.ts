import type { AssetRef } from './asset'
import type { LocalizedValue } from './locales'
import type { SeoData } from './seo'

export const CATALOG_FIELD_TYPES = [
  'text',
  'localized_text',
  'number',
  'date',
  'boolean',
  'select',
  'url',
  'asset',
] as const
export type CatalogFieldType = (typeof CATALOG_FIELD_TYPES)[number]

export const LIST_LAYOUTS = ['cards', 'list', 'timeline', 'people-grid', 'table'] as const
export type ListLayout = (typeof LIST_LAYOUTS)[number]

export interface CatalogSelectOption {
  value: string
  /** Localized in the CMS; resolved to the request locale when read. */
  label: string
}

/** One typed metadata field definition inside `catalogs.fieldSchema`. */
export interface CatalogFieldDef {
  /** Machine key: /^[a-z][a-zA-Z0-9_]*$/ and unique within the catalog. */
  name: string
  /** Localized in the CMS. */
  label: string
  type: CatalogFieldType
  options?: CatalogSelectOption[]
  required?: boolean
  filterable?: boolean
  sortable?: boolean
  showInListCard?: boolean
  /** Localized help text shown in the admin form. */
  helpText?: string
}

export interface CatalogTaxonomyTerm {
  value: string
  /** Localized in the CMS. */
  label: string
}

export interface CatalogSortSpec {
  /** `publishedAt`, `title`, `sortOrder` or a metadata field name marked sortable. */
  field: string
  direction: 'asc' | 'desc'
}

/** Catalog document as consumed by the portal (localized fields resolved). */
export interface CatalogView {
  id: number | string
  key: string
  slug: string
  title: string
  description?: string | null
  listLayout: ListLayout
  enableDetailPage: boolean
  enableSiblingNav: boolean
  defaultGroupByField?: string | null
  defaultSort?: CatalogSortSpec | null
  pageSize?: number | null
  fieldSchema: CatalogFieldDef[]
  taxonomy: CatalogTaxonomyTerm[]
  /** Committee members may author entries in this catalog (scientific catalogs). */
  committeeEditable?: boolean
  enableRss?: boolean
  seoDefaults?: { titleTemplate?: string | null; description?: string | null } | null
}

export type MetadataValue =
  | string
  | number
  | boolean
  | null
  | LocalizedValue<string>
  | AssetRef

/** `entries.metadata`: keys are `CatalogFieldDef.name`. Shape per type:
 * text/url/select/date(ISO yyyy-mm-dd) -> string, number -> number, boolean -> boolean,
 * localized_text -> { fa?: string, en?: string }, asset -> AssetRef. */
export type EntryMetadata = Record<string, MetadataValue>

export const WORKFLOW_STATUSES = ['draft', 'review', 'published'] as const
export type WorkflowStatus = (typeof WORKFLOW_STATUSES)[number]

/** Entry document as consumed by the portal (localized fields resolved). */
export interface EntryView {
  id: number | string
  catalog: number | string | CatalogView
  title: string
  slug: string
  excerpt?: string | null
  coverAsset?: AssetRef | null
  bodyMdx?: string | null
  metadata: EntryMetadata
  taxonomyTerms?: string[] | null
  sortOrder?: number | null
  featured?: boolean | null
  publishedAt?: string | null
  workflowStatus?: WorkflowStatus | null
  seo?: SeoData | null
  updatedAt?: string
  createdAt?: string
}
