import type { Block } from 'payload'
import { assetRefField } from '../fields/assetRef'
import { mdxField } from '../fields/mdx'
import { ctasField, headingField } from './shared'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: { en: 'Hero', fa: 'سربرگ اصلی' }, plural: { en: 'Heroes', fa: 'سربرگ‌های اصلی' } },
  fields: [
    {
      name: 'variant',
      type: 'select',
      required: true,
      defaultValue: 'institutional-editorial',
      label: { en: 'Variant', fa: 'گونه' },
      options: [
        { label: { en: 'Institutional editorial', fa: 'رسمی - تحریریه' }, value: 'institutional-editorial' },
        { label: { en: 'Split visual', fa: 'دوستونی با تصویر' }, value: 'split-visual' },
        { label: { en: 'Academic banner', fa: 'بنر دانشگاهی' }, value: 'academic-banner' },
      ],
    },
    headingField('eyebrow'),
    { name: 'headline', type: 'text', required: true, localized: true, label: { en: 'Headline', fa: 'تیتر' } },
    { name: 'subtitle', type: 'textarea', localized: true, label: { en: 'Subtitle', fa: 'زیرعنوان' } },
    ctasField(),
    assetRefField({
      name: 'backgroundImage',
      kind: 'image',
      label: { en: 'Decorative background', fa: 'تصویر پس‌زمینه' },
      admin: {
        description: {
          en: 'Use a transparent pattern. The theme applies its accent color and mirrors it in RTL.',
          fa: 'از نقش شفاف استفاده کنید. رنگ و جهت نقش با پوسته و زبان هماهنگ می‌شود.',
        },
      },
    }),
    {
      name: 'panel',
      type: 'group',
      label: { en: 'Side panel', fa: 'پنل کناری' },
      fields: [
        {
          name: 'kind',
          type: 'select',
          defaultValue: 'none',
          label: { en: 'Panel type', fa: 'نوع پنل' },
          options: [
            { label: { en: 'None', fa: 'هیچ' }, value: 'none' },
            { label: { en: 'Notice', fa: 'اطلاعیه' }, value: 'notice' },
            { label: { en: 'Key dates', fa: 'تاریخ‌های مهم' }, value: 'keyDates' },
            { label: { en: 'Emblem', fa: 'نشان' }, value: 'emblem' },
          ],
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          label: { en: 'Panel title', fa: 'عنوان پنل' },
          admin: { condition: (_, s) => s?.kind && s.kind !== 'none' },
        },
        mdxField({
          name: 'bodyMdx',
          label: { en: 'Panel body', fa: 'متن پنل' },
          localized: true,
          admin: { condition: (_, s) => s?.kind === 'notice' },
        }),
        {
          name: 'items',
          type: 'array',
          label: { en: 'Items', fa: 'موارد' },
          admin: { condition: (_, s) => s?.kind === 'keyDates' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true, localized: true, label: { en: 'Label', fa: 'برچسب' } },
                { name: 'value', type: 'text', required: true, localized: true, label: { en: 'Value', fa: 'مقدار' } },
                { name: 'href', type: 'text', label: { en: 'Link', fa: 'پیوند' } },
              ],
            },
          ],
        },
        assetRefField({
          name: 'image',
          label: { en: 'Image', fa: 'تصویر' },
          kind: 'image',
          admin: { condition: (_, s) => s?.kind === 'emblem' },
        }),
      ],
    },
  ],
}
