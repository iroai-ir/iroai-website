import type { ArrayField, Field } from 'payload'
import { linkFields } from '../fields/link'

export const headingField = (name = 'heading'): Field => ({
  name,
  type: 'text',
  localized: true,
  label: name === 'eyebrow' ? { en: 'Eyebrow', fa: 'برچسب بالای عنوان' } : { en: 'Heading', fa: 'عنوان' },
})

export const introField: Field = {
  name: 'intro',
  type: 'textarea',
  localized: true,
  label: { en: 'Introduction', fa: 'مقدمه' },
}

/** `CtaLink[]` array. */
export function ctasField(maxRows = 3): ArrayField {
  return {
    name: 'ctas',
    type: 'array',
    label: { en: 'Buttons', fa: 'دکمه‌ها' },
    labels: { singular: { en: 'Button', fa: 'دکمه' }, plural: { en: 'Buttons', fa: 'دکمه‌ها' } },
    maxRows,
    fields: [
      ...linkFields({ withDescription: false }),
      {
        name: 'variant',
        type: 'select',
        label: { en: 'Style', fa: 'سبک' },
        defaultValue: 'primary',
        options: [
          { label: { en: 'Primary', fa: 'اصلی' }, value: 'primary' },
          { label: { en: 'Secondary', fa: 'ثانویه' }, value: 'secondary' },
          { label: { en: 'Text link', fa: 'پیوند متنی' }, value: 'link' },
        ],
      },
    ],
  }
}
