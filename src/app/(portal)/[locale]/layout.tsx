import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { sanitizeCustomCss } from '@/cms-core/theme/sanitize-css'
import { isLocale, LOCALE_DIR } from '@/contracts/locales'
import { getTheme } from '@/portal-kit/data'
import { COLOR_SCHEME_SCRIPT } from '@/portal-kit/theme/colorScheme'
import { LOGO_SCHEME_CSS, themeToCss } from '@/portal-kit/theme/themeToCss'
import '@/portal-kit/theme/fonts.css'
import '@/mdx/styles.css'
import '@/portal-kit/styles/portal.css'

export default async function PortalLocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const theme = await getTheme(locale)
  const themeCss = `${themeToCss(theme, locale)}\n${LOGO_SCHEME_CSS(theme.defaultColorScheme === 'system')}`
  const customCss = sanitizeCustomCss(theme.customCss)
  const faviconUrl = resolveAssetUrl(theme.logos.favicon)
  const initialScheme = theme.defaultColorScheme !== 'system' ? theme.defaultColorScheme : undefined

  return (
    <html lang={locale} dir={LOCALE_DIR[locale]} data-theme={initialScheme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_SCRIPT }} />
        <style id="portal-theme" dangerouslySetInnerHTML={{ __html: themeCss }} />
        {customCss ? <style id="portal-custom-css" dangerouslySetInnerHTML={{ __html: customCss }} /> : null}
        {faviconUrl ? <link rel="icon" href={faviconUrl} /> : null}
      </head>
      <body>{children}</body>
    </html>
  )
}
