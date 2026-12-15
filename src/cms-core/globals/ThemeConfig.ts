import type { Field, FieldHook, GlobalConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import {
  ACCENT_RULES,
  FONT_PRESETS,
  FOOTER_VARIANTS,
  HEADER_VARIANTS,
  NEUTRAL_THEME,
  RADIUS_PRESETS,
  type ThemePalette,
} from '@/contracts/theme'
import { anyone, fieldPermission, hasPermission, hiddenUnless } from '../access/roles'
import { ADMIN_GROUPS } from '../collections/groups'
import { assetRefField } from '../fields/assetRef'
import { auditGlobal } from '../hooks/auditTrail'
import { revalidateGlobal } from '../hooks/revalidate'
import { sanitizeCustomCss } from '../theme/sanitize-css'

export const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/
export const CSS_LENGTH_RE = /^(?:0|\d+(?:\.\d+)?(?:px|rem|em|ch|vw|%))$/

const PALETTE_LABELS: Record<keyof ThemePalette, string> = {
  bg: 'Background',
  surface: 'Surface',
  surfaceElevated: 'Elevated surface',
  border: 'Border',
  borderStrong: 'Strong border',
  fg: 'Text',
  muted: 'Muted text',
  primary: 'Primary',
  primaryFg: 'On primary',
  accent: 'Accent',
  accentFg: 'On accent',
  ceremonialGreen: 'Ceremonial green',
  ceremonialRed: 'Ceremonial red',
  honorGold: 'Honor gold',
}

export const validateHexColor = (value: unknown): true | string =>
  typeof value === 'string' && HEX_COLOR_RE.test(value) ? true : 'Use a hex color such as #1F2937.'

function paletteGroup(name: 'light' | 'dark', label: { en: string; fa: string }): Field {
  const defaults = NEUTRAL_THEME[name]
  const keys = Object.keys(PALETTE_LABELS) as (keyof ThemePalette)[]
  const rows: Field[] = []
  for (let i = 0; i < keys.length; i += 4) {
    rows.push({
      type: 'row',
      fields: keys.slice(i, i + 4).map(
        (key): Field => ({
          name: key,
          type: 'text',
          required: true,
          defaultValue: defaults[key],
          label: PALETTE_LABELS[key],
          validate: validateHexColor,
          admin: { width: '25%', components: { afterInput: ['/cms-core/admin/ColorSwatch#ColorSwatch'] } },
        }),
      ),
    })
  }
  return { name, type: 'group', label, fields: rows }
}

const sanitizeCss: FieldHook = ({ value }) => (typeof value === 'string' ? sanitizeCustomCss(value) || null : value)

const options = (values: readonly string[]) => values.map((value) => ({ label: value, value }))

export const ThemeConfig: GlobalConfig = {
  slug: 'theme-config',
  label: { en: 'Theme', fa: 'پوسته' },
  admin: { group: ADMIN_GROUPS.settings, hidden: hiddenUnless('theme.manage') },
  access: { read: anyone, update: hasPermission('theme.manage') },
  hooks: { afterChange: [auditGlobal('theme-config'), revalidateGlobal(CACHE_TAGS.theme)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Colors', fa: 'رنگ‌ها' },
          fields: [
            paletteGroup('light', { en: 'Light palette', fa: 'رنگ‌های حالت روشن' }),
            paletteGroup('dark', { en: 'Dark palette', fa: 'رنگ‌های حالت تیره' }),
            {
              name: 'defaultColorScheme',
              type: 'select',
              required: true,
              defaultValue: NEUTRAL_THEME.defaultColorScheme,
              label: { en: 'Default color scheme', fa: 'حالت رنگ پیش‌فرض' },
              options: [
                { label: { en: 'Follow system', fa: 'پیروی از سیستم' }, value: 'system' },
                { label: { en: 'Light', fa: 'روشن' }, value: 'light' },
                { label: { en: 'Dark', fa: 'تیره' }, value: 'dark' },
              ],
            },
          ],
        },
        {
          label: { en: 'Typography & layout', fa: 'قلم و چیدمان' },
          fields: [
            {
              name: 'fonts',
              type: 'group',
              label: { en: 'Fonts', fa: 'قلم‌ها' },
              fields: [
                {
                  type: 'row',
                  fields: (['fa', 'en', 'mono'] as const).map(
                    (key): Field => ({
                      name: key,
                      type: 'select',
                      required: true,
                      defaultValue: NEUTRAL_THEME.fonts[key],
                      label: { fa: { en: 'Persian', fa: 'فارسی' }, en: { en: 'Latin', fa: 'لاتین' }, mono: { en: 'Monospace', fa: 'هم‌عرض' } }[key],
                      options: options(Object.keys(FONT_PRESETS)),
                    }),
                  ),
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'radiusPreset',
                  type: 'select',
                  required: true,
                  defaultValue: NEUTRAL_THEME.radiusPreset,
                  label: { en: 'Corner radius', fa: 'گردی گوشه‌ها' },
                  options: options(Object.keys(RADIUS_PRESETS)),
                },
                {
                  name: 'containerWidth',
                  type: 'text',
                  required: true,
                  defaultValue: NEUTRAL_THEME.containerWidth,
                  label: { en: 'Container width', fa: 'عرض محتوا' },
                  validate: (v: unknown) => (typeof v === 'string' && CSS_LENGTH_RE.test(v) ? true : 'Use a CSS length such as 1240px.'),
                },
                {
                  name: 'proseWidth',
                  type: 'text',
                  required: true,
                  defaultValue: NEUTRAL_THEME.proseWidth,
                  label: { en: 'Prose width', fa: 'عرض متن' },
                  validate: (v: unknown) => (typeof v === 'string' && CSS_LENGTH_RE.test(v) ? true : 'Use a CSS length such as 72ch.'),
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'headerVariant',
                  type: 'select',
                  required: true,
                  defaultValue: NEUTRAL_THEME.headerVariant,
                  label: { en: 'Header', fa: 'سرصفحه' },
                  options: options(HEADER_VARIANTS),
                },
                {
                  name: 'footerVariant',
                  type: 'select',
                  required: true,
                  defaultValue: NEUTRAL_THEME.footerVariant,
                  label: { en: 'Footer', fa: 'پانویس' },
                  options: options(FOOTER_VARIANTS),
                },
                {
                  name: 'topAccentRule',
                  type: 'select',
                  required: true,
                  defaultValue: NEUTRAL_THEME.topAccentRule,
                  label: { en: 'Top accent rule', fa: 'نوار رنگی بالا' },
                  options: options(ACCENT_RULES),
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'showGoverningBodyTopBar',
                  type: 'checkbox',
                  defaultValue: NEUTRAL_THEME.showGoverningBodyTopBar,
                  label: { en: 'Governing body top bar', fa: 'نوار نهاد بالادستی' },
                },
                {
                  name: 'showGoverningBodyInFooter',
                  type: 'checkbox',
                  defaultValue: NEUTRAL_THEME.showGoverningBodyInFooter,
                  label: { en: 'Governing body in footer', fa: 'نهاد بالادستی در پانویس' },
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Logos', fa: 'نشان‌ها' },
          fields: [
            {
              name: 'logos',
              type: 'group',
              label: { en: 'Logos', fa: 'نشان‌ها' },
              fields: [
                assetRefField({ name: 'primaryLight', label: { en: 'Primary logo (light)', fa: 'نشان اصلی (روشن)' }, kind: 'image' }),
                assetRefField({ name: 'primaryDark', label: { en: 'Primary logo (dark)', fa: 'نشان اصلی (تیره)' }, kind: 'image' }),
                assetRefField({ name: 'secondaryLight', label: { en: 'Governing body seal (light)', fa: 'نشان نهاد بالادستی (روشن)' }, kind: 'image' }),
                assetRefField({ name: 'secondaryDark', label: { en: 'Governing body seal (dark)', fa: 'نشان نهاد بالادستی (تیره)' }, kind: 'image' }),
                assetRefField({ name: 'favicon', label: { en: 'Favicon', fa: 'نمادک' }, kind: 'image' }),
                assetRefField({ name: 'ogImage', label: { en: 'Default social image', fa: 'تصویر اشتراک‌گذاری پیش‌فرض' }, kind: 'image' }),
              ],
            },
          ],
        },
        {
          label: { en: 'Announcement', fa: 'اعلان' },
          fields: [
            {
              name: 'announcement',
              type: 'group',
              label: { en: 'Top announcement', fa: 'اعلان بالای صفحه' },
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false, label: { en: 'Enabled', fa: 'فعال' } },
                { name: 'text', type: 'text', localized: true, label: { en: 'Text', fa: 'متن' } },
                {
                  type: 'row',
                  fields: [
                    { name: 'href', type: 'text', label: { en: 'Link', fa: 'پیوند' } },
                    {
                      name: 'tone',
                      type: 'select',
                      defaultValue: 'notice',
                      label: { en: 'Tone', fa: 'لحن' },
                      options: options(['info', 'notice', 'official']),
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Custom CSS', fa: 'CSS سفارشی' },
          fields: [
            {
              name: 'customCss',
              type: 'code',
              label: { en: 'Custom CSS', fa: 'CSS سفارشی' },
              access: { create: fieldPermission('theme.customCss'), update: fieldPermission('theme.customCss') },
              admin: {
                language: 'css',
                description: {
                  en: 'Super admins only. Sanitized on save: @import, external url(), expressions and scripts are removed.',
                  fa: 'فقط مدیر ارشد. هنگام ذخیره پاک‌سازی می‌شود.',
                },
              },
              hooks: { beforeChange: [sanitizeCss] },
            },
          ],
        },
      ],
    },
  ],
}
