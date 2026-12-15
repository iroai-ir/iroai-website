import type { Block } from 'payload'
import { ctasField, headingField } from './shared'

export const CtaBannerBlock: Block = {
  slug: 'ctaBanner',
  interfaceName: 'CtaBannerBlock',
  labels: { singular: { en: 'Call to action', fa: 'فراخوان' }, plural: { en: 'Calls to action', fa: 'فراخوان‌ها' } },
  fields: [
    {
      name: 'tone',
      type: 'select',
      required: true,
      defaultValue: 'notice',
      label: { en: 'Tone', fa: 'لحن' },
      options: [
        { label: { en: 'Info', fa: 'اطلاع' }, value: 'info' },
        { label: { en: 'Notice', fa: 'اطلاعیه' }, value: 'notice' },
        { label: { en: 'Official', fa: 'رسمی' }, value: 'official' },
        { label: { en: 'Warning', fa: 'هشدار' }, value: 'warning' },
      ],
    },
    headingField('eyebrow'),
    { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
    { name: 'body', type: 'textarea', localized: true, label: { en: 'Body', fa: 'متن' } },
    ctasField(),
  ],
}
