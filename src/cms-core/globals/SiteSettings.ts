import type { GlobalConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { DEFAULT_LOCALE, LOCALES, LOCALE_LABEL } from '@/contracts/locales'
import { anyone, hasPermission, hiddenUnless } from '../access/roles'
import { ADMIN_GROUPS } from '../collections/groups'
import { assetRefField } from '../fields/assetRef'
import { auditGlobal } from '../hooks/auditTrail'
import { revalidateGlobal } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { en: 'Site settings', fa: 'تنظیمات سایت' },
  admin: { group: ADMIN_GROUPS.settings, hidden: hiddenUnless('settings.manage') },
  access: { read: anyone, update: hasPermission('settings.manage') },
  hooks: { afterChange: [auditGlobal('site-settings'), revalidateGlobal(CACHE_TAGS.settings)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Identity', fa: 'هویت' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'siteName', type: 'text', required: true, localized: true, defaultValue: 'Portal', label: { en: 'Site name', fa: 'نام سایت' } },
                { name: 'siteShortName', type: 'text', localized: true, label: { en: 'Short name', fa: 'نام کوتاه' } },
              ],
            },
            { name: 'tagline', type: 'text', localized: true, label: { en: 'Tagline', fa: 'شعار' } },
            {
              type: 'row',
              fields: [
                { name: 'organizationName', type: 'text', localized: true, label: { en: 'Organization', fa: 'سازمان' } },
                { name: 'governingBodyName', type: 'text', localized: true, label: { en: 'Governing body', fa: 'نهاد بالادستی' } },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'defaultLocale',
                  type: 'select',
                  required: true,
                  defaultValue: DEFAULT_LOCALE,
                  label: { en: 'Default language', fa: 'زبان پیش‌فرض' },
                  options: LOCALES.map((value) => ({ label: LOCALE_LABEL[value], value })),
                },
                {
                  name: 'siteUrl',
                  type: 'text',
                  label: { en: 'Public site URL', fa: 'نشانی عمومی سایت' },
                  admin: { placeholder: 'https://example.org' },
                  validate: (v: unknown) =>
                    v === null || v === undefined || v === '' || (typeof v === 'string' && /^https?:\/\/[^\s/]+(\/[^\s]*)?$/.test(v))
                      ? true
                      : 'Use an absolute http(s) URL.',
                },
              ],
            },
            {
              name: 'fallbackNotice',
              type: 'text',
              localized: true,
              label: { en: 'Fallback notice', fa: 'پیام نبود ترجمه' },
              admin: { description: { en: 'Shown when content falls back to another language.', fa: 'هنگام نمایش محتوا به زبان دیگر نشان داده می‌شود.' } },
            },
            { name: 'footerNote', type: 'text', localized: true, label: { en: 'Footer note', fa: 'یادداشت پانویس' } },
            { name: 'lastUpdatedNotice', type: 'checkbox', defaultValue: false, label: { en: 'Show "last updated"', fa: 'نمایش «آخرین به‌روزرسانی»' } },
          ],
        },
        {
          label: { en: 'SEO', fa: 'سئو' },
          fields: [
            {
              name: 'seo',
              type: 'group',
              label: { en: 'SEO defaults', fa: 'پیش‌فرض‌های سئو' },
              fields: [
                { name: 'titleTemplate', type: 'text', localized: true, label: { en: 'Title template', fa: 'الگوی عنوان' }, admin: { placeholder: '%s | Site' } },
                { name: 'defaultDescription', type: 'textarea', localized: true, label: { en: 'Default description', fa: 'توضیح پیش‌فرض' } },
                assetRefField({ name: 'defaultOgImage', label: { en: 'Default social image', fa: 'تصویر اشتراک‌گذاری پیش‌فرض' }, kind: 'image' }),
              ],
            },
          ],
        },
        {
          label: { en: 'Analytics', fa: 'آمار بازدید' },
          fields: [
            {
              name: 'analytics',
              type: 'group',
              label: { en: 'Analytics', fa: 'آمار بازدید' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'provider',
                      type: 'select',
                      defaultValue: 'none',
                      label: { en: 'Provider', fa: 'سرویس' },
                      options: ['none', 'plausible', 'umami', 'matomo'].map((value) => ({ label: value, value })),
                    },
                    { name: 'siteId', type: 'text', label: { en: 'Site ID', fa: 'شناسه سایت' } },
                    { name: 'scriptUrl', type: 'text', label: { en: 'Script URL', fa: 'نشانی اسکریپت' } },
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
