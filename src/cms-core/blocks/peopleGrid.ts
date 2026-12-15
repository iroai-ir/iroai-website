import type { Block } from 'payload'
import { assetRefField } from '../fields/assetRef'
import { headingField, introField } from './shared'

export const PeopleGridBlock: Block = {
  slug: 'peopleGrid',
  interfaceName: 'PeopleGridBlock',
  labels: { singular: { en: 'People grid', fa: 'فهرست افراد' }, plural: { en: 'People grids', fa: 'فهرست‌های افراد' } },
  fields: [
    headingField(),
    introField,
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'manual',
          label: { en: 'Source', fa: 'منبع' },
          options: [
            { label: { en: 'Manual', fa: 'دستی' }, value: 'manual' },
            { label: { en: 'Catalog', fa: 'فهرست' }, value: 'catalog' },
          ],
        },
        {
          name: 'columns',
          type: 'select',
          required: true,
          defaultValue: '4',
          label: { en: 'Columns', fa: 'ستون‌ها' },
          options: [
            { label: '3', value: '3' },
            { label: '4', value: '4' },
          ],
        },
      ],
    },
    {
      name: 'catalog',
      type: 'relationship',
      relationTo: 'catalogs',
      label: { en: 'Catalog', fa: 'فهرست' },
      admin: { condition: (_, s) => s?.source === 'catalog' },
    },
    {
      type: 'row',
      admin: { condition: (_, s) => s?.source === 'catalog' },
      fields: [
        { name: 'metadataField', type: 'text', label: { en: 'Metadata field', fa: 'فیلد فراداده' } },
        { name: 'metadataValue', type: 'text', label: { en: 'Metadata value', fa: 'مقدار فراداده' } },
      ],
    },
    {
      name: 'people',
      type: 'array',
      label: { en: 'People', fa: 'افراد' },
      admin: { condition: (_, s) => s?.source !== 'catalog' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, localized: true, label: { en: 'Name', fa: 'نام' } },
            { name: 'role', type: 'text', localized: true, label: { en: 'Role', fa: 'سمت' } },
            { name: 'affiliation', type: 'text', localized: true, label: { en: 'Affiliation', fa: 'وابستگی' } },
          ],
        },
        assetRefField({ name: 'avatar', label: { en: 'Photo', fa: 'تصویر' }, kind: 'image' }),
        { name: 'profileUrl', type: 'text', label: { en: 'Profile URL', fa: 'نشانی نمایه' } },
      ],
    },
  ],
}
