import Link from 'next/link'
import type { NavItem } from '@/contracts/links'
import { LOCALES, type Locale } from '@/contracts/locales'
import type { SiteSettingsData } from '@/contracts/settings'
import type { ThemeConfigData } from '@/contracts/theme'
import type { Dictionary } from '../i18n'
import { localizedPath, resolveLink, type ResolvedLink } from '../links/resolveLink'
import type { Alternates } from '../routing/alternates'
import { ThemeToggle } from '../theme/ThemeToggle'
import { LocaleSwitch } from './LocaleSwitch'
import { Logo } from './Logo'
import { MobileNav } from './MobileNav'
import { SmartLink } from './SmartLink'

interface ResolvedNavItem {
  link: ResolvedLink | null
  label: string
  children: ResolvedLink[]
}

export function resolveNav(items: NavItem[], locale: Locale): ResolvedNavItem[] {
  return items
    .map((item) => ({
      link: resolveLink(item, locale),
      label: item.label,
      children: (item.children ?? []).map((c) => resolveLink(c, locale)).filter((c): c is ResolvedLink => !!c && !!c.label),
    }))
    .filter((i) => i.label && (i.link || i.children.length))
}

function isActive(href: string | undefined, currentPath: string, locale: Locale): boolean {
  if (!href || !href.startsWith('/')) return false
  const path = href.split(/[?#]/)[0]!
  if (path === localizedPath(locale)) return currentPath === path
  return currentPath === path || currentPath.startsWith(`${path}/`)
}

function Chevron() {
  return (
    <svg className="pk-nav__chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function DesktopNav({
  items,
  locale,
  currentPath,
  label,
  withDescriptions,
}: {
  items: ResolvedNavItem[]
  locale: Locale
  currentPath: string
  label: string
  withDescriptions: boolean
}) {
  if (!items.length) return null
  return (
    <nav className="pk-nav" aria-label={label}>
      <ul className="pk-nav__list">
        {items.map((item, i) => {
          const active =
            isActive(item.link?.href, currentPath, locale) || item.children.some((c) => isActive(c.href, currentPath, locale))
          const hasChildren = item.children.length > 0
          return (
            <li key={i} className="pk-nav__item" data-has-children={hasChildren ? 'true' : undefined}>
              {item.link ? (
                <SmartLink link={item.link} className="pk-nav__link" ariaCurrent={active ? 'location' : undefined}>
                  {item.label}
                  {hasChildren ? <Chevron /> : null}
                </SmartLink>
              ) : (
                <button type="button" className="pk-nav__link" aria-haspopup="true" data-active={active || undefined}>
                  {item.label}
                  <Chevron />
                </button>
              )}
              {hasChildren ? (
                <div className="pk-nav__panel">
                  <ul>
                    {item.children.map((c, j) => (
                      <li key={j}>
                        <SmartLink
                          link={c}
                          className="pk-nav__panel-link"
                          ariaCurrent={isActive(c.href, currentPath, locale) ? 'page' : undefined}
                        >
                          <span className="pk-nav__panel-label">{c.label}</span>
                          {withDescriptions && c.description ? (
                            <span className="pk-nav__panel-desc">{c.description}</span>
                          ) : null}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function DrawerNav({ items }: { items: ResolvedNavItem[] }) {
  return (
    <ul className="pk-drawer-nav">
      {items.map((item, i) => (
        <li key={i}>
          {item.link ? (
            <SmartLink link={item.link} className="pk-drawer-nav__top">
              {item.label}
            </SmartLink>
          ) : (
            <span className="pk-drawer-nav__top pk-drawer-nav__group">{item.label}</span>
          )}
          {item.children.length ? (
            <ul>
              {item.children.map((c, j) => (
                <li key={j}>
                  <SmartLink link={c}>{c.label}</SmartLink>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export function Header({
  locale,
  theme,
  settings,
  otherSiteName,
  navigation,
  alternates,
  currentPath,
  t,
}: {
  locale: Locale
  theme: ThemeConfigData
  settings: SiteSettingsData
  otherSiteName: string | null
  navigation: NavItem[]
  alternates: Alternates
  currentPath: string
  t: Dictionary
}) {
  const variant = theme.headerVariant
  const items = resolveNav(navigation, locale).slice(0, 7)
  const siteName = settings.siteName || t.portal
  const other = LOCALES.find((l) => l !== locale)!
  const subline = otherSiteName && otherSiteName !== siteName ? otherSiteName : settings.tagline
  const hasLogo = !!(theme.logos.primaryLight || theme.logos.primaryDark)

  const brand = (
    <Link href={localizedPath(locale)} className="pk-brand" prefetch={false}>
      {hasLogo ? (
        <Logo light={theme.logos.primaryLight} dark={theme.logos.primaryDark} alt="" height={variant === 'minimal' ? 36 : 44} />
      ) : (
        <span className="pk-brand__mark" aria-hidden="true">
          {Array.from(settings.siteShortName || siteName)[0]}
        </span>
      )}
      <span className="pk-brand__text">
        <span className="pk-brand__name">{variant === 'minimal' ? settings.siteShortName || siteName : siteName}</span>
        {variant !== 'minimal' && settings.siteShortName ? (
          <span className="pk-brand__short">{settings.siteShortName}</span>
        ) : null}
        {variant !== 'minimal' && subline ? (
          <span className="pk-brand__sub" lang={subline === otherSiteName ? other : undefined}>
            {subline}
          </span>
        ) : null}
      </span>
    </Link>
  )

  const utils = (
    <div className="pk-utils">
      <LocaleSwitch locale={locale} alternates={alternates} label={t.switchLanguage} />
      <ThemeToggle label={t.toggleTheme} />
      {items.length ? (
        <MobileNav openLabel={t.openMenu} closeLabel={t.closeMenu} title={t.menu}>
          <DrawerNav items={items} />
        </MobileNav>
      ) : null}
    </div>
  )

  const nav = (
    <DesktopNav
      items={items}
      locale={locale}
      currentPath={currentPath}
      label={t.mainNavigation}
      withDescriptions={variant === 'institutional'}
    />
  )

  if (variant === 'classic') {
    return (
      <header className="pk-header" data-testid="site-header" data-variant={variant}>
        <div className="pk-container pk-header__bar">
          {brand}
          {utils}
        </div>
        {items.length ? (
          <div className="pk-header__navrow">
            <div className="pk-container">{nav}</div>
          </div>
        ) : null}
      </header>
    )
  }

  return (
    <header className="pk-header" data-testid="site-header" data-variant={variant}>
      <div className="pk-container pk-header__bar">
        {brand}
        {nav}
        {utils}
      </div>
    </header>
  )
}
