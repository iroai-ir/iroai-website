import Link from 'next/link'
import { LOCALE_LABEL, type Locale } from '@/contracts/locales'

/** Subtle notice shown when the requested locale has no translation and default-locale content
 * is rendered instead. */
export function FallbackBanner({
  message,
  originalHref,
  originalLocale,
  linkLabel,
}: {
  message: string
  originalHref?: string
  originalLocale?: Locale
  linkLabel: string
}) {
  return (
    <div className="pk-fallback" role="note" data-testid="fallback-banner">
      <div className="pk-container pk-fallback__inner">
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="pk-fallback__icon">
          <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 9v5M10 6.2v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <p>{message}</p>
        {originalHref && originalLocale ? (
          <Link href={originalHref} lang={originalLocale} hrefLang={originalLocale} prefetch={false}>
            {linkLabel} ({LOCALE_LABEL[originalLocale]})
          </Link>
        ) : null}
      </div>
    </div>
  )
}
