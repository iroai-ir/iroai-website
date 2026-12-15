import {
  APIError,
  ValidationError,
  type CollectionBeforeChangeHook,
  type CollectionBeforeDeleteHook,
  type CollectionConfig,
} from 'payload'
import { CATALOG_FIELD_TYPES, LIST_LAYOUTS } from '@/contracts/catalog'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { anyone, hasPermission, hiddenUnless } from '../access/roles'
import { slugsByLocale, topLevelSlugTaken } from '../catalog/topLevelSlug'
import { validateFieldSchema } from '../catalog/validator'
import { slugField } from '../fields/slug'
import { auditTrail } from '../hooks/auditTrail'
import { revalidateCollection } from '../hooks/revalidate'
import { ADMIN_GROUPS } from './groups'

const FIELD_TYPE_LABELS: Record<(typeof CATALOG_FIELD_TYPES)[number], { en: string; fa: string }> = {
  text: { en: 'Text', fa: 'متن' },
  localized_text: { en: 'Bilingual text', fa: 'متن دوزبانه' },
  number: { en: 'Number', fa: 'عدد' },
  date: { en: 'Date', fa: 'تاریخ' },
  boolean: { en: 'Yes / no', fa: 'بله / خیر' },
  select: { en: 'Select', fa: 'گزینه‌ای' },
  url: { en: 'URL', fa: 'نشانی' },
  asset: { en: 'File / image', fa: 'پرونده / تصویر' },
}

const LAYOUT_LABELS: Record<(typeof LIST_LAYOUTS)[number], { en: string; fa: string }> = {
  cards: { en: 'Cards', fa: 'کارت' },
  list: { en: 'List', fa: 'فهرست' },
  timeline: { en: 'Timeline', fa: 'گاه‌شمار' },
  'people-grid': { en: 'People grid', fa: 'شبکه افراد' },
  table: { en: 'Table', fa: 'جدول' },
}

const checkSlug: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  for (const [locale, slug] of slugsByLocale(data.slug, req.locale ?? undefined)) {
    if (await topLevelSlugTaken(req, slug, locale, { collection: 'catalogs', id: originalDoc?.id })) {
      throw new ValidationError(
        { collection: 'catalogs', errors: [{ path: 'slug', message: `The slug "${slug}" is already used by a page or catalog.` }], req },
        req.t,
      )
    }
  }
  return data
}

const preventDeleteWithEntries: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const { totalDocs } = await req.payload.count({
    collection: 'entries',
    where: { catalog: { equals: id } },
    overrideAccess: true,
    req,
  })
  if (totalDocs > 0) {
    throw new APIError(`This catalog still has ${totalDocs} entries. Delete or move them first.`, 400, undefined, true)
  }
}

const audit = auditTrail('catalogs')
const revalidate = revalidateCollection(({ doc, previousDoc }) => {
  const tags: string[] = [CACHE_TAGS.catalogs]
  if (typeof doc.key === 'string') tags.push(CACHE_TAGS.catalog(doc.key))
  if (typeof previousDoc?.key === 'string') tags.push(CACHE_TAGS.catalog(previousDoc.key))
  return tags
})

export const Catalogs: CollectionConfig = {
  slug: 'catalogs',
  labels: { singular: { en: 'Catalog', fa: 'فهرست' }, plural: { en: 'Catalogs', fa: 'فهرست‌ها' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'key', 'listLayout', 'committeeEditable', 'updatedAt'],
    group: ADMIN_GROUPS.structure,
    hidden: hiddenUnless('catalogs.manage'),
  },
  access: {
    read: anyone,
    create: hasPermission('catalogs.manage'),
    update: hasPermission('catalogs.manage'),
    delete: hasPermission('catalogs.manage'),
  },
  hooks: {
    beforeChange: [checkSlug],
    beforeDelete: [preventDeleteWithEntries],
    afterChange: [audit.afterChange, revalidate.afterChange],
    afterDelete: [audit.afterDelete, revalidate.afterDelete],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'General', fa: 'عمومی' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'key',
                  type: 'text',
                  required: true,
                  unique: true,
                  index: true,
                  label: { en: 'Key', fa: 'کلید' },
                  access: { update: () => false },
                  admin: {
                    width: '40%',
                    description: {
                      en: 'Machine identifier (a-z, 0-9, -, _). Cannot be changed later.',
                      fa: 'شناسه ماشینی؛ پس از ایجاد قابل تغییر نیست.',
                    },
                  },
                  validate: (value: unknown) =>
                    typeof value === 'string' && /^[a-z][a-z0-9_-]{0,47}$/.test(value)
                      ? true
                      : 'Use lowercase letters, digits, - or _, starting with a letter.',
                },
                { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' }, admin: { width: '60%' } },
              ],
            },
            { name: 'description', type: 'textarea', localized: true, label: { en: 'Description', fa: 'توضیح' } },
            {
              type: 'row',
              fields: [
                {
                  name: 'listLayout',
                  type: 'select',
                  required: true,
                  defaultValue: 'cards',
                  label: { en: 'List layout', fa: 'چیدمان فهرست' },
                  options: LIST_LAYOUTS.map((value) => ({ label: LAYOUT_LABELS[value], value })),
                },
                { name: 'pageSize', type: 'number', min: 1, max: 200, defaultValue: 20, label: { en: 'Page size', fa: 'تعداد در صفحه' } },
                {
                  name: 'defaultGroupByField',
                  type: 'text',
                  label: { en: 'Group by field', fa: 'گروه‌بندی بر اساس' },
                  admin: { description: { en: 'Optional metadata field name.', fa: 'نام فیلد فراداده (اختیاری)' } },
                },
              ],
            },
            {
              name: 'defaultSort',
              type: 'group',
              label: { en: 'Default sort', fa: 'مرتب‌سازی پیش‌فرض' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'field',
                      type: 'text',
                      defaultValue: 'publishedAt',
                      label: { en: 'Field', fa: 'فیلد' },
                      admin: { description: { en: 'publishedAt, title, sortOrder or a sortable metadata field.', fa: 'publishedAt، title، sortOrder یا فیلد فراداده' } },
                    },
                    {
                      name: 'direction',
                      type: 'select',
                      defaultValue: 'desc',
                      label: { en: 'Direction', fa: 'جهت' },
                      options: [
                        { label: { en: 'Ascending', fa: 'صعودی' }, value: 'asc' },
                        { label: { en: 'Descending', fa: 'نزولی' }, value: 'desc' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Fields', fa: 'فیلدها' },
          description: { en: 'Typed metadata fields shown on every entry of this catalog.', fa: 'فیلدهای فراداده‌ای که برای هر مدخل این فهرست نمایش داده می‌شوند.' },
          fields: [
            {
              name: 'fieldSchema',
              type: 'array',
              label: { en: 'Metadata fields', fa: 'فیلدهای فراداده' },
              labels: { singular: { en: 'Field', fa: 'فیلد' }, plural: { en: 'Fields', fa: 'فیلدها' } },
              admin: {
                initCollapsed: true,
                components: { RowLabel: '/cms-core/admin/FieldSchemaRowLabel#FieldSchemaRowLabel' },
              },
              validate: (value: unknown) => {
                const errors = validateFieldSchema(value)
                return errors.length ? errors.join('\n') : true
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'name',
                      type: 'text',
                      required: true,
                      label: { en: 'Name', fa: 'نام ماشینی' },
                      admin: { width: '30%', placeholder: 'year' },
                    },
                    { name: 'label', type: 'text', required: true, localized: true, label: { en: 'Label', fa: 'برچسب' }, admin: { width: '40%' } },
                    {
                      name: 'type',
                      type: 'select',
                      required: true,
                      defaultValue: 'text',
                      label: { en: 'Type', fa: 'نوع' },
                      options: CATALOG_FIELD_TYPES.map((value) => ({ label: FIELD_TYPE_LABELS[value], value })),
                      admin: { width: '30%' },
                    },
                  ],
                },
                {
                  name: 'options',
                  type: 'array',
                  label: { en: 'Options', fa: 'گزینه‌ها' },
                  admin: { condition: (_, s) => s?.type === 'select' },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'value', type: 'text', required: true, label: { en: 'Value', fa: 'مقدار' } },
                        { name: 'label', type: 'text', required: true, localized: true, label: { en: 'Label', fa: 'برچسب' } },
                      ],
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'required', type: 'checkbox', defaultValue: false, label: { en: 'Required', fa: 'الزامی' } },
                    { name: 'filterable', type: 'checkbox', defaultValue: false, label: { en: 'Filterable', fa: 'قابل فیلتر' } },
                    { name: 'sortable', type: 'checkbox', defaultValue: false, label: { en: 'Sortable', fa: 'قابل مرتب‌سازی' } },
                    { name: 'showInListCard', type: 'checkbox', defaultValue: false, label: { en: 'Show in list', fa: 'نمایش در فهرست' } },
                  ],
                },
                { name: 'helpText', type: 'text', localized: true, label: { en: 'Help text', fa: 'راهنما' } },
              ],
            },
            {
              name: 'taxonomy',
              type: 'array',
              label: { en: 'Taxonomy terms', fa: 'دسته‌بندی‌ها' },
              labels: { singular: { en: 'Term', fa: 'دسته' }, plural: { en: 'Terms', fa: 'دسته‌ها' } },
              validate: (value: unknown) => {
                if (!Array.isArray(value)) return true
                const seen = new Set<string>()
                for (const row of value as { value?: string }[]) {
                  if (!row?.value || !/^[a-zA-Z0-9_-]+$/.test(row.value)) return 'Term values may contain only letters, digits, - and _.'
                  if (seen.has(row.value)) return `Duplicate term "${row.value}".`
                  seen.add(row.value)
                }
                return true
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', type: 'text', required: true, label: { en: 'Value', fa: 'مقدار' } },
                    { name: 'label', type: 'text', required: true, localized: true, label: { en: 'Label', fa: 'برچسب' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'SEO', fa: 'سئو' },
          fields: [
            {
              name: 'seoDefaults',
              type: 'group',
              label: { en: 'SEO defaults', fa: 'پیش‌فرض‌های سئو' },
              fields: [
                {
                  name: 'titleTemplate',
                  type: 'text',
                  localized: true,
                  label: { en: 'Title template', fa: 'الگوی عنوان' },
                  admin: { placeholder: '%s' },
                },
                { name: 'description', type: 'textarea', localized: true, label: { en: 'Default description', fa: 'توضیح پیش‌فرض' } },
              ],
            },
          ],
        },
      ],
    },
    slugField(),
    { name: 'enableDetailPage', type: 'checkbox', defaultValue: true, label: { en: 'Entry detail pages', fa: 'صفحه جزئیات مدخل' }, admin: { position: 'sidebar' } },
    { name: 'enableSiblingNav', type: 'checkbox', defaultValue: false, label: { en: 'Previous / next navigation', fa: 'پیمایش قبلی / بعدی' }, admin: { position: 'sidebar' } },
    {
      name: 'committeeEditable',
      type: 'checkbox',
      defaultValue: false,
      label: { en: 'Committee members may author', fa: 'ویرایش توسط اعضای کمیته' },
      admin: { position: 'sidebar' },
    },
    { name: 'enableRss', type: 'checkbox', defaultValue: true, label: { en: 'RSS feed', fa: 'خوراک RSS' }, admin: { position: 'sidebar' } },
  ],
}
