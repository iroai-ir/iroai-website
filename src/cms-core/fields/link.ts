import type { Field } from 'payload'

export interface LinkFieldsOptions {
  /** Require a label (default true). */
  requireLabel?: boolean
  /** Optional link: no default type and nothing required (empty type = no link). */
  optional?: boolean
  /** Include the description field (dropdown panels). */
  withDescription?: boolean
}

type LinkSiblings = { type?: string }

/** Field rows for a `LinkRef` (see contracts/links.ts). Use inside a group, array row or block. */
export function linkFields({
  requireLabel = true,
  optional = false,
  withDescription = true,
}: LinkFieldsOptions = {}): Field[] {
  const fields: Field[] = [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          label: { en: 'Link type', fa: 'نوع پیوند' },
          required: !optional,
          defaultValue: optional ? undefined : 'page',
          options: [
            { label: { en: 'Page', fa: 'صفحه' }, value: 'page' },
            { label: { en: 'Catalog', fa: 'فهرست' }, value: 'catalog' },
            { label: { en: 'Entry', fa: 'مدخل' }, value: 'entry' },
            { label: { en: 'Custom URL', fa: 'نشانی دلخواه' }, value: 'custom' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'label',
          type: 'text',
          label: { en: 'Label', fa: 'برچسب' },
          localized: true,
          required: requireLabel && !optional,
          admin: { width: '67%' },
        },
      ],
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      label: { en: 'Page', fa: 'صفحه' },
      admin: { condition: (_, s: LinkSiblings) => s?.type === 'page' },
    },
    {
      name: 'catalog',
      type: 'relationship',
      relationTo: 'catalogs',
      label: { en: 'Catalog', fa: 'فهرست' },
      admin: { condition: (_, s: LinkSiblings) => s?.type === 'catalog' },
    },
    {
      name: 'entry',
      type: 'relationship',
      relationTo: 'entries',
      label: { en: 'Entry', fa: 'مدخل' },
      admin: { condition: (_, s: LinkSiblings) => s?.type === 'entry' },
    },
    {
      name: 'url',
      type: 'text',
      label: { en: 'URL', fa: 'نشانی' },
      localized: true,
      admin: {
        condition: (_, s: LinkSiblings) => s?.type === 'custom',
        description: { en: 'https://... or a path such as /contact', fa: 'https://... یا مسیری مانند /contact' },
      },
      validate: (value: unknown, { siblingData }: { siblingData: LinkSiblings }) => {
        if (siblingData?.type !== 'custom') return true
        if (typeof value !== 'string' || !value.trim()) return 'A URL is required for custom links.'
        return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/.test(value.trim()) ? true : 'Use an absolute URL or a path starting with /.'
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'query',
          type: 'text',
          label: { en: 'Query string', fa: 'پارامترهای نشانی' },
          admin: {
            width: '67%',
            condition: (_, s: LinkSiblings) => s?.type === 'page' || s?.type === 'catalog',
            placeholder: 'category=reports',
          },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: { en: 'Open in new tab', fa: 'باز شدن در زبانه جدید' },
          admin: { width: '33%' },
        },
      ],
    },
  ]
  if (withDescription) {
    fields.push({
      name: 'description',
      type: 'text',
      label: { en: 'Description', fa: 'توضیح' },
      localized: true,
    })
  }
  return fields
}
