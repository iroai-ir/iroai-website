import type { Locale } from '@/contracts/locales'
import { MdxEnhancer } from './MdxEnhancer'
import { renderMdx } from './render'

function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export interface MdxContentProps {
  source: string | null | undefined
  locale: Locale
  className?: string
  /** Neutral-block direction; defaults to the locale direction. */
  dir?: 'rtl' | 'ltr'
  /** Pre-rendered HTML (e.g. from `renderMdxWithToc`) to avoid rendering twice. */
  html?: string
  /** Disable the client enhancer (tabs, PDF embeds, copy buttons). */
  enhance?: boolean
  /** Extra origins whose PDFs may be embedded inline. */
  pdfOrigins?: string[]
}

/** Server component: sanitized MDX output (`.rst-content` inside) plus a tiny enhancer island. */
export function MdxContent({ source, locale, className, dir, html, enhance = true, pdfOrigins }: MdxContentProps) {
  const out = html ?? (source ? renderMdx({ source, locale, dir }) : '')
  if (!out) return null
  return (
    <>
      <div className={className ? `rst-pk-mdx ${className}` : 'rst-pk-mdx'} dangerouslySetInnerHTML={{ __html: out }} />
      {enhance ? <MdxEnhancer locale={locale} version={hash(out)} pdfOrigins={pdfOrigins} /> : null}
    </>
  )
}
