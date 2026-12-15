import type { CollectionConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { hasPermission, hiddenUnless, isAuthenticated } from '../access/roles'
import { auditTrail } from '../hooks/auditTrail'
import { revalidateCollection } from '../hooks/revalidate'
import { ADMIN_GROUPS } from './groups'

const audit = auditTrail('redirects')
const revalidate = revalidateCollection(() => [CACHE_TAGS.redirects])

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: { en: 'Redirect', fa: 'تغییر مسیر' }, plural: { en: 'Redirects', fa: 'تغییر مسیرها' } },
  admin: {
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'statusCode', 'enabled'],
    group: ADMIN_GROUPS.settings,
    hidden: hiddenUnless('redirects.manage'),
  },
  access: {
    read: isAuthenticated,
    create: hasPermission('redirects.manage'),
    update: hasPermission('redirects.manage'),
    delete: hasPermission('redirects.manage'),
  },
  hooks: {
    afterChange: [audit.afterChange, revalidate.afterChange],
    afterDelete: [audit.afterDelete, revalidate.afterDelete],
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: { en: 'From path', fa: 'از مسیر' },
      admin: { description: { en: 'Path starting with /, e.g. /fa/old-page', fa: 'مسیری که با / آغاز می‌شود' } },
      validate: (value: unknown) =>
        typeof value === 'string' && /^\/(?!\/)\S*$/.test(value) ? true : 'Must be a path starting with /.',
      hooks: {
        beforeValidate: [({ value }) => (typeof value === 'string' && value.length > 1 ? value.trim().replace(/\/+$/, '') : value)],
      },
    },
    {
      name: 'to',
      type: 'text',
      required: true,
      label: { en: 'To', fa: 'به' },
      validate: (value: unknown) =>
        typeof value === 'string' && /^(https?:\/\/\S+|\/(?!\/)\S*)$/.test(value.trim())
          ? true
          : 'Must be a path starting with / or an http(s) URL.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'statusCode',
          type: 'select',
          required: true,
          defaultValue: '301',
          label: { en: 'Status code', fa: 'کد وضعیت' },
          options: [
            { label: { en: '301 Permanent', fa: '۳۰۱ دائمی' }, value: '301' },
            { label: { en: '302 Temporary', fa: '۳۰۲ موقت' }, value: '302' },
          ],
        },
        { name: 'enabled', type: 'checkbox', defaultValue: true, label: { en: 'Enabled', fa: 'فعال' } },
      ],
    },
  ],
}
