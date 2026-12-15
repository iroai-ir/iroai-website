import { LOCALE_LABEL, LOCALES, type Locale } from '@/contracts/locales'
import type { Alternates } from '../routing/alternates'

const SHORT: Record<Locale, string> = { fa: 'FA', en: 'EN' }

/** Bordered `FA | EN` segmented switcher linking to the localized URL of the current document. */
export function LocaleSwitch({ locale, alternates, label }: { locale: Locale; alternates: Alternates; label: string }) {
  return (
    <nav className="pk-locale-switch" aria-label={label}>
      {LOCALES.map((l) => (
        <a
          key={l}
          href={alternates[l]}
          hrefLang={l}
          lang={l}
          title={LOCALE_LABEL[l]}
          aria-current={l === locale ? 'true' : undefined}
          data-testid={`locale-switch-${l}`}
        >
          <span aria-hidden="true">{SHORT[l]}</span>
          <span className="pk-sr-only">{LOCALE_LABEL[l]}</span>
        </a>
      ))}
    </nav>
  )
}
