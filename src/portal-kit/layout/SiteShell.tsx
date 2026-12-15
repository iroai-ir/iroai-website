import type { ReactNode } from 'react'
import { LOCALES, type Locale } from '@/contracts/locales'
import type { ThemeConfigData } from '@/contracts/theme'
import { getNavigation, getSettings, getTheme, isDraftMode } from '../data'
import { getDictionary } from '../i18n'
import { resolveCustomUrl } from '../links/resolveLink'
import type { Alternates } from '../routing/alternates'
import { AnalyticsScripts } from './AnalyticsScripts'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { FallbackBanner } from './FallbackBanner'
import { Footer } from './Footer'
import { Header } from './Header'
import { LivePreview } from './LivePreview'
import { Logo } from './Logo'
import { MdxEnhancer } from './MdxEnhancer'

function AccentRule({ rule }: { rule: ThemeConfigData['topAccentRule'] }) {
  if (rule === 'none') return null
  return <div className="pk-accent-rule" data-rule={rule} aria-hidden="true" />
}

function Announcement({ theme, locale }: { theme: ThemeConfigData; locale: Locale }) {
  const a = theme.announcement
  if (!a?.enabled || !a.text) return null
  const link = resolveCustomUrl(a.href, locale)
  return (
    <div className="pk-announcement" role="region" aria-label={a.text}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 10v5h4l12 5V5L7 10Zm4 0v5l2 6h3l-1.4-4.5M22 10v5" />
      </svg>
      {link ? (
        <a href={link.href} rel={link.external ? 'noopener noreferrer' : undefined}>
          {a.text}
          <span className="pk-view-all__arrow" aria-hidden="true">
            →
          </span>
        </a>
      ) : (
        <p>{a.text}</p>
      )}
    </div>
  )
}

export interface ShellProps {
  locale: Locale
  alternates: Alternates
  children: ReactNode
  /** Breadcrumb trail rendered under the header (hidden when shorter than two items). */
  breadcrumbs?: Crumb[]
  /** Show the locale fallback banner; `originalLocale` is the language actually shown. */
  fallback?: { originalLocale?: Locale } | null
  /** Document timestamp for the footer "last updated" notice. */
  updatedAt?: string | null
}

/** Page chrome: accent rule, governing-body bar, announcement, header, fallback banner, main
 * landmark, footer. Rendered by every portal page so the language switcher knows the current
 * document's localized URLs. */
export async function SiteShell({
  locale,
  alternates,
  children,
  breadcrumbs,
  fallback,
  updatedAt,
}: ShellProps) {
  const other = LOCALES.find((l) => l !== locale)!
  const [theme, settings, otherSettings, navigation, draft] = await Promise.all([
    getTheme(locale),
    getSettings(locale),
    getSettings(other),
    getNavigation(locale),
    isDraftMode(),
  ])
  const t = getDictionary(locale)
  const showTopBar =
    theme.showGoverningBodyTopBar &&
    !!(settings.governingBodyName || theme.logos.secondaryLight || theme.logos.secondaryDark)
  const originalLocale = fallback?.originalLocale ?? other
  const official = theme.announcement?.enabled && theme.announcement.tone === 'official'

  return (
    <>
      <a className="pk-skip" href="#main">
        {t.skipToContent}
      </a>
      <AccentRule rule={theme.topAccentRule} />
      {showTopBar || (theme.announcement?.enabled && theme.announcement.text) ? (
        <div
          className="pk-topbar"
          data-tone={theme.announcement?.enabled ? theme.announcement.tone : undefined}
        >
          <div className="pk-container pk-topbar__inner">
            {showTopBar ? (
              <div className="pk-topbar__institution">
                <Logo
                  light={
                    official
                      ? (theme.logos.secondaryDark ?? theme.logos.secondaryLight)
                      : theme.logos.secondaryLight
                  }
                  dark={official ? undefined : theme.logos.secondaryDark}
                  alt=""
                  height={22}
                />
                {settings.governingBodyName ? <span>{settings.governingBodyName}</span> : null}
              </div>
            ) : null}
            <Announcement theme={theme} locale={locale} />
          </div>
        </div>
      ) : null}
      <Header
        locale={locale}
        theme={theme}
        settings={settings}
        otherSiteName={otherSettings.siteName || null}
        navigation={navigation.header}
        alternates={alternates}
        currentPath={alternates[locale]}
        t={t}
      />
      {fallback ? (
        <FallbackBanner
          message={settings.fallbackNotice || t.fallbackNotice}
          originalHref={originalLocale !== locale ? alternates[originalLocale] : undefined}
          originalLocale={originalLocale !== locale ? originalLocale : undefined}
          linkLabel={t.viewOriginal}
        />
      ) : null}
      <main id="main" tabIndex={-1} className="pk-main">
        {breadcrumbs && breadcrumbs.length > 1 ? (
          <div className="pk-container pk-crumbs-row">
            <Breadcrumbs items={breadcrumbs} label={t.breadcrumbs} />
          </div>
        ) : null}
        {children}
      </main>
      <Footer
        locale={locale}
        theme={theme}
        settings={settings}
        navigation={navigation}
        updatedAt={updatedAt ?? settings.updatedAt}
        t={t}
      />
      <MdxEnhancer locale={locale} />
      <AnalyticsScripts analytics={settings.analytics} />
      {draft ? <LivePreview /> : null}
    </>
  )
}
