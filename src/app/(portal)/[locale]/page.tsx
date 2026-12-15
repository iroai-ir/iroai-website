import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale } from '@/contracts/locales'
import { BlockRenderer } from '@/portal-kit/blocks'
import { getHomePage, getSettings, getTheme } from '@/portal-kit/data'
import { getDictionary } from '@/portal-kit/i18n'
import { SiteShell } from '@/portal-kit/layout/SiteShell'
import { homeAlternates } from '@/portal-kit/routing/alternates'
import { buildPortalMetadata } from '@/portal-kit/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [home, settings, theme] = await Promise.all([getHomePage(locale), getSettings(locale), getTheme(locale)])
  const t = getDictionary(locale)
  return buildPortalMetadata({
    locale,
    title: home?.doc.title || settings.siteName || t.home,
    description: settings.seo?.defaultDescription || settings.tagline,
    seo: home?.doc.seo,
    alternates: homeAlternates(),
    settings,
    theme,
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const home = await getHomePage(locale)
  const alternates = homeAlternates()

  if (!home) {
    const t = getDictionary(locale)
    return (
      <SiteShell locale={locale} alternates={alternates}>
        <div className="pk-container pk-section">
          <div className="pk-empty">
            <h1 className="pk-empty__title">{t.siteNotConfiguredTitle}</h1>
            <p>{t.siteNotConfiguredBody}</p>
            <Link href="/admin" className="pk-btn pk-btn--primary" prefetch={false}>
              {t.openAdmin}
            </Link>
          </div>
        </div>
      </SiteShell>
    )
  }

  return (
    <SiteShell
      locale={locale}
      alternates={alternates}
      fallback={home.missingLocale ? {} : null}
      updatedAt={home.doc.updatedAt}
    >
      <BlockRenderer blocks={home.doc.blocks} locale={locale} />
    </SiteShell>
  )
}
