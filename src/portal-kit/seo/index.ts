import type { Metadata } from 'next'
import type { Locale } from '@/contracts/locales'
import type { SeoData } from '@/contracts/seo'
import type { SiteSettingsData } from '@/contracts/settings'
import type { ThemeConfigData } from '@/contracts/theme'
import { resolveAssetUrl } from '@/asset-bridge/server'
import type { Alternates } from '../routing/alternates'

export function siteOrigin(settings: SiteSettingsData): string {
  const raw = (settings.siteUrl || process.env.SERVER_URL || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').trim()
  try {
    return new URL(raw).origin
  } catch {
    return 'http://localhost:3000'
  }
}

function formatTitle(title: string, template: string | null | undefined, fallbackSiteName: string): string {
  if (template && template.includes('%s')) return template.replace('%s', title)
  return fallbackSiteName && title !== fallbackSiteName ? `${title} | ${fallbackSiteName}` : title
}

function absoluteUrl(url: string | null, origin: string): string | undefined {
  if (!url) return undefined
  try {
    return new URL(url, origin).toString()
  } catch {
    return undefined
  }
}

export function buildPortalMetadata({
  locale,
  title,
  description,
  seo,
  alternates,
  settings,
  theme,
  titleTemplate,
  ogType = 'website',
}: {
  locale: Locale
  title: string
  description?: string | null
  seo?: SeoData | null
  alternates: Alternates
  settings: SiteSettingsData
  theme: ThemeConfigData
  titleTemplate?: string | null
  ogType?: 'website' | 'article'
}): Metadata {
  const origin = siteOrigin(settings)
  const siteName = settings.siteName || settings.siteShortName || ''
  const rawTitle = seo?.title?.trim() || title || siteName
  const resolvedTemplate = titleTemplate ?? settings.seo?.titleTemplate
  const fullTitle = formatTitle(rawTitle, resolvedTemplate, siteName)
  const desc = seo?.description?.trim() || description?.trim() || settings.seo?.defaultDescription?.trim() || undefined

  const ogUrl =
    absoluteUrl(resolveAssetUrl(seo?.ogImage), origin) ??
    absoluteUrl(resolveAssetUrl(settings.seo?.defaultOgImage), origin) ??
    absoluteUrl(resolveAssetUrl(theme.logos.ogImage), origin)

  const faviconUrl = resolveAssetUrl(theme.logos.favicon)
  const defaultLoc = settings.defaultLocale || 'fa'

  return {
    metadataBase: new URL(origin),
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: alternates[locale],
      languages: {
        fa: alternates.fa,
        en: alternates.en,
        'x-default': alternates[defaultLoc],
      },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      type: ogType,
      locale: locale === 'fa' ? 'fa_IR' : 'en_US',
      alternateLocale: locale === 'fa' ? ['en_US'] : ['fa_IR'],
      siteName: siteName || undefined,
      url: alternates[locale],
      ...(ogUrl ? { images: [{ url: ogUrl }] } : {}),
    },
    twitter: {
      card: ogUrl ? 'summary_large_image' : 'summary',
      title: fullTitle,
      description: desc,
      ...(ogUrl ? { images: [ogUrl] } : {}),
    },
    ...(faviconUrl ? { icons: { icon: faviconUrl } } : {}),
    ...(seo?.noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}
