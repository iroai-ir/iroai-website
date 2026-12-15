import type { Block } from 'payload'
import { linkFields } from '../fields/link'
import { headingField, introField } from './shared'

export const TimelineBlock: Block = {
  slug: 'timeline',
  interfaceName: 'TimelineBlock',
  labels: { singular: { en: 'Timeline', fa: 'گاه‌شمار' }, plural: { en: 'Timelines', fa: 'گاه‌شمارها' } },
  fields: [
    headingField(),
    introField,
    {
      name: 'orientation',
      type: 'select',
      required: true,
      defaultValue: 'vertical',
      label: { en: 'Orientation', fa: 'جهت' },
      options: [
        { label: { en: 'Vertical', fa: 'عمودی' }, value: 'vertical' },
        { label: { en: 'Horizontal', fa: 'افقی' }, value: 'horizontal' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { en: 'Milestones', fa: 'مراحل' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'dateLabel', type: 'text', localized: true, label: { en: 'Date', fa: 'تاریخ' } },
            { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
            {
              name: 'status',
              type: 'select',
              label: { en: 'Status', fa: 'وضعیت' },
              options: [
                { label: { en: 'Done', fa: 'انجام‌شده' }, value: 'done' },
                { label: { en: 'Current', fa: 'جاری' }, value: 'current' },
                { label: { en: 'Upcoming', fa: 'پیش‌رو' }, value: 'upcoming' },
              ],
            },
          ],
        },
        { name: 'description', type: 'textarea', localized: true, label: { en: 'Description', fa: 'توضیح' } },
        {
          name: 'link',
          type: 'group',
          label: { en: 'Link (optional)', fa: 'پیوند (اختیاری)' },
          fields: linkFields({ optional: true, withDescription: false }),
        },
      ],
    },
  ],
}
