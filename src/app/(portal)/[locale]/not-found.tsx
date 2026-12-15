import { cookies, headers } from 'next/headers'
import Link from 'next/link'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/contracts/locales'
import { getDictionary } from '@/portal-kit/i18n'
import { SiteShell } from '@/portal-kit/layout/SiteShell'
import { localizedPath } from '@/portal-kit/links/resolveLink'
import { homeAlternates } from '@/portal-kit/routing/alternates'

async function resolveLocale(): Promise<Locale> {
  try {
    const h = await headers()
    const fromHeader = h.get('x-portal-locale')
    if (isLocale(fromHeader)) return fromHeader
  } catch {
    /* ignore */
  }
  try {
    const c = await cookies()
    const fromCookie = c.get('portal-locale')?.value
    if (isLocale(fromCookie)) return fromCookie
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE
}

export default async function LocaleNotFound() {
  const locale = await resolveLocale()
  const t = getDictionary(locale)

  return (
    <SiteShell locale={locale} alternates={homeAlternates()}>
      <div className="pk-container pk-section">
        <div className="pk-empty">
          <h1 className="pk-empty__title">{t.notFoundTitle}</h1>
          <p>{t.notFoundBody}</p>
          <Link href={localizedPath(locale)} className="pk-btn pk-btn--primary" prefetch={false}>
            {t.backHome}
          </Link>
        </div>
      </div>
    </SiteShell>
  )
}
