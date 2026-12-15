import Script from 'next/script'
import type { SiteSettingsData } from '@/contracts/settings'

function safeScriptUrl(raw: string | null | undefined): string | null {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null
  } catch {
    return null
  }
}

/** Optional analytics script loader driven by `SiteSettings.analytics`. */
export function AnalyticsScripts({ analytics }: { analytics: SiteSettingsData['analytics'] }) {
  if (!analytics || analytics.provider === 'none') return null
  const src = safeScriptUrl(analytics.scriptUrl)
  const siteId = analytics.siteId?.trim()
  if (!src) return null

  if (analytics.provider === 'plausible') {
    return (
      <Script
        id="portal-analytics-plausible"
        src={src}
        data-domain={siteId || undefined}
        strategy="afterInteractive"
      />
    )
  }

  if (analytics.provider === 'umami') {
    return (
      <Script
        id="portal-analytics-umami"
        src={src}
        data-website-id={siteId || undefined}
        strategy="afterInteractive"
      />
    )
  }

  return (
    <Script
      id="portal-analytics-matomo"
      src={src}
      data-site-id={siteId || undefined}
      strategy="afterInteractive"
    />
  )
}
