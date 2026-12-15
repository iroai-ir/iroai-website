import type { FaqBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { renderMdx } from '@/mdx/render'

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

/** Frequently asked questions rendered with native `<details>` and optional FAQPage JSON-LD. */
export function FaqBlock({ block, locale }: { block: FaqBlockData; locale: Locale }) {
  if (!block.items?.length) return null

  const rendered = block.items.map((item) => ({
    question: item.question,
    html: renderMdx({ source: item.answerMdx, locale }),
  }))

  const jsonLd = block.emitJsonLd
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: rendered.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: stripTags(item.html),
          },
        })),
      }
    : null

  return (
    <div className="pk-container pk-section">
      {block.heading ? <h2 className="pk-section__title pk-section__title--spaced">{block.heading}</h2> : null}
      <div className="pk-faq">
        {rendered.map((item, i) => (
          <details key={i} className="pk-faq__item">
            <summary className="pk-faq__q">{item.question}</summary>
            <div className="pk-faq__a" dangerouslySetInnerHTML={{ __html: item.html }} />
          </details>
        ))}
      </div>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      ) : null}
    </div>
  )
}
