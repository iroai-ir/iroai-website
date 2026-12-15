import Link from 'next/link'
import type { ReactNode } from 'react'
import type { ResolvedLink } from '../links/resolveLink'

/** Anchor for a resolved LinkRef: next/link for internal paths, a safe plain anchor otherwise. */
export function SmartLink({
  link,
  className,
  children,
  ariaCurrent,
  ...rest
}: {
  link: Pick<ResolvedLink, 'href' | 'external' | 'target' | 'rel'>
  className?: string
  children: ReactNode
  ariaCurrent?: 'page' | 'location'
  'data-testid'?: string
}) {
  if (link.external || link.target || !link.href.startsWith('/')) {
    return (
      <a href={link.href} className={className} target={link.target} rel={link.rel} aria-current={ariaCurrent} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} aria-current={ariaCurrent} prefetch={false} {...rest}>
      {children}
    </Link>
  )
}
