import type { CtaLink } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { SmartLink } from '../layout/SmartLink'
import { resolveLink } from '../links/resolveLink'

/** Render a group of CTA links resolved for the active locale. */
export function CtaGroup({
  ctas,
  locale,
  className = 'pk-ctas',
}: {
  ctas?: CtaLink[] | null
  locale: Locale
  className?: string
}) {
  const items = (ctas ?? [])
    .map((cta) => {
      const link = resolveLink(cta, locale)
      return link && link.label ? { link, variant: cta.variant ?? 'primary' } : null
    })
    .filter((x): x is NonNullable<typeof x> => !!x)

  if (!items.length) return null

  return (
    <div className={className}>
      {items.map((item, i) => (
        <SmartLink key={i} link={item.link} className={`pk-btn pk-btn--${item.variant}`}>
          {item.link.label}
          {item.variant === 'link' ? (
            <svg aria-hidden="true" className="pk-view-all__arrow" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10h14m-6-6 6 6-6 6" />
            </svg>
          ) : null}
        </SmartLink>
      ))}
    </div>
  )
}
