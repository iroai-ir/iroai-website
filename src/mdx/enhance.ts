import type { Locale } from '@/contracts/locales'
import { mdxT } from './i18n'

export interface EnhanceOptions {
  locale: Locale
  /** Extra origins whose PDFs may be embedded (same-origin is always allowed). */
  pdfOrigins?: string[]
}

const DONE = 'data-pk-enhanced'
let uid = 0

/** Progressive enhancement for server-rendered MDX. Idempotent; returns a cleanup function. */
export function enhanceMdx(root: ParentNode | null | undefined, options: EnhanceOptions): () => void {
  if (!root) return () => {}
  const cleanups: Array<() => void> = []
  for (const el of root.querySelectorAll<HTMLElement>(`.rst-pk-tabs:not([${DONE}])`)) cleanups.push(enhanceTabs(el))
  for (const el of root.querySelectorAll<HTMLElement>(`.rst-pk-pdf:not([${DONE}])`)) cleanups.push(enhancePdf(el, options))
  for (const el of root.querySelectorAll<HTMLElement>(`.rst-code-block:not([${DONE}])`)) cleanups.push(enhanceCode(el, options))
  return () => cleanups.forEach((fn) => fn())
}

function enhanceTabs(tabsEl: HTMLElement): () => void {
  const items = [...tabsEl.children].filter(
    (c): c is HTMLElement => c instanceof HTMLElement && !!c.querySelector(':scope > .rst-pk-tab'),
  )
  if (!items.length) return () => {}
  const doc = tabsEl.ownerDocument
  const base = `pk-tabs-${++uid}`
  const list = doc.createElement('div')
  list.className = 'rst-pk-tablist'
  list.setAttribute('role', 'tablist')
  const buttons = items.map((item, i) => {
    const label = item.querySelector(':scope > .rst-pk-tab > .rst-pk-tab-label')?.textContent?.trim() || String(i + 1)
    const panel = item.querySelector<HTMLElement>(':scope > .rst-pk-tab') ?? item
    const btn = doc.createElement('button')
    btn.type = 'button'
    btn.id = `${base}-tab-${i}`
    btn.textContent = label
    btn.setAttribute('role', 'tab')
    btn.setAttribute('aria-controls', `${base}-panel-${i}`)
    panel.id = `${base}-panel-${i}`
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', btn.id)
    panel.tabIndex = 0
    list.append(btn)
    return btn
  })
  const select = (index: number, focus: boolean) => {
    buttons.forEach((b, i) => {
      const on = i === index
      b.setAttribute('aria-selected', String(on))
      b.tabIndex = on ? 0 : -1
      items[i]!.hidden = !on
    })
    if (focus) buttons[index]!.focus()
  }
  const onClick = (e: Event) => {
    const i = buttons.indexOf(e.target as HTMLButtonElement)
    if (i >= 0) select(i, false)
  }
  const onKey = (e: KeyboardEvent) => {
    const i = buttons.indexOf(e.target as HTMLButtonElement)
    if (i < 0) return
    const rtl = getComputedStyle(list).direction === 'rtl'
    const next = rtl ? 'ArrowLeft' : 'ArrowRight'
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft'
    let to = -1
    if (e.key === next) to = (i + 1) % buttons.length
    else if (e.key === prev) to = (i - 1 + buttons.length) % buttons.length
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = buttons.length - 1
    if (to < 0) return
    e.preventDefault()
    select(to, true)
  }
  list.addEventListener('click', onClick)
  list.addEventListener('keydown', onKey)
  tabsEl.prepend(list)
  tabsEl.setAttribute(DONE, '')
  select(0, false)
  return () => {
    list.removeEventListener('click', onClick)
    list.removeEventListener('keydown', onKey)
    list.remove()
    items.forEach((item) => (item.hidden = false))
    tabsEl.removeAttribute(DONE)
  }
}

/** Whether a PDF URL may be embedded: same-origin or an explicitly allowed origin, http(s) only. */
export function canEmbedPdf(href: string, pageOrigin: string, allowed: string[] = []): boolean {
  let url: URL
  try {
    url = new URL(href, pageOrigin)
  } catch {
    return false
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return false
  return url.origin === pageOrigin || allowed.includes(url.origin)
}

function enhancePdf(fig: HTMLElement, options: EnhanceOptions): () => void {
  fig.setAttribute(DONE, '')
  const link = fig.querySelector<HTMLAnchorElement>('a.rst-pk-pdf-open')
  const frame = fig.querySelector<HTMLElement>('.rst-pk-pdf-frame')
  const win = fig.ownerDocument.defaultView
  const reset = () => fig.removeAttribute(DONE)
  if (!link || !frame || !win) return reset
  if (!canEmbedPdf(link.href, win.location.origin, options.pdfOrigins)) return reset
  const height = Number(fig.dataset.pkHeight)
  if (Number.isFinite(height) && height > 0) fig.style.setProperty('--pk-pdf-height', `${height}px`)
  const mount = () => {
    if (frame.firstChild) return
    const iframe = fig.ownerDocument.createElement('iframe')
    iframe.src = link.href
    iframe.title = fig.querySelector('.rst-pk-pdf-title')?.textContent ?? 'PDF'
    iframe.loading = 'lazy'
    iframe.referrerPolicy = 'same-origin'
    frame.append(iframe)
  }
  if (!('IntersectionObserver' in win)) {
    mount()
    return reset
  }
  const io = new win.IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        mount()
        io.disconnect()
      }
    },
    { rootMargin: '200px' },
  )
  io.observe(fig)
  return () => {
    io.disconnect()
    reset()
  }
}

function enhanceCode(block: HTMLElement, options: EnhanceOptions): () => void {
  block.setAttribute(DONE, '')
  const header = block.querySelector<HTMLElement>(':scope > .rst-code-header')
  const code = block.querySelector<HTMLElement>(':scope > pre > code')
  if (!header || !code) return () => block.removeAttribute(DONE)
  const doc = block.ownerDocument
  const btn = doc.createElement('button')
  btn.type = 'button'
  btn.className = 'rst-pk-copy'
  btn.setAttribute('aria-live', 'polite')
  btn.textContent = mdxT('copy', options.locale)
  let timer: ReturnType<typeof setTimeout> | undefined
  const onClick = async () => {
    const text = (code.textContent ?? '').replace(/\n$/, '')
    let ok = false
    try {
      await doc.defaultView?.navigator.clipboard.writeText(text)
      ok = true
    } catch {
      ok = false
    }
    btn.textContent = mdxT(ok ? 'copied' : 'copyFailed', options.locale)
    btn.dataset.state = ok ? 'copied' : 'copyFailed'
    clearTimeout(timer)
    timer = setTimeout(() => {
      btn.textContent = mdxT('copy', options.locale)
      delete btn.dataset.state
    }, 1600)
  }
  btn.addEventListener('click', onClick)
  header.append(btn)
  return () => {
    clearTimeout(timer)
    btn.removeEventListener('click', onClick)
    btn.remove()
    block.removeAttribute(DONE)
  }
}
