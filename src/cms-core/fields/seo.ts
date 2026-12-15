import type { GroupField } from 'payload'
import { assetRefField } from './assetRef'

/** Localized SEO group (`SeoData`). */
export function seoGroup(name = 'seo'): GroupField {
  return {
    name,
    type: 'group',
    label: { en: 'SEO', fa: 'سئو' },
    fields: [
      { name: 'title', type: 'text', localized: true, label: { en: 'Meta title', fa: 'عنوان متا' } },
      {
        name: 'description',
        type: 'textarea',
        localized: true,
        label: { en: 'Meta description', fa: 'توضیح متا' },
      },
      assetRefField({ name: 'ogImage', label: { en: 'Social image', fa: 'تصویر اشتراک‌گذاری' }, kind: 'image' }),
      { name: 'noIndex', type: 'checkbox', label: { en: 'Hide from search engines', fa: 'عدم نمایه‌سازی' } },
    ],
  }
}
