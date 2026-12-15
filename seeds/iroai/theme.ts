import brand from '../../brand/brand.json' with { type: 'json' }
import type { ThemeConfigData, ThemePalette } from '../../src/contracts/theme'
import { assetRef, type SeedContext } from './lib/context'
import { t } from './lib/l10n'
import { upsertGlobalBilingual } from './lib/upsert'

const palette = (p: Record<string, string>): ThemePalette => ({
  bg: p.bg,
  surface: p.surface,
  surfaceElevated: p.surfaceElevated,
  border: p.border,
  borderStrong: p.borderStrong,
  fg: p.fg,
  muted: p.muted,
  primary: p.primary,
  primaryFg: p.primaryFg,
  accent: p.accent,
  accentFg: p.accentFg,
  ceremonialGreen: p.ceremonialGreen,
  ceremonialRed: p.ceremonialRed,
  honorGold: p.honorGold,
})

/** IrOAI ThemeConfig derived from brand/brand.json. */
export function buildTheme(ctx: SeedContext) {
  const data: Omit<ThemeConfigData, 'announcement'> & { announcement: unknown } = {
    light: palette(brand.palettes.light),
    dark: palette(brand.palettes.dark),
    defaultColorScheme: 'light',
    radiusPreset: brand.geometry.radiusPreset as ThemeConfigData['radiusPreset'],
    fonts: { fa: 'vazirmatn', en: 'ibm-plex-sans', mono: 'jetbrains-mono' },
    containerWidth: brand.geometry.maxContentWidth,
    proseWidth: brand.geometry.proseMaxWidth,
    headerVariant: brand.chrome.headerVariant as ThemeConfigData['headerVariant'],
    footerVariant: brand.chrome.footerVariant as ThemeConfigData['footerVariant'],
    topAccentRule: brand.chrome.topNationalAccentRule ? 'tricolor' : 'none',
    showGoverningBodyTopBar: brand.chrome.showGoverningBodyInTopBar,
    showGoverningBodyInFooter: brand.chrome.showGoverningBodyInFooter,
    logos: {
      primaryLight: assetRef(ctx, 'iroai-logo.png'),
      primaryDark: assetRef(ctx, 'iroai-logo-dark.png'),
      secondaryLight: assetRef(ctx, 'ysc-logo.svg'),
      secondaryDark: assetRef(ctx, 'ysc-logo-dark.svg'),
      favicon: assetRef(ctx, 'favicon.ico'),
      ogImage: assetRef(ctx, 'iroai-logo-square.png'),
    },
    announcement: {
      enabled: true,
      text: t(
        'اطلاعیه‌ها و زمان‌بندی آزمون‌های دورهٔ سوم',
        'Third edition notices and exam dates',
      ),
      href: '/akhbar',
      tone: 'official',
    },
    customCss: null,
  }
  return data
}

export async function seedTheme(ctx: SeedContext): Promise<void> {
  await upsertGlobalBilingual(ctx.payload, 'theme-config' as never, buildTheme(ctx))
}
