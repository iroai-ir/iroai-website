import { renderToHtml, type RenderOptions } from '@raasta/renderer'
import type { MdxComponentSpec } from '@raasta/core'
import { LOCALE_DIR, type Locale } from '@/contracts/locales'
import type { MdxRenderInput } from '@/contracts/mdx'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { MDX_PIPELINE_OPTIONS, MDX_SANITIZE_EXTENSION } from './options'
import { buildMdxComponents, escapeHtml } from './registry'

export interface MdxHeading {
  id: string
  text: string
  depth: 2 | 3
}

export interface MdxRenderResult {
  html: string
  headings: MdxHeading[]
}

const resolveUrl = (url: string) => resolveAssetUrl(url) ?? url

const registries = new Map<Locale, MdxComponentSpec[]>()
function registryFor(locale: Locale): MdxComponentSpec[] {
  let r = registries.get(locale)
  if (!r) {
    r = buildMdxComponents({ contentLocale: locale, resolveUrl })
    registries.set(locale, r)
  }
  return r
}

function renderOptions(input: MdxRenderInput): RenderOptions {
  return {
    format: 'mdx',
    pipeline: { ...MDX_PIPELINE_OPTIONS },
    components: registryFor(input.locale),
    locale: input.locale,
    contentLanguage: input.locale,
    dir: input.dir ?? LOCALE_DIR[input.locale],
    rawHtml: true,
    math: true,
    mermaid: false,
    target: 'render',
    resolveUrl,
    sanitize: MDX_SANITIZE_EXTENSION,
  }
}

function fallbackHtml(input: MdxRenderInput): string {
  const dir = input.dir ?? LOCALE_DIR[input.locale]
  return `<div class="rst-content rst-pk-fallback" dir="${dir}" lang="${input.locale}"><pre dir="auto">${escapeHtml(input.source)}</pre></div>`
}

/** Render allowlisted MDX to sanitized HTML (server-side, no DOM). Never throws. */
export function renderMdx(input: MdxRenderInput): string {
  if (!input.source?.trim()) return ''
  try {
    return renderToHtml(input.source, renderOptions(input))
  } catch (error) {
    console.error('[mdx] render failed', error)
    try {
      return renderToHtml(input.source, { ...renderOptions(input), format: 'md', pipeline: { format: 'md' } })
    } catch {
      return fallbackHtml(input)
    }
  }
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === '#') {
      const n = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) ? String.fromCodePoint(n) : m
    }
    return ENTITIES[code.toLowerCase()] ?? m
  })
}

function headingText(inner: string): string {
  const withoutMath = inner.replace(/<span class="katex-mathml">[\s\S]*?<\/span>(?=<span class="katex-html")/g, '')
  return decodeEntities(withoutMath.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()
}

/** Stable, Unicode-aware slug (keeps Persian letters; ZWNJ and spaces become hyphens). */
export function slugify(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[‌‍\s]+/g, '-')
    .replace(/[^\p{L}\p{M}\p{N}_-]+/gu, '')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
}

const HEADING_RE = /<h([23])((?:\s[^>]*)?)>([\s\S]*?)<\/h\1>/g

/** Render MDX and assign stable ids to h2/h3 for a table of contents. */
export function renderMdxWithToc(input: MdxRenderInput): MdxRenderResult {
  const html = renderMdx(input)
  const headings: MdxHeading[] = []
  const used = new Map<string, number>()
  const taken = new Set<string>()
  const out = html.replace(HEADING_RE, (_m, level: string, attrs: string, inner: string) => {
    const text = headingText(inner)
    const base = slugify(text) || `section-${headings.length + 1}`
    let n = used.get(base) ?? 0
    let id = n ? `${base}-${n + 1}` : base
    while (taken.has(id)) id = `${base}-${++n + 1}`
    used.set(base, n + 1)
    taken.add(id)
    const depth = Number(level) as 2 | 3
    headings.push({ id, text, depth })
    const cleanAttrs = attrs.replace(/\s+id="[^"]*"/g, '')
    return `<h${level} id="${escapeHtml(id)}"${cleanAttrs}>${inner}</h${level}>`
  })
  return { html: out, headings }
}
