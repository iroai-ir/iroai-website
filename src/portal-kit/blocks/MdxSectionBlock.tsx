import type { MdxSectionBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { localizeDigits } from '../format'
import type { Dictionary } from '../i18n'
import { Prose } from '../mdx/Prose'

/** Prose section backed by Raasta MDX with optional eyebrow, heading and TOC rail. */
export function MdxSectionBlock({
  block,
  locale,
  first,
  t,
}: {
  block: MdxSectionBlockData
  locale: Locale
  first: boolean
  t: Dictionary
}) {
  const Heading = first ? 'h1' : 'h2'
  return (
    <div className="pk-container pk-section">
      {block.eyebrow || block.heading ? (
        <header className="pk-section__head">
          {block.eyebrow ? <p className="pk-eyebrow">{localizeDigits(block.eyebrow, locale)}</p> : null}
          {block.heading ? <Heading className={first ? 'pk-page-title' : 'pk-section__title'}>{localizeDigits(block.heading, locale)}</Heading> : null}
        </header>
      ) : null}
      <Prose
        source={block.body}
        locale={locale}
        width={block.width}
        toc={block.showToc ? 'always' : 'never'}
        tocTitle={t.onThisPage}
      />
    </div>
  )
}
