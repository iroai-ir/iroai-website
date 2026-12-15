import type { Block } from 'payload'

export const SpacerDividerBlock: Block = {
  slug: 'spacerDivider',
  interfaceName: 'SpacerDividerBlock',
  labels: { singular: { en: 'Spacer / divider', fa: 'فاصله / جداکننده' }, plural: { en: 'Spacers', fa: 'فاصله‌ها' } },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'size',
          type: 'select',
          required: true,
          defaultValue: 'md',
          label: { en: 'Size', fa: 'اندازه' },
          options: ['sm', 'md', 'lg', 'xl'].map((value) => ({ label: value.toUpperCase(), value })),
        },
        {
          name: 'rule',
          type: 'select',
          required: true,
          defaultValue: 'hairline',
          label: { en: 'Rule', fa: 'خط' },
          options: [
            { label: { en: 'None', fa: 'بدون خط' }, value: 'none' },
            { label: { en: 'Hairline', fa: 'باریک' }, value: 'hairline' },
            { label: { en: 'Strong', fa: 'پررنگ' }, value: 'strong' },
            { label: { en: 'Accent', fa: 'تأکیدی' }, value: 'accent' },
          ],
        },
      ],
    },
  ],
}
