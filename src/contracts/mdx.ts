/** Allowlisted MDX components shared by the Raasta editor and the public renderer. */
export const MDX_COMPONENT_NAMES = [
  'Callout',
  'Hint',
  'Solution',
  'ProblemCard',
  'TaskMetaBar',
  'DownloadBox',
  'PdfViewer',
  'SyllabusMatrix',
  'Badge',
  'Accordion',
  'AccordionItem',
  'Tabs',
  'Tab',
] as const
export type MdxComponentName = (typeof MDX_COMPONENT_NAMES)[number]

export interface MdxRenderInput {
  source: string
  locale: import('./locales').Locale
  /** Fallback direction for neutral blocks; defaults to the locale direction. */
  dir?: 'rtl' | 'ltr'
}
