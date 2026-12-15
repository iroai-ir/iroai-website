import type { Block } from 'payload'
import { mdxField } from '../fields/mdx'
import { headingField } from './shared'

export const MdxSectionBlock: Block = {
  slug: 'mdxSection',
  interfaceName: 'MdxSectionBlock',
  labels: { singular: { en: 'MDX section', fa: 'بخش متنی' }, plural: { en: 'MDX sections', fa: 'بخش‌های متنی' } },
  fields: [
    headingField('eyebrow'),
    headingField(),
    mdxField({ name: 'body', label: { en: 'Body', fa: 'متن' }, localized: true, required: true }),
    {
      type: 'row',
      fields: [
        {
          name: 'width',
          type: 'select',
          required: true,
          defaultValue: 'prose',
          label: { en: 'Width', fa: 'عرض' },
          options: [
            { label: { en: 'Prose', fa: 'متنی' }, value: 'prose' },
            { label: { en: 'Wide', fa: 'عریض' }, value: 'wide' },
            { label: { en: 'Full', fa: 'تمام‌عرض' }, value: 'full' },
          ],
        },
        { name: 'showToc', type: 'checkbox', label: { en: 'Show table of contents', fa: 'نمایش فهرست مطالب' } },
      ],
    },
  ],
}
