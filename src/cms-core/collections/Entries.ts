import type { CollectionConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { WORKFLOW_STATUSES } from '@/contracts/catalog'
import { entriesCreate, entriesUpdate } from '../access/entries'
import { hasPermission, hiddenUnless, publishedOrAuthenticated, reqCan } from '../access/roles'
import { entryBeforeChange, entryGuardUnpublish } from '../catalog/entryHooks'
import { loadCatalog, relationId } from '../catalog/load'
import { assetRefField } from '../fields/assetRef'
import { mdxField } from '../fields/mdx'
import { seoGroup } from '../fields/seo'
import { slugField } from '../fields/slug'
import { auditTrail } from '../hooks/auditTrail'
import { revalidateCollection } from '../hooks/revalidate'
import { entryPreviewUrl } from '../preview'
import { ADMIN_GROUPS } from './groups'

const WORKFLOW_LABELS = {
  draft: { en: 'Draft', fa: 'پیش‌نویس' },
  review: { en: 'In review', fa: 'در انتظار بازبینی' },
  published: { en: 'Published', fa: 'منتشرشده' },
} as const

const audit = auditTrail('entries')
const revalidate = revalidateCollection(async ({ doc, previousDoc, req }) => {
  const tags: string[] = [CACHE_TAGS.entries]
  if (doc.id !== undefined) tags.push(CACHE_TAGS.entry(doc.id))
  const ids = new Set([relationId(doc.catalog), relationId(previousDoc?.catalog)].filter((id) => id !== undefined))
  for (const id of ids) {
    const fromDoc = doc.catalog && typeof doc.catalog === 'object' ? (doc.catalog as { key?: string }).key : undefined
    const key = fromDoc && relationId(doc.catalog) === id ? fromDoc : (await loadCatalog(req, id))?.key
    if (key) tags.push(CACHE_TAGS.catalog(key))
  }
  return tags
})

export const Entries: CollectionConfig = {
  slug: 'entries',
  labels: { singular: { en: 'Entry', fa: 'مدخل' }, plural: { en: 'Entries', fa: 'مدخل‌ها' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'catalog', 'workflowStatus', 'publishedAt', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    group: ADMIN_GROUPS.content,
    hidden: hiddenUnless('entries.write', 'entries.writeScientific'),
    livePreview: { url: entryPreviewUrl },
    preview: (doc, { locale, req }) => entryPreviewUrl({ data: doc, locale, req }),
  },
  versions: {
    drafts: { autosave: false },
    maxPerDoc: 50,
  },
  access: {
    read: publishedOrAuthenticated,
    readVersions: ({ req }) => !!req.user,
    create: entriesCreate,
    update: entriesUpdate,
    delete: hasPermission('entries.delete'),
  },
  hooks: {
    beforeChange: [entryBeforeChange],
    afterChange: [entryGuardUnpublish, audit.afterChange, revalidate.afterChange],
    afterDelete: [audit.afterDelete, revalidate.afterDelete],
  },
  fields: [
    {
      name: 'catalog',
      type: 'relationship',
      relationTo: 'catalogs',
      required: true,
      index: true,
      label: { en: 'Catalog', fa: 'فهرست' },
      admin: { position: 'sidebar' },
    },
    { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
    slugField(),
    { name: 'excerpt', type: 'textarea', localized: true, label: { en: 'Excerpt', fa: 'چکیده' } },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Content', fa: 'محتوا' },
          fields: [
            assetRefField({ name: 'coverAsset', label: { en: 'Cover image', fa: 'تصویر شاخص' }, kind: 'image' }),
            mdxField({ name: 'bodyMdx', label: { en: 'Body', fa: 'متن' }, localized: true }),
          ],
        },
        {
          label: { en: 'Metadata', fa: 'فراداده' },
          fields: [
            {
              name: 'metadata',
              type: 'json',
              label: { en: 'Metadata', fa: 'فراداده' },
              defaultValue: {},
              admin: {
                components: { Field: '/cms-core/admin/DynamicMetadataField#DynamicMetadataField' },
              },
            },
            {
              name: 'taxonomyTerms',
              type: 'text',
              hasMany: true,
              label: { en: 'Taxonomy terms', fa: 'دسته‌بندی‌ها' },
              admin: {
                components: { Field: '/cms-core/admin/TaxonomyTermsField#TaxonomyTermsField' },
              },
            },
          ],
        },
        { label: { en: 'SEO', fa: 'سئو' }, fields: [seoGroup()] },
      ],
    },
    {
      name: 'workflowStatus',
      type: 'select',
      defaultValue: 'draft',
      index: true,
      label: { en: 'Workflow status', fa: 'وضعیت گردش کار' },
      options: WORKFLOW_STATUSES.map((value) => ({ label: WORKFLOW_LABELS[value], value })),
      filterOptions: ({ options, req }) =>
        !req.user || reqCan(req, 'entries.publish')
          ? options
          : options.filter((o) => (typeof o === 'string' ? o : o.value) !== 'published'),
      admin: {
        position: 'sidebar',
        description: { en: 'Set to "Published" automatically when the entry is published.', fa: 'هنگام انتشار به‌طور خودکار «منتشرشده» می‌شود.' },
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      index: true,
      label: { en: 'Published at', fa: 'تاریخ انتشار' },
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    { name: 'sortOrder', type: 'number', label: { en: 'Sort order', fa: 'ترتیب' }, admin: { position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, label: { en: 'Featured', fa: 'برگزیده' }, admin: { position: 'sidebar' } },
  ],
}
