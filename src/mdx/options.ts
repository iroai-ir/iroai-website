/** Parser flags shared by the renderer, the validator and the editor field. */
export const MDX_PIPELINE_OPTIONS = {
  format: 'mdx',
  mdx: true,
  rawHtml: true,
  allowEsm: false,
  allowExpressions: false,
  unknownComponents: false,
} as const

/** Editor feature flags mirroring what the public renderer supports. */
export const MDX_EDITOR_FEATURES = {
  rawHtml: true,
  customJsx: true,
  unknownComponents: false,
  allowEsm: false,
  allowExpressions: false,
  mermaid: false,
  math: true,
} as const

/** Sanitizer additions on top of Raasta's allowlist (component data the enhancer reads). */
export const MDX_SANITIZE_EXTENSION = {
  attributes: { figure: ['dataPkHeight'] },
}

/** Public path of the self-hosted KaTeX fonts (see scripts/copy-katex-fonts.mjs). */
export const KATEX_FONTS_URL = '/vendor/katex/fonts'
