import type { AssetRef } from './asset'

export interface ThemePalette {
  bg: string
  surface: string
  surfaceElevated: string
  border: string
  borderStrong: string
  fg: string
  muted: string
  primary: string
  primaryFg: string
  accent: string
  accentFg: string
  ceremonialGreen: string
  ceremonialRed: string
  honorGold: string
}

/** Palette key -> CSS custom property. The portal and MDX components consume only these. */
export const PALETTE_CSS_VARS: Record<keyof ThemePalette, string> = {
  bg: '--portal-bg',
  surface: '--portal-surface',
  surfaceElevated: '--portal-surface-elevated',
  border: '--portal-border',
  borderStrong: '--portal-border-strong',
  fg: '--portal-fg',
  muted: '--portal-muted',
  primary: '--portal-primary',
  primaryFg: '--portal-primary-fg',
  accent: '--portal-accent',
  accentFg: '--portal-accent-fg',
  ceremonialGreen: '--portal-national-green',
  ceremonialRed: '--portal-national-red',
  honorGold: '--portal-honor-gold',
}

export const RADIUS_PRESETS = {
  sharp: { xs: '0px', sm: '0px', md: '2px', lg: '2px' },
  formal: { xs: '2px', sm: '2px', md: '4px', lg: '4px' },
  balanced: { xs: '6px', sm: '8px', md: '12px', lg: '16px' },
  soft: { xs: '8px', sm: '12px', md: '18px', lg: '24px' },
} as const
export type RadiusPreset = keyof typeof RADIUS_PRESETS
/** Exposed as --portal-radius-xs|sm|md|lg. */

/** Bundled, self-hosted font families (see portal-kit/theme/fonts). */
export const FONT_PRESETS = {
  vazirmatn: { family: "'Vazirmatn'", kind: 'sans' },
  'ibm-plex-sans': { family: "'IBM Plex Sans'", kind: 'sans' },
  inter: { family: "'Inter'", kind: 'sans' },
  'jetbrains-mono': { family: "'JetBrains Mono'", kind: 'mono' },
  'ibm-plex-mono': { family: "'IBM Plex Mono'", kind: 'mono' },
  system: { family: 'system-ui', kind: 'sans' },
} as const
export type FontPresetId = keyof typeof FONT_PRESETS
/** Exposed as --portal-font-fa, --portal-font-en, --portal-font-mono and --portal-font-sans (active locale). */

export const HEADER_VARIANTS = ['institutional', 'classic', 'minimal'] as const
export type HeaderVariant = (typeof HEADER_VARIANTS)[number]
export const FOOTER_VARIANTS = ['institutional-multi', 'compact'] as const
export type FooterVariant = (typeof FOOTER_VARIANTS)[number]
export const ACCENT_RULES = ['none', 'primary', 'accent', 'tricolor'] as const
export type AccentRule = (typeof ACCENT_RULES)[number]

export interface ThemeLogos {
  primaryLight?: AssetRef | null
  primaryDark?: AssetRef | null
  /** Governing body / co-brand seal. */
  secondaryLight?: AssetRef | null
  secondaryDark?: AssetRef | null
  favicon?: AssetRef | null
  ogImage?: AssetRef | null
}

export interface ThemeConfigData {
  light: ThemePalette
  dark: ThemePalette
  defaultColorScheme: 'light' | 'dark' | 'system'
  radiusPreset: RadiusPreset
  fonts: { fa: FontPresetId; en: FontPresetId; mono: FontPresetId }
  /** CSS length, exposed as --portal-container. */
  containerWidth: string
  /** CSS length, exposed as --portal-prose. */
  proseWidth: string
  headerVariant: HeaderVariant
  footerVariant: FooterVariant
  topAccentRule: AccentRule
  showGoverningBodyTopBar: boolean
  showGoverningBodyInFooter: boolean
  logos: ThemeLogos
  announcement?: {
    enabled: boolean
    /** Localized. */
    text?: string | null
    href?: string | null
    tone?: 'info' | 'notice' | 'official' | null
  } | null
  /** super_admin only; sanitized server-side before injection. */
  customCss?: string | null
}

/** Neutral platform defaults used when no ThemeConfig has been saved. */
export const NEUTRAL_THEME: ThemeConfigData = {
  light: {
    bg: '#FAFAF9',
    surface: '#FFFFFF',
    surfaceElevated: '#F4F4F5',
    border: '#E4E4E7',
    borderStrong: '#C4C4CC',
    fg: '#18181B',
    muted: '#52525B',
    primary: '#1F2937',
    primaryFg: '#FFFFFF',
    accent: '#0E7490',
    accentFg: '#FFFFFF',
    ceremonialGreen: '#15803D',
    ceremonialRed: '#B91C1C',
    honorGold: '#A16207',
  },
  dark: {
    bg: '#0F1115',
    surface: '#16191F',
    surfaceElevated: '#1D2129',
    border: '#2A2F3A',
    borderStrong: '#3A4150',
    fg: '#F4F4F5',
    muted: '#A1A1AA',
    primary: '#F4F4F5',
    primaryFg: '#0F1115',
    accent: '#22B8CF',
    accentFg: '#0F1115',
    ceremonialGreen: '#22C55E',
    ceremonialRed: '#EF4444',
    honorGold: '#CA8A04',
  },
  defaultColorScheme: 'system',
  radiusPreset: 'balanced',
  fonts: { fa: 'vazirmatn', en: 'ibm-plex-sans', mono: 'jetbrains-mono' },
  containerWidth: '1240px',
  proseWidth: '72ch',
  headerVariant: 'institutional',
  footerVariant: 'institutional-multi',
  topAccentRule: 'none',
  showGoverningBodyTopBar: false,
  showGoverningBodyInFooter: false,
  logos: {},
  announcement: null,
  customCss: null,
}
