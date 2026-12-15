import type { Locale } from '@/contracts/locales'
import {
  ACCENT_RULES,
  FONT_PRESETS,
  FOOTER_VARIANTS,
  HEADER_VARIANTS,
  NEUTRAL_THEME,
  PALETTE_CSS_VARS,
  RADIUS_PRESETS,
  type FontPresetId,
  type ThemeConfigData,
  type ThemePalette,
} from '@/contracts/theme'

/** Accepts hex, functional color notations and plain keywords; anything else is rejected so
 * palette values can never break out of the declaration. */
const COLOR_RE =
  /^(#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([0-9a-zA-Z.,%\s/+-]{1,80}\)|[a-zA-Z]{3,30})$/
const LENGTH_RE = /^\d{1,5}(?:\.\d{1,3})?(?:px|rem|em|ch|vw|%)$/

export function isSafeColor(value: unknown): value is string {
  return typeof value === 'string' && COLOR_RE.test(value.trim())
}

export function isSafeLength(value: unknown): value is string {
  return typeof value === 'string' && LENGTH_RE.test(value.trim())
}

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback
}

function normalizePalette(raw: unknown, fallback: ThemePalette): ThemePalette {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const out = { ...fallback }
  for (const key of Object.keys(fallback) as (keyof ThemePalette)[]) {
    const v = src[key]
    if (isSafeColor(v)) out[key] = v.trim()
  }
  return out
}

const FONT_IDS = Object.keys(FONT_PRESETS) as FontPresetId[]

/** Merge a (possibly partial or unsaved) theme-config document over NEUTRAL_THEME, validating
 * every value that ends up in CSS. */
export function normalizeTheme(raw: unknown): ThemeConfigData {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Partial<Record<keyof ThemeConfigData, unknown>>
  const base = NEUTRAL_THEME
  const fonts = (src.fonts && typeof src.fonts === 'object' ? src.fonts : {}) as Record<string, unknown>
  const logos = (src.logos && typeof src.logos === 'object' ? src.logos : {}) as ThemeConfigData['logos']
  const announcement = src.announcement as ThemeConfigData['announcement']
  return {
    light: normalizePalette(src.light, base.light),
    dark: normalizePalette(src.dark, base.dark),
    defaultColorScheme: pick(src.defaultColorScheme, ['light', 'dark', 'system'] as const, base.defaultColorScheme),
    radiusPreset: pick(
      src.radiusPreset,
      Object.keys(RADIUS_PRESETS) as (keyof typeof RADIUS_PRESETS)[],
      base.radiusPreset,
    ),
    fonts: {
      fa: pick(fonts.fa, FONT_IDS, base.fonts.fa),
      en: pick(fonts.en, FONT_IDS, base.fonts.en),
      mono: pick(fonts.mono, FONT_IDS, base.fonts.mono),
    },
    containerWidth: isSafeLength(src.containerWidth) ? src.containerWidth.trim() : base.containerWidth,
    proseWidth: isSafeLength(src.proseWidth) ? src.proseWidth.trim() : base.proseWidth,
    headerVariant: pick(src.headerVariant, HEADER_VARIANTS, base.headerVariant),
    footerVariant: pick(src.footerVariant, FOOTER_VARIANTS, base.footerVariant),
    topAccentRule: pick(src.topAccentRule, ACCENT_RULES, base.topAccentRule),
    showGoverningBodyTopBar: src.showGoverningBodyTopBar === true,
    showGoverningBodyInFooter: src.showGoverningBodyInFooter === true,
    logos: logos ?? {},
    announcement: announcement && typeof announcement === 'object' ? announcement : null,
    customCss: typeof src.customCss === 'string' ? src.customCss : null,
  }
}

const SANS_FALLBACK = "system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif"
const MONO_FALLBACK = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"

/** Font stack for a preset. The Persian stack is appended to Latin stacks so mixed-script text
 * (names, terms) still renders with a proper Persian face. */
export function fontStack(id: FontPresetId, role: 'fa' | 'en' | 'mono', faFamily?: string): string {
  const preset = FONT_PRESETS[id] ?? FONT_PRESETS.system
  if (role === 'mono') {
    return preset.kind === 'mono' ? `${preset.family}, ${MONO_FALLBACK}` : MONO_FALLBACK
  }
  const families: (string | null)[] = [preset.family === 'system-ui' ? null : preset.family]
  if (role === 'en' && faFamily && faFamily !== preset.family && faFamily !== 'system-ui') families.push(faFamily)
  return [...families.filter(Boolean), SANS_FALLBACK].join(', ')
}

function paletteDecls(p: ThemePalette): string {
  return (Object.keys(PALETTE_CSS_VARS) as (keyof ThemePalette)[])
    .map((k) => `${PALETTE_CSS_VARS[k]}:${p[k]};`)
    .join('')
}

/** Serialize a theme to CSS custom properties. Pure: the same input always yields the same CSS. */
export function themeToCss(input: ThemeConfigData, locale: Locale): string {
  const theme = normalizeTheme(input)
  const radius = RADIUS_PRESETS[theme.radiusPreset]
  const faFamily = FONT_PRESETS[theme.fonts.fa]?.family
  const fontFa = fontStack(theme.fonts.fa, 'fa')
  const fontEn = fontStack(theme.fonts.en, 'en', faFamily)
  const fontMono = fontStack(theme.fonts.mono, 'mono')

  const root = [
    paletteDecls(theme.light),
    `--portal-radius-xs:${radius.xs};--portal-radius-sm:${radius.sm};--portal-radius-md:${radius.md};--portal-radius-lg:${radius.lg};`,
    `--portal-font-fa:${fontFa};--portal-font-en:${fontEn};--portal-font-mono:${fontMono};`,
    `--portal-font-sans:var(--portal-font-${locale === 'fa' ? 'fa' : 'en'});`,
    `--portal-container:${theme.containerWidth};--portal-prose:${theme.proseWidth};`,
    'color-scheme:light;',
  ].join('')
  const dark = `${paletteDecls(theme.dark)}color-scheme:dark;`

  const rules = [`:root{${root}}`, `:root[data-theme="dark"]{${dark}}`]
  if (theme.defaultColorScheme === 'system') {
    rules.push(`@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${dark}}}`)
  }
  return rules.join('\n')
}

/** Logos switch with CSS only: the active scheme hides the other image. */
export const LOGO_SCHEME_CSS = (system: boolean): string =>
  [
    '.pk-logo-dark{display:none}',
    ':root[data-theme="dark"] .pk-logo-light.pk-has-dark{display:none}',
    ':root[data-theme="dark"] .pk-logo-dark{display:inline-block}',
    system
      ? '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .pk-logo-light.pk-has-dark{display:none}:root:not([data-theme="light"]) .pk-logo-dark{display:inline-block}}'
      : '',
  ].join('\n')
