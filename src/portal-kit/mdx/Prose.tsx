import type { Locale } from '@/contracts/locales'
import { renderMdxWithToc, type MdxHeading } from '@/mdx/render'

export type ProseWidth = 'prose' | 'wide' | 'full'

/** Minimum number of headings before a TOC rail is worth showing automatically. */
const AUTO_TOC_MIN_HEADINGS = 3

export function Toc({ headings, title }: { headings: MdxHeading[]; title: string }) {
  return (
    <nav className="pk-toc" aria-label={title}>
      <p className="pk-toc__title">{title}</p>
      <ol>
        {headings.map((h) => (
          <li key={h.id} data-depth={h.depth}>
            <a href={`#${encodeURIComponent(h.id)}`}>{h.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Render MDX through the shared Raasta renderer, with an optional sticky TOC rail. */
export function Prose({
  source,
  locale,
  toc = 'never',
  tocTitle,
  width = 'prose',
}: {
  source: string | null | undefined
  locale: Locale
  toc?: 'auto' | 'always' | 'never'
  tocTitle: string
  width?: ProseWidth
}) {
  if (!source?.trim()) return null
  const { html, headings } = renderMdxWithToc({ source, locale })
  if (!html) return null
  const showToc =
    toc !== 'never' && headings.length > 0 && (toc === 'always' || headings.length >= AUTO_TOC_MIN_HEADINGS)
  return (
    <div className="pk-prose-layout" data-width={width} data-toc={showToc ? 'true' : undefined}>
      <div className="pk-prose" dangerouslySetInnerHTML={{ __html: html }} />
      {showToc ? <Toc headings={headings} title={tocTitle} /> : null}
    </div>
  )
}
