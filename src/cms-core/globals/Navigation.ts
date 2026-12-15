import type { GlobalConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { SOCIAL_PLATFORMS } from '@/contracts/links'
import { anyone, hasPermission, hiddenUnless } from '../access/roles'
import { ADMIN_GROUPS } from '../collections/groups'
import { linkFields } from '../fields/link'
import { auditGlobal } from '../hooks/auditTrail'
import { revalidateGlobal } from '../hooks/revalidate'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: { en: 'Navigation', fa: 'ناوبری' },
  admin: { group: ADMIN_GROUPS.structure, hidden: hiddenUnless('navigation.manage') },
  access: { read: anyone, update: hasPermission('navigation.manage') },
  hooks: { afterChange: [auditGlobal('navigation'), revalidateGlobal(CACHE_TAGS.navigation)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Header', fa: 'سرصفحه' },
          fields: [
            {
              name: 'header',
              type: 'array',
              label: { en: 'Header menu', fa: 'منوی سرصفحه' },
              labels: { singular: { en: 'Menu item', fa: 'مورد منو' }, plural: { en: 'Menu items', fa: 'موارد منو' } },
              admin: { initCollapsed: true },
              fields: [
                ...linkFields(),
                {
                  name: 'children',
                  type: 'array',
                  label: { en: 'Submenu', fa: 'زیرمنو' },
                  labels: { singular: { en: 'Link', fa: 'پیوند' }, plural: { en: 'Links', fa: 'پیوندها' } },
                  admin: { initCollapsed: true },
                  fields: linkFields(),
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Footer', fa: 'پانویس' },
          fields: [
            {
              name: 'footerColumns',
              type: 'array',
              label: { en: 'Footer columns', fa: 'ستون‌های پانویس' },
              labels: { singular: { en: 'Column', fa: 'ستون' }, plural: { en: 'Columns', fa: 'ستون‌ها' } },
              maxRows: 6,
              fields: [
                { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
                {
                  name: 'links',
                  type: 'array',
                  label: { en: 'Links', fa: 'پیوندها' },
                  admin: { initCollapsed: true },
                  fields: linkFields({ withDescription: false }),
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Contact & social', fa: 'تماس و شبکه‌های اجتماعی' },
          fields: [
            {
              name: 'contact',
              type: 'group',
              label: { en: 'Contact', fa: 'تماس' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'email', type: 'email', label: { en: 'Email', fa: 'ایمیل' } },
                    { name: 'phone', type: 'text', label: { en: 'Phone', fa: 'تلفن' } },
                  ],
                },
                { name: 'address', type: 'textarea', localized: true, label: { en: 'Address', fa: 'نشانی' } },
                { name: 'hours', type: 'text', localized: true, label: { en: 'Office hours', fa: 'ساعات کاری' } },
              ],
            },
            {
              name: 'social',
              type: 'array',
              label: { en: 'Social links', fa: 'شبکه‌های اجتماعی' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      label: { en: 'Platform', fa: 'بستر' },
                      options: SOCIAL_PLATFORMS.map((value) => ({ label: value, value })),
                    },
                    { name: 'url', type: 'text', required: true, label: { en: 'URL', fa: 'نشانی' } },
                    { name: 'label', type: 'text', label: { en: 'Label', fa: 'برچسب' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
