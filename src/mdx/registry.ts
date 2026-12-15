import { isSafeUrl } from '@raasta/core'
import type { ComponentRenderContext, MdxComponentSpec, PropSpec, PropValue } from '@raasta/core'
import type { Locale } from '@/contracts/locales'
import type { MdxComponentName } from '@/contracts/mdx'
import { mdxT, type Bilingual, type MdxStringKey } from './i18n'

export interface BuildMdxComponentsOptions {
  /**
   * Language of the strings rendered inside components. Defaults to `ctx.locale`
   * (the page locale on the portal, the interface locale in the editor).
   */
  contentLocale?: Locale
  /** Map stored asset URLs (e.g. provider URIs) to displayable URLs. */
  resolveUrl?: (url: string) => string | null | undefined
}

export const CALLOUT_TYPES = ['info', 'notice', 'warning', 'official'] as const
export const BADGE_TONES = [
  'theory',
  'practice',
  'both',
  'neutral',
  'gold',
  'silver',
  'bronze',
  'honorable',
  'official',
] as const
export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const
export const TASK_FORMATS = ['written', 'coding_notebook', 'hybrid'] as const

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]!)

function str(value: PropValue | undefined): string {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return ''
}

function bool(value: PropValue | undefined, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value
  if (value === 'true') return true
  if (value === 'false') return false
  return fallback
}

function oneOf<T extends string>(value: PropValue | undefined, options: readonly T[], fallback: T): T {
  const s = str(value)
  return (options as readonly string[]).includes(s) ? (s as T) : fallback
}

const SLOT = 'data-rst-slot="children"'

type Spec = Omit<MdxComponentSpec, 'name' | 'render' | 'defaultChildren'> & {
  name: MdxComponentName
  render(ctx: ComponentRenderContext, h: RenderHelpers): string
  defaultChildren?: string | Bilingual
}

interface RenderHelpers {
  locale: Locale
  t(key: MdxStringKey): string
  /** Localized label for a known enum value, or the escaped raw value. */
  label(value: string): string
  url(value: PropValue | undefined): string
}

const P = {
  string(label: Bilingual, extra: Partial<PropSpec> = {}): PropSpec {
    return { type: 'string', label, ...extra }
  },
  ltr(label: Bilingual, extra: Partial<PropSpec> = {}): PropSpec {
    return { type: 'string', label, dir: 'ltr', ...extra }
  },
  url(label: Bilingual, extra: Partial<PropSpec> = {}): PropSpec {
    return { type: 'url', label, dir: 'ltr', ...extra }
  },
  enumOf(label: Bilingual, options: readonly string[], def: string, extra: Partial<PropSpec> = {}): PropSpec {
    return { type: 'enum', label, options: [...options], default: def, dir: 'ltr', ...extra }
  },
}

const TITLE: Bilingual = { en: 'Title', fa: 'عنوان' }

function metaList(items: Array<{ label: string; value: string; num?: boolean; ltr?: boolean }>): string {
  const rows = items
    .filter((i) => i.value)
    .map(
      (i) =>
        `<div class="rst-pk-meta-item"><dt class="rst-pk-meta-label">${escapeHtml(i.label)}</dt>` +
        `<dd class="rst-pk-meta-value${i.num ? ' rst-pk-num' : ''}"${i.ltr ? ' dir="ltr"' : ''}>${escapeHtml(i.value)}</dd></div>`,
    )
  return rows.length ? `<dl class="rst-pk-meta">${rows.join('')}</dl>` : ''
}

function collapsible(
  ctx: ComponentRenderContext,
  kind: 'hint' | 'solution' | 'accordion-item',
  kicker: string,
  title: string,
  open: boolean,
): string {
  const head =
    (kicker ? `<span class="rst-pk-collapsible-kicker">${escapeHtml(kicker)}</span>` : '') +
    (title ? `<span class="rst-pk-collapsible-title">${escapeHtml(title)}</span>` : '')
  const body = `<div class="rst-pk-collapsible-body" ${SLOT}></div>`
  const cls = `rst-pk-collapsible rst-pk-${kind}`
  if (ctx.target === 'editor') {
    return `<div class="${cls} rst-pk-static"><div class="rst-pk-collapsible-summary">${head}</div>${body}</div>`
  }
  return `<details class="${cls}"${open ? ' open' : ''}><summary class="rst-pk-collapsible-summary">${head}</summary>${body}</details>`
}

function badgeHtml(tone: string, defaultLabel: string, withSlot = true): string {
  return (
    `<span class="rst-pk-badge rst-pk-badge--${tone}">` +
    (withSlot ? `<span class="rst-pk-badge-slot" ${SLOT}></span>` : '') +
    `<span class="rst-pk-badge-default">${escapeHtml(defaultLabel)}</span></span>`
  )
}

const SPECS: Spec[] = [
  {
    name: 'Callout',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Callout', fa: 'کادر اطلاعیه' },
    description: { en: 'Bordered notice: info, notice, warning or official.', fa: 'کادر توضیح، اطلاعیه، هشدار یا بیانیهٔ رسمی.' },
    props: {
      type: P.enumOf({ en: 'Type', fa: 'نوع' }, CALLOUT_TYPES, 'info'),
      title: P.string(TITLE),
    },
    defaultChildren: { en: 'Write the notice text here.', fa: 'متن اطلاعیه را اینجا بنویسید.' },
    render(ctx, h) {
      const type = oneOf(ctx.props.type, CALLOUT_TYPES, 'info')
      const key = `callout${type[0]!.toUpperCase()}${type.slice(1)}` as MdxStringKey
      const title = str(ctx.props.title) || h.t(key)
      return (
        `<aside class="rst-pk-callout rst-pk-callout--${type}" role="note">` +
        `<div class="rst-pk-callout-title">${escapeHtml(title)}</div>` +
        `<div class="rst-pk-callout-body" ${SLOT}></div></aside>`
      )
    },
  },
  {
    name: 'Hint',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Hint', fa: 'راهنمایی' },
    description: { en: 'Collapsible, non-spoiler hint.', fa: 'راهنمایی تاشو بدون لو دادن پاسخ.' },
    props: { title: P.string(TITLE) },
    defaultChildren: { en: 'A short hint that does not reveal the answer.', fa: 'یک راهنمایی کوتاه که پاسخ را لو ندهد.' },
    render: (ctx, h) => collapsible(ctx, 'hint', h.t('hint'), str(ctx.props.title), false),
  },
  {
    name: 'Solution',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Solution', fa: 'پاسخ تشریحی' },
    description: { en: 'Collapsible full solution.', fa: 'پاسخ کامل تاشو.' },
    props: { title: P.string(TITLE) },
    defaultChildren: {
      en: 'Full solution. Equations work too: $\\nabla_\\theta \\mathcal{L}$.',
      fa: 'پاسخ کامل. معادله هم پشتیبانی می‌شود: $\\nabla_\\theta \\mathcal{L}$.',
    },
    render: (ctx, h) => collapsible(ctx, 'solution', h.t('solution'), str(ctx.props.title), false),
  },
  {
    name: 'ProblemCard',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Problem card', fa: 'کارت مسئله' },
    description: { en: 'Problem summary with difficulty, domain and year.', fa: 'خلاصهٔ مسئله با دشواری، حوزه و سال.' },
    props: {
      title: P.string(TITLE, { required: true }),
      difficulty: P.enumOf({ en: 'Difficulty', fa: 'دشواری' }, DIFFICULTIES, 'medium'),
      domain: P.ltr({ en: 'Domain', fa: 'حوزه' }),
      year: P.string({ en: 'Year', fa: 'سال' }),
      stage: P.string({ en: 'Stage', fa: 'مرحله' }),
    },
    defaultChildren: { en: 'One-paragraph summary of the problem.', fa: 'خلاصهٔ یک‌بندی مسئله.' },
    render(ctx, h) {
      const difficulty = str(ctx.props.difficulty)
      const meta = metaList([
        { label: h.t('difficulty'), value: difficulty ? h.label(difficulty) : '' },
        { label: h.t('domain'), value: str(ctx.props.domain), ltr: true },
        { label: h.t('year'), value: str(ctx.props.year), num: true },
        { label: h.t('stage'), value: str(ctx.props.stage) },
      ])
      const tone = (DIFFICULTIES as readonly string[]).includes(difficulty) ? ` rst-pk-problem--${difficulty}` : ''
      return (
        `<article class="rst-pk-problem${tone}">` +
        `<div class="rst-pk-problem-title">${escapeHtml(str(ctx.props.title))}</div>${meta}` +
        `<div class="rst-pk-problem-body" ${SLOT}></div></article>`
      )
    },
  },
  {
    name: 'TaskMetaBar',
    kind: 'flow',
    hasChildren: false,
    label: { en: 'Task metadata bar', fa: 'نوار مشخصات مسئله' },
    description: { en: 'Stage, edition, date, domain, format and download links.', fa: 'مرحله، دوره، تاریخ، حوزه، قالب و پیوندهای دریافت.' },
    props: {
      domain: P.ltr({ en: 'Domain', fa: 'حوزه' }),
      format: P.enumOf({ en: 'Format', fa: 'قالب' }, TASK_FORMATS, 'written'),
      stage: P.string({ en: 'Stage', fa: 'مرحله' }),
      edition: P.string({ en: 'Edition', fa: 'دوره' }),
      date: P.string({ en: 'Date', fa: 'تاریخ' }),
      datasetUrl: P.url({ en: 'Dataset URL', fa: 'نشانی مجموعه‌داده' }),
      notebookUrl: P.url({ en: 'Notebook URL', fa: 'نشانی نوت‌بوک' }),
    },
    render(ctx, h) {
      const format = str(ctx.props.format)
      const meta = metaList([
        { label: h.t('stage'), value: str(ctx.props.stage) },
        { label: h.t('edition'), value: str(ctx.props.edition), num: true },
        { label: h.t('date'), value: str(ctx.props.date), num: true },
        { label: h.t('domain'), value: str(ctx.props.domain), ltr: true },
        { label: h.t('format'), value: format ? h.label(format) : '' },
      ])
      const links = [
        ['datasetUrl', 'dataset'],
        ['notebookUrl', 'notebook'],
      ]
        .map(([prop, key]) => {
          const href = h.url(ctx.props[prop!])
          return href
            ? `<a class="rst-pk-button rst-pk-taskmeta-link" href="${escapeHtml(href)}">${escapeHtml(h.t(key as MdxStringKey))}</a>`
            : ''
        })
        .join('')
      return (
        `<div class="rst-pk-taskmeta">${meta}` +
        (links ? `<div class="rst-pk-taskmeta-links">${links}</div>` : '') +
        `</div>`
      )
    },
  },
  {
    name: 'DownloadBox',
    kind: 'flow',
    hasChildren: false,
    label: { en: 'Download box', fa: 'کادر دریافت فایل' },
    description: { en: 'Downloadable file with format and size.', fa: 'فایل قابل دریافت با قالب و حجم.' },
    props: {
      title: P.string(TITLE, { required: true }),
      url: P.url({ en: 'File URL', fa: 'نشانی فایل' }, { required: true }),
      format: P.ltr({ en: 'Format', fa: 'قالب' }),
      size: P.ltr({ en: 'Size', fa: 'حجم' }),
    },
    render(ctx, h) {
      const href = h.url(ctx.props.url)
      const format = str(ctx.props.format)
      const size = str(ctx.props.size)
      const meta = [format && `<span class="rst-pk-download-format">${escapeHtml(format.toUpperCase())}</span>`, size && `<span class="rst-pk-download-size rst-pk-num">${escapeHtml(size)}</span>`]
        .filter(Boolean)
        .join('')
      return (
        `<div class="rst-pk-download">` +
        `<div class="rst-pk-download-info"><span class="rst-pk-download-title">${escapeHtml(str(ctx.props.title) || h.t('document'))}</span>` +
        (meta ? `<span class="rst-pk-download-meta" dir="ltr">${meta}</span>` : '') +
        `</div>` +
        (href ? `<a class="rst-pk-button rst-pk-button--primary" href="${escapeHtml(href)}">${escapeHtml(h.t('download'))}</a>` : '') +
        `</div>`
      )
    },
  },
  {
    name: 'PdfViewer',
    kind: 'flow',
    hasChildren: false,
    label: { en: 'PDF viewer', fa: 'نمایشگر PDF' },
    description: { en: 'Embedded PDF with an open link fallback.', fa: 'نمایش PDF درون صفحه با پیوند جایگزین.' },
    props: {
      url: P.url({ en: 'PDF URL', fa: 'نشانی PDF' }, { required: true }),
      title: P.string(TITLE),
      height: { type: 'number', label: { en: 'Height (px)', fa: 'ارتفاع (پیکسل)' }, dir: 'ltr' },
    },
    render(ctx, h) {
      const href = h.url(ctx.props.url)
      const title = str(ctx.props.title) || h.t('document')
      const raw = Number(ctx.props.height)
      const height = Number.isFinite(raw) && raw >= 200 && raw <= 2000 ? Math.round(raw) : 0
      return (
        `<figure class="rst-pk-pdf"${height ? ` data-pk-height="${height}"` : ''}>` +
        `<div class="rst-pk-pdf-frame"></div>` +
        `<figcaption class="rst-pk-pdf-caption"><span class="rst-pk-pdf-kind" dir="ltr">PDF</span>` +
        `<span class="rst-pk-pdf-title">${escapeHtml(title)}</span>` +
        (href ? `<a class="rst-pk-button rst-pk-pdf-open" href="${escapeHtml(href)}">${escapeHtml(h.t('openPdf'))}</a>` : '') +
        `</figcaption></figure>`
      )
    },
  },
  {
    name: 'SyllabusMatrix',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Syllabus matrix', fa: 'جدول سرفصل‌ها' },
    description: { en: 'Wraps a table; mark cells with <Badge tone="theory|practice|both" />.', fa: 'یک جدول را دربر می‌گیرد؛ خانه‌ها را با <Badge tone="theory|practice|both" /> علامت بزنید.' },
    props: {
      title: P.string(TITLE),
      legend: { type: 'boolean', label: { en: 'Show legend', fa: 'نمایش راهنما' }, default: true },
    },
    defaultChildren: {
      en: '| Topic | Track |\n| --- | --- |\n| Linear regression | <Badge tone="theory" /> |\n| Training a CNN | <Badge tone="practice" /> |\n| Gradient descent | <Badge tone="both" /> |',
      fa: '| موضوع | بخش |\n| --- | --- |\n| رگرسیون خطی | <Badge tone="theory" /> |\n| آموزش شبکهٔ کانولوشنی | <Badge tone="practice" /> |\n| گرادیان کاهشی | <Badge tone="both" /> |',
    },
    render(ctx, h) {
      const title = str(ctx.props.title)
      const legend = bool(ctx.props.legend, true)
        ? `<span class="rst-pk-syllabus-legend">${(['theory', 'practice', 'both'] as const).map((t) => badgeHtml(t, h.t(t), false)).join('')}</span>`
        : ''
      const head = title || legend ? `<div class="rst-pk-syllabus-head">${title ? `<span class="rst-pk-syllabus-title">${escapeHtml(title)}</span>` : ''}${legend}</div>` : ''
      return `<div class="rst-pk-syllabus">${head}<div class="rst-pk-syllabus-body" ${SLOT}></div></div>`
    },
  },
  {
    name: 'Badge',
    kind: 'text',
    hasChildren: true,
    label: { en: 'Badge', fa: 'برچسب' },
    description: { en: 'Inline tag: theory, practice, both, medals or official.', fa: 'برچسب درون‌خطی: نظری، عملی، هر دو، مدال‌ها یا رسمی.' },
    props: { tone: P.enumOf({ en: 'Tone', fa: 'نوع' }, BADGE_TONES, 'neutral') },
    render(ctx, h) {
      const tone = oneOf(ctx.props.tone, BADGE_TONES, 'neutral')
      return badgeHtml(tone, h.t(tone))
    },
  },
  {
    name: 'Accordion',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Accordion', fa: 'آکاردئون' },
    description: { en: 'Group of collapsible items.', fa: 'گروهی از بخش‌های تاشو.' },
    defaultChildren: {
      en: '<AccordionItem title="Question">\n\nAnswer.\n\n</AccordionItem>',
      fa: '<AccordionItem title="پرسش">\n\nپاسخ.\n\n</AccordionItem>',
    },
    render: () => `<div class="rst-pk-accordion" ${SLOT}></div>`,
  },
  {
    name: 'AccordionItem',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Accordion item', fa: 'بخش آکاردئون' },
    description: { en: 'Collapsible item inside an Accordion.', fa: 'بخش تاشو درون آکاردئون.' },
    props: {
      title: P.string(TITLE, { required: true }),
      open: { type: 'boolean', label: { en: 'Open by default', fa: 'باز به‌طور پیش‌فرض' }, default: false },
    },
    defaultChildren: { en: 'Answer.', fa: 'پاسخ.' },
    render: (ctx) => collapsible(ctx, 'accordion-item', '', str(ctx.props.title), bool(ctx.props.open, false)),
  },
  {
    name: 'Tabs',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Tabs', fa: 'زبانه‌ها' },
    description: { en: 'Tabbed panels; each child is a <Tab label="…">.', fa: 'پنل‌های زبانه‌ای؛ هر فرزند یک <Tab label="…"> است.' },
    defaultChildren: {
      en: '<Tab label="Python">\n\n```python\nprint("hello")\n```\n\n</Tab>\n\n<Tab label="Notes">\n\nText.\n\n</Tab>',
      fa: '<Tab label="Python">\n\n```python\nprint("hello")\n```\n\n</Tab>\n\n<Tab label="توضیح">\n\nمتن.\n\n</Tab>',
    },
    render: () => `<div class="rst-pk-tabs" ${SLOT}></div>`,
  },
  {
    name: 'Tab',
    kind: 'flow',
    hasChildren: true,
    label: { en: 'Tab', fa: 'زبانه' },
    description: { en: 'One panel inside Tabs.', fa: 'یک پنل درون زبانه‌ها.' },
    props: { label: P.string({ en: 'Label', fa: 'برچسب' }, { required: true }) },
    defaultChildren: { en: 'Tab content.', fa: 'محتوای زبانه.' },
    render(ctx, h) {
      const label = str(ctx.props.label) || h.t('tab')
      return (
        `<section class="rst-pk-tab"><div class="rst-pk-tab-label">${escapeHtml(label)}</div>` +
        `<div class="rst-pk-tab-panel" ${SLOT}></div></section>`
      )
    },
  },
]

const ENUM_LABELS = new Set<string>([...DIFFICULTIES, ...TASK_FORMATS])

/** Build the allowlisted component registry. Server-safe (no DOM access). */
export function buildMdxComponents(options: BuildMdxComponentsOptions = {}): MdxComponentSpec[] {
  const defaultLocale: Locale = options.contentLocale ?? 'en'
  return SPECS.map((spec) => {
    const { render, defaultChildren, ...rest } = spec
    const out: MdxComponentSpec = {
      ...rest,
      render(ctx) {
        const locale: Locale = options.contentLocale ?? (ctx.locale === 'fa' ? 'fa' : 'en')
        const helpers: RenderHelpers = {
          locale,
          t: (key) => mdxT(key, locale),
          label: (value) => (ENUM_LABELS.has(value) ? mdxT(value as MdxStringKey, locale) : value),
          url(value) {
            const raw = str(value)
            if (!raw || !isSafeUrl(raw, 'link')) return ''
            const resolved = options.resolveUrl ? options.resolveUrl(raw) : raw
            return resolved && isSafeUrl(resolved, 'link') ? resolved : ''
          },
        }
        return render(ctx, helpers)
      },
    }
    if (defaultChildren) {
      out.defaultChildren = typeof defaultChildren === 'string' ? defaultChildren : defaultChildren[defaultLocale]
    }
    return out
  })
}

/** Default registry (strings follow the render locale). */
export const mdxComponents: MdxComponentSpec[] = buildMdxComponents()
