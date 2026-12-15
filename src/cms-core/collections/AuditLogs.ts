import type { CollectionConfig } from 'payload'
import { hasPermission, hiddenUnless, nobody } from '../access/roles'
import { AUDIT_ACTIONS } from '../hooks/auditTrail'
import { ADMIN_GROUPS } from './groups'

/** Immutable audit trail. Rows are written by hooks with `overrideAccess`. */
export const AuditLogs: CollectionConfig = {
  slug: 'audit-logs',
  labels: { singular: { en: 'Audit log', fa: 'رویداد ممیزی' }, plural: { en: 'Audit logs', fa: 'گزارش ممیزی' } },
  admin: {
    useAsTitle: 'summary',
    defaultColumns: ['createdAt', 'action', 'resource', 'resourceId', 'actorEmail', 'summary'],
    group: ADMIN_GROUPS.system,
    hidden: hiddenUnless('audit.read'),
    disableCopyToLocale: true,
  },
  access: {
    read: hasPermission('audit.read'),
    create: nobody,
    update: nobody,
    delete: nobody,
  },
  defaultSort: '-createdAt',
  timestamps: true,
  fields: [
    { name: 'actor', type: 'relationship', relationTo: 'users', label: { en: 'Actor', fa: 'کاربر' }, index: true },
    { name: 'actorEmail', type: 'text', label: { en: 'Actor email', fa: 'ایمیل کاربر' } },
    {
      name: 'action',
      type: 'select',
      required: true,
      index: true,
      label: { en: 'Action', fa: 'کنش' },
      options: AUDIT_ACTIONS.map((value) => ({ label: value, value })),
    },
    { name: 'resource', type: 'text', required: true, index: true, label: { en: 'Resource', fa: 'منبع' } },
    { name: 'resourceId', type: 'text', index: true, label: { en: 'Resource ID', fa: 'شناسه' } },
    { name: 'summary', type: 'text', label: { en: 'Summary', fa: 'خلاصه' } },
    { name: 'diff', type: 'json', label: { en: 'Changes', fa: 'تغییرات' } },
  ],
}
