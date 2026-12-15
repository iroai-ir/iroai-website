import { describe, expect, it } from 'vitest'
import { sanitizeCustomCss } from '@/cms-core/theme/sanitize-css'
import { NEUTRAL_THEME, RADIUS_PRESETS } from '@/contracts/theme'
import { isSafeColor, isSafeLength, normalizeTheme, themeToCss } from '@/portal-kit/theme/themeToCss'

describe('theme normalization and CSS generation', () => {
  it('merges partial theme safely and falls back invalid colors/lengths', () => {
    const theme = normalizeTheme({
      light: { primary: 'not-a-color; body{display:none}', accent: '#0B7285' },
      containerWidth: 'invalid()',
      radiusPreset: 'balanced',
    })
    expect(theme.light.primary).toBe(NEUTRAL_THEME.light.primary)
    expect(theme.light.accent).toBe('#0B7285')
    expect(theme.containerWidth).toBe(NEUTRAL_THEME.containerWidth)
    expect(theme.radiusPreset).toBe('balanced')
  })

  it('serializes light, dark, and system media CSS rules per locale', () => {
    const cssFa = themeToCss(NEUTRAL_THEME, 'fa')
    expect(cssFa).toContain(`--portal-radius-md:${RADIUS_PRESETS.balanced.md}`)
    expect(cssFa).toContain(`--portal-radius-lg:${RADIUS_PRESETS.balanced.lg}`)
    expect(cssFa).toContain('--portal-font-sans:var(--portal-font-fa)')
    expect(cssFa).toContain(':root[data-theme="dark"]')
    expect(cssFa).toContain('@media (prefers-color-scheme: dark)')

    const cssEn = themeToCss({ ...NEUTRAL_THEME, defaultColorScheme: 'light' }, 'en')
    expect(cssEn).toContain('--portal-font-sans:var(--portal-font-en)')
    expect(cssEn).not.toContain('@media (prefers-color-scheme: dark)')
  })

  it('validates color and CSS length guards', () => {
    expect(isSafeColor('#0A2D54')).toBe(true)
    expect(isSafeColor('oklch(0.6 0.1 200)')).toBe(true)
    expect(isSafeColor('red; } body {')).toBe(false)
    expect(isSafeLength('1240px')).toBe(true)
    expect(isSafeLength('72ch')).toBe(true)
    expect(isSafeLength('calc(100% - 10px)')).toBe(false)
  })
})

describe('sanitizeCustomCss', () => {
  it('strips dangerous directives, external URLs, and HTML tags while keeping safe overrides', () => {
    const raw = `
      @import url("https://evil.test/x.css");
      </style><script>alert(1)</script>
      .pk-hero { background: url(https://evil.test/track.png); behavior: url(x.htc); color: #0A2D54; }
      .pk-badge { background-image: url(/assets/seal.png); border-radius: 8px; }
    `
    const safe = sanitizeCustomCss(raw)
    expect(safe).not.toContain('@import')
    expect(safe).not.toContain('</style')
    expect(safe).not.toContain('<script')
    expect(safe).not.toContain('https://evil.test')
    expect(safe).not.toContain('behavior')
    expect(safe).toContain('color: #0A2D54;')
    expect(safe).toContain('url(/assets/seal.png)')
  })
})
