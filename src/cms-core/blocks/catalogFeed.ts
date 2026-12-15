import type { Block } from 'payload'
import { LIST_LAYOUTS } from '@/contracts/catalog'
import { headingField, introField } from './shared'

export const CatalogFeedBlock: Block = {
  slug: 'catalogFeed',
  interfaceName: 'CatalogFeedBlock',
  labels: { singular: { en: 'Catalog feed', fa: 'فید فهرست' }, plural: { en: 'Catalog feeds', fa: 'فیدهای فهرست' } },
  fields: [
    headingField(),
    introField,
    {
      name: 'catalog',
      type: 'relationship',
      relationTo: 'catalogs',
      required: true,
      label: { en: 'Catalog', fa: 'فهرست' },
    },
    {
      type: 'row',
      fields: [
        { name: 'taxonomyTerm', type: 'text', label: { en: 'Taxonomy term', fa: 'برچسب دسته‌بندی' } },
        { name: 'metadataField', type: 'text', label: { en: 'Metadata field', fa: 'فیلد فراداده' } },
        { name: 'metadataValue', type: 'text', label: { en: 'Metadata value', fa: 'مقدار فراداده' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'limit',
          type: 'number',
          required: true,
          defaultValue: 6,
          min: 1,
          max: 48,
          label: { en: 'Items', fa: 'تعداد' },
        },
        {
          name: 'layout',
          type: 'select',
          defaultValue: 'auto',
          label: { en: 'Layout', fa: 'چیدمان' },
          options: [{ label: { en: 'Catalog default', fa: 'پیش‌فرض فهرست' }, value: 'auto' }, ...LIST_LAYOUTS.map((value) => ({ label: value, value }))],
        },
        { name: 'featuredOnly', type: 'checkbox', label: { en: 'Featured only', fa: 'فقط برگزیده‌ها' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'showViewAll', type: 'checkbox', defaultValue: true, label: { en: 'Show "view all"', fa: 'نمایش «مشاهده همه»' } },
        {
          name: 'viewAllLabel',
          type: 'text',
          localized: true,
          label: { en: '"View all" label', fa: 'برچسب «مشاهده همه»' },
          admin: { condition: (_, s) => !!s?.showViewAll },
        },
      ],
    },
  ],
}
