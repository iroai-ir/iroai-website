import type { Block } from 'payload'
import { mdxField } from '../fields/mdx'
import { headingField } from './shared'

export const FaqBlock: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: { en: 'FAQ', fa: 'پرسش‌های متداول' }, plural: { en: 'FAQs', fa: 'پرسش‌های متداول' } },
  fields: [
    headingField(),
    { name: 'emitJsonLd', type: 'checkbox', defaultValue: true, label: { en: 'Emit FAQ structured data', fa: 'داده ساختاریافته FAQ' } },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      label: { en: 'Questions', fa: 'پرسش‌ها' },
      fields: [
        { name: 'question', type: 'text', required: true, localized: true, label: { en: 'Question', fa: 'پرسش' } },
        mdxField({ name: 'answerMdx', label: { en: 'Answer', fa: 'پاسخ' }, localized: true, required: true }),
      ],
    },
  ],
}
