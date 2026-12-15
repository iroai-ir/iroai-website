import type { Block } from 'payload'
import { assetRefField } from '../fields/assetRef'
import { headingField } from './shared'

export const StatsBlock: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: { en: 'Stats', fa: 'آمار' }, plural: { en: 'Stats', fa: 'آمار' } },
  fields: [
    headingField(),
    {
      name: 'variant',
      type: 'select',
      required: true,
      defaultValue: 'strip',
      label: { en: 'Variant', fa: 'گونه' },
      options: [
        { label: { en: 'Strip', fa: 'نواری' }, value: 'strip' },
        { label: { en: 'Grid', fa: 'شبکه‌ای' }, value: 'grid' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { en: 'Metrics', fa: 'شاخص‌ها' },
      fields: [
        assetRefField({ name: 'icon', kind: 'image', label: { en: 'Icon', fa: 'نماد' } }),
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true, localized: true, label: { en: 'Value', fa: 'مقدار' } },
            { name: 'label', type: 'text', required: true, localized: true, label: { en: 'Label', fa: 'برچسب' } },
            { name: 'note', type: 'text', localized: true, label: { en: 'Note', fa: 'یادداشت' } },
          ],
        },
      ],
    },
  ],
}
