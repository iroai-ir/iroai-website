import { describe, expect, it } from 'vitest'
import { renderMdx, renderMdxWithToc, slugify } from '@/mdx/render'
import { mdxValidationMessage, validateMdxSource } from '@/mdx/validate'

describe('Raasta MDX validation & safe rendering', () => {
  it('renders allowlisted institutional & scientific components in fa and en', () => {
    const source = String.raw`
## Gradient Descent

$$\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)$$

<Callout type="official" title="Official Notice">
All rules apply equally.
</Callout>

<Hint>Check the derivative sign.</Hint>

<Solution>Set gradient to zero.</Solution>

<SyllabusMatrix title="Matrix">
| Topic | Track |
| --- | --- |
| Optimization | <Badge tone="both" /> |
</SyllabusMatrix>
`
    const faHtml = renderMdx({ source, locale: 'fa' })
    expect(faHtml).toContain('rst-pk-callout--official')
    expect(faHtml).toContain('<details class="rst-pk-collapsible rst-pk-hint"')
    expect(faHtml).toContain('<details class="rst-pk-collapsible rst-pk-solution"')
    expect(faHtml).toContain('rst-pk-syllabus')
    expect(faHtml).toContain('rst-pk-badge--both')
    expect(faHtml).toContain('katex')

    const enHtml = renderMdx({ source, locale: 'en' })
    expect(enHtml).toContain('Hint')
    expect(enHtml).toContain('Solution')
    expect(enHtml).toContain('Both')
  })

  it('extracts deterministic heading IDs for the TOC rail including Persian text', () => {
    const { html, headings } = renderMdxWithToc({
      source: '## بخش اول\n\nText\n\n### زیربخش\n\n## بخش اول',
      locale: 'fa',
    })
    expect(headings).toHaveLength(3)
    expect(headings[0]!.id).toBe('بخش-اول')
    expect(headings[1]!.depth).toBe(3)
    expect(headings[2]!.id).toBe('بخش-اول-2')
    expect(html).toContain(`id="${headings[0]!.id}"`)
    expect(slugify('Linear Algebra — 1')).toBe('linear-algebra-1')
  })

  it('rejects unknown components and ESM imports while stripping script XSS', () => {
    const issues = validateMdxSource('import x from "fs"\n\n<UnknownWidget />')
    expect(issues.some((i) => i.severity === 'error')).toBe(true)
    expect(mdxValidationMessage('<UnknownWidget />')).not.toBe(true)

    const rendered = renderMdx({ source: '<script>window.__xss=1</script>\n\nHello', locale: 'en' })
    expect(rendered).not.toContain('<script')
    expect(rendered).toContain('Hello')
  })
})
