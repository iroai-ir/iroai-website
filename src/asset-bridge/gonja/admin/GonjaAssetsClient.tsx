'use client'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/700.css'
import { useEffect, useState } from 'react'
import { useTranslation } from '@payloadcms/ui'
import { GonjaExplorer } from '@gonja/react'
import { createClient } from '@gonja/ui/client'
import { toUiLocale } from '../../i18n'

export function GonjaAssetsClient() {
  const { i18n } = useTranslation()
  const locale = toUiLocale(i18n.language)

  const [client] = useState(
    () =>
      createClient({
        baseUrl: '/api/gonja',
        locale,
        themeRoot: typeof document !== 'undefined' ? document.documentElement : undefined,
      }),
  )

  useEffect(() => {
    client.setLocale(locale)
  }, [client, locale])

  return (
    <div data-testid="gonja-admin-view" className="gonja-payload" dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <GonjaExplorer client={client} locale={locale} height="calc(100dvh - 11rem)" />
    </div>
  )
}
