import type { NavigationData, SocialPlatform } from '@/contracts/links'
import type { Locale } from '@/contracts/locales'
import type { SiteSettingsData } from '@/contracts/settings'
import type { ThemeConfigData } from '@/contracts/theme'
import { formatDate, localizeDigits, toIsoDate } from '../format'
import type { Dictionary } from '../i18n'
import { resolveCustomUrl, resolveLink, type ResolvedLink } from '../links/resolveLink'
import { Logo } from './Logo'
import { SmartLink } from './SmartLink'

const PLATFORM_LABEL: Record<SocialPlatform, string> = {
  telegram: 'Telegram',
  instagram: 'Instagram',
  x: 'X',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  youtube: 'YouTube',
  aparat: 'Aparat',
  eitaa: 'Eitaa',
  bale: 'Bale',
  email: 'Email',
  website: 'Website',
}

function hostOf(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const { hostname, host } = new URL(url)
    return ['localhost', '127.0.0.1', '[::1]'].includes(hostname) ? null : host
  } catch {
    return null
  }
}

function Legal({
  settings,
  navigation,
  locale,
  updatedAt,
  t,
}: {
  settings: SiteSettingsData
  navigation: NavigationData
  locale: Locale
  updatedAt?: string | null
  t: Dictionary
}) {
  const email = navigation.contact?.email
  const domain = hostOf(settings.siteUrl)
  const year = formatDate(new Date(), locale, 'year')
  const note = settings.footerNote || `© ${year} ${settings.organizationName || settings.siteName || ''}`.trim()
  return (
    <div className="pk-footer__legal">
      <div className="pk-container pk-footer__legal-inner">
        <p className="pk-footer__note">{localizeDigits(note, locale)}</p>
        <ul className="pk-footer__legal-meta">
          {email ? (
            <li>
              <a href={`mailto:${email}`} dir="ltr">
                {email}
              </a>
            </li>
          ) : null}
          {domain ? (
            <li dir="ltr" className="pk-mono-meta">
              {domain}
            </li>
          ) : null}
          {settings.lastUpdatedNotice && updatedAt ? (
            <li>
              {t.lastUpdated}:{' '}
              <time dateTime={toIsoDate(updatedAt)} className="pk-tabular">
                {formatDate(updatedAt, locale, 'medium')}
              </time>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  )
}

export function Footer({
  locale,
  theme,
  settings,
  navigation,
  updatedAt,
  t,
}: {
  locale: Locale
  theme: ThemeConfigData
  settings: SiteSettingsData
  navigation: NavigationData
  updatedAt?: string | null
  t: Dictionary
}) {
  const variant = theme.footerVariant
  const columns = navigation.footerColumns
    .map((c) => ({ title: c.title, links: c.links.map((l) => resolveLink(l, locale)).filter((l): l is ResolvedLink => !!l && !!l.label) }))
    .filter((c) => c.links.length)
  const contact = navigation.contact ?? {}
  const social = (navigation.social ?? [])
    .map((s) => {
      const raw = s.platform === 'email' && !s.url.includes(':') ? `mailto:${s.url}` : s.url
      const safe = resolveCustomUrl(raw, locale)
      return safe?.external ? { ...s, href: safe.href } : null
    })
    .filter((s): s is NonNullable<typeof s> => !!s)
  const siteName = settings.siteName || t.portal
  const showSecondary =
    theme.showGoverningBodyInFooter && !!(theme.logos.secondaryLight || theme.logos.secondaryDark)
  const statement = [settings.organizationName, settings.governingBodyName].filter((s) => s && s !== siteName)

  if (variant === 'compact') {
    const links = columns.flatMap((c) => c.links).slice(0, 8)
    return (
      <footer className="pk-footer" data-testid="site-footer" data-variant={variant}>
        <div className="pk-container pk-footer__compact">
          <span className="pk-footer__compact-name">{siteName}</span>
          {links.length ? (
            <nav aria-label={t.footerNavigation}>
              <ul className="pk-footer__compact-links">
                {links.map((l, i) => (
                  <li key={i}>
                    <SmartLink link={l}>{l.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        <Legal settings={settings} navigation={navigation} locale={locale} updatedAt={updatedAt} t={t} />
      </footer>
    )
  }

  const hasContact = contact.email || contact.phone || contact.address || contact.hours || social.length
  return (
    <footer className="pk-footer" data-testid="site-footer" data-variant={variant}>
      <div className="pk-container pk-footer__main">
        <div className="pk-footer__brand">
          <div className="pk-footer__lockup">
            <Logo light={theme.logos.primaryLight} dark={theme.logos.primaryDark} alt={siteName} height={52} />
            {showSecondary ? (
              <>
                <span className="pk-footer__lockup-rule" aria-hidden="true" />
                <Logo
                  light={theme.logos.secondaryLight}
                  dark={theme.logos.secondaryDark}
                  alt={settings.governingBodyName ?? ''}
                  height={52}
                />
              </>
            ) : null}
          </div>
          <p className="pk-footer__name">{siteName}</p>
          {settings.tagline ? <p className="pk-footer__tagline">{settings.tagline}</p> : null}
          {statement.length ? (
            <p className="pk-footer__statement">{statement.join(' · ')}</p>
          ) : null}
        </div>
        {columns.length ? (
          <nav className="pk-footer__cols" aria-label={t.footerNavigation}>
            {columns.map((col, i) => (
              <div key={i} className="pk-footer__col">
                {col.title ? <h2 className="pk-footer__col-title">{col.title}</h2> : null}
                <ul>
                  {col.links.map((l, j) => (
                    <li key={j}>
                      <SmartLink link={l}>{l.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        ) : null}
        {hasContact ? (
          <div className="pk-footer__contact">
            <h2 className="pk-footer__col-title">{t.contact}</h2>
            <dl>
              {contact.email ? (
                <div>
                  <dt>{t.email}</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} dir="ltr">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {contact.phone ? (
                <div>
                  <dt>{t.phone}</dt>
                  <dd>
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} dir="ltr" className="pk-tabular">
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              {contact.address ? (
                <div>
                  <dt>{t.address}</dt>
                  <dd>{contact.address}</dd>
                </div>
              ) : null}
              {contact.hours ? (
                <div>
                  <dt>{t.hours}</dt>
                  <dd>{contact.hours}</dd>
                </div>
              ) : null}
            </dl>
            {social.length ? (
              <ul className="pk-footer__social" aria-label={t.follow}>
                {social.map((s, i) => (
                  <li key={i}>
                    <a href={s.href} rel="noopener noreferrer" target="_blank">
                      {s.label || PLATFORM_LABEL[s.platform] || s.platform}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
      <Legal settings={settings} navigation={navigation} locale={locale} updatedAt={updatedAt} t={t} />
    </footer>
  )
}
