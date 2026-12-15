import type { Block } from 'payload'
import { assetRefField } from '../fields/assetRef'
import { headingField } from './shared'

export const DownloadsBlock: Block = {
  slug: 'downloads',
  interfaceName: 'DownloadsBlock',
  labels: { singular: { en: 'Downloads', fa: 'بارگیری‌ها' }, plural: { en: 'Downloads', fa: 'بارگیری‌ها' } },
  fields: [
    headingField(),
    {
      name: 'variant',
      type: 'select',
      required: true,
      defaultValue: 'table',
      label: { en: 'Variant', fa: 'گونه' },
      options: [
        { label: { en: 'Table', fa: 'جدول' }, value: 'table' },
        { label: { en: 'List', fa: 'فهرست' }, value: 'list' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { en: 'Files', fa: 'پرونده‌ها' },
      fields: [
        { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
        { name: 'description', type: 'textarea', localized: true, label: { en: 'Description', fa: 'توضیح' } },
        assetRefField({ name: 'asset', label: { en: 'File', fa: 'پرونده' }, kind: 'file' }),
        {
          type: 'row',
          fields: [
            { name: 'url', type: 'text', label: { en: 'External URL', fa: 'نشانی بیرونی' } },
            { name: 'format', type: 'text', label: { en: 'Format', fa: 'قالب' } },
            { name: 'size', type: 'text', label: { en: 'Size', fa: 'حجم' } },
            { name: 'dateLabel', type: 'text', localized: true, label: { en: 'Date', fa: 'تاریخ' } },
          ],
        },
      ],
    },
  ],
}
