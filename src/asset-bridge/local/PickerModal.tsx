'use client'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createRoot } from 'react-dom/client'
import type { AssetKind, AssetPickerOptions, AssetRef } from '@/contracts/asset'
import { assetT, documentUiLocale, type UiLocale } from '../i18n'
import { formatBytes, isImageRef, type AssetDataSource } from '../types'
import './picker.css'

const PAGE_SIZE = 24

/** Imperatively open the accessible asset picker. Resolves with the selection or `null` on cancel. */
export function openPickerModal(source: AssetDataSource, options: AssetPickerOptions): Promise<AssetRef[] | null> {
  if (typeof document === 'undefined') return Promise.resolve(null)
  return new Promise((resolve) => {
    const host = document.createElement('div')
    host.className = 'pk-asset-picker-host'
    document.body.append(host)
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const root = createRoot(host)
    let settled = false
    const finish = (result: AssetRef[] | null) => {
      if (settled) return
      settled = true
      setTimeout(() => {
        root.unmount()
        host.remove()
        previous?.focus?.()
      }, 0)
      resolve(result)
    }
    root.render(<PickerModal source={source} options={options} locale={documentUiLocale()} onDone={finish} />)
  })
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

function extOf(ref: AssetRef): string {
  const m = /\.([a-z0-9]{1,5})$/i.exec(ref.name ?? ref.url)
  return (m?.[1] ?? ref.mime?.split('/')[1] ?? 'file').toUpperCase().slice(0, 5)
}

export interface PickerModalProps {
  source: AssetDataSource
  options: AssetPickerOptions
  locale: UiLocale
  onDone(result: AssetRef[] | null): void
}

export function PickerModal({ source, options, locale, onDone }: PickerModalProps) {
  const t = (k: Parameters<typeof assetT>[0]) => assetT(k, locale)
  const multiple = !!options.multiple
  const lockedKind = options.kind === 'image'
  const [kind, setKind] = useState<AssetKind>(options.kind === 'image' ? 'image' : 'any')
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<AssetRef[]>([])
  const [page, setPage] = useState(1)
  const [hasNext, setHasNext] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<AssetRef[]>([])
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState<number | null>(null)
  const uploadAbort = useRef<AbortController | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const dir = typeof document !== 'undefined' ? document.documentElement.dir || (locale === 'fa' ? 'rtl' : 'ltr') : 'ltr'

  useEffect(() => {
    const id = setTimeout(() => setQuery(search), 250)
    return () => clearTimeout(id)
  }, [search])

  const load = useCallback(
    async (nextPage: number, signal?: AbortSignal) => {
      setLoading(true)
      setError(null)
      try {
        const res = await source.list({ search: query, kind, page: nextPage, limit: PAGE_SIZE }, signal)
        if (signal?.aborted) return
        setItems((prev) => (nextPage === 1 ? res.items : [...prev, ...res.items.filter((r) => !prev.some((p) => p.id === r.id))]))
        setPage(res.page)
        setHasNext(res.hasNextPage)
      } catch (e) {
        if (!signal?.aborted) setError((e as Error).message)
      } finally {
        if (!signal?.aborted) setLoading(false)
      }
    },
    [source, query, kind],
  )

  useEffect(() => {
    const ctrl = new AbortController()
    setActive(0)
    void load(1, ctrl.signal)
    return () => ctrl.abort()
  }, [load])

  useEffect(() => {
    searchRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      uploadAbort.current?.abort()
    }
  }, [])

  const isSelected = useCallback((ref: AssetRef) => selected.some((s) => s.id === ref.id), [selected])

  const toggle = (ref: AssetRef) => {
    setSelected((prev) => {
      if (prev.some((s) => s.id === ref.id)) return prev.filter((s) => s.id !== ref.id)
      return multiple ? [...prev, ref] : [ref]
    })
  }

  const confirm = (refs = selected) => {
    if (refs.length) onDone(refs)
  }
  const cancel = () => onDone(null)

  const focusItem = (index: number) => {
    const el = gridRef.current?.querySelectorAll<HTMLElement>('[role="option"]')[index]
    if (!el) return
    setActive(index)
    el.focus()
  }

  const onGridKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!items.length) return
    const grid = gridRef.current
    const cols = grid ? Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length) : 1
    const rtl = dir === 'rtl'
    let next = -1
    switch (e.key) {
      case 'ArrowRight':
        next = active + (rtl ? -1 : 1)
        break
      case 'ArrowLeft':
        next = active + (rtl ? 1 : -1)
        break
      case 'ArrowDown':
        next = active + cols
        break
      case 'ArrowUp':
        next = active - cols
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = items.length - 1
        break
      case ' ':
        e.preventDefault()
        toggle(items[active]!)
        return
      case 'Enter': {
        e.preventDefault()
        const ref = items[active]!
        if (multiple) toggle(ref)
        else confirm([ref])
        return
      }
      default:
        return
    }
    e.preventDefault()
    focusItem(Math.min(items.length - 1, Math.max(0, next)))
  }

  const onDialogKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      cancel()
      return
    }
    if (e.key !== 'Tab' || !dialogRef.current) return
    const nodes = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null || n === document.activeElement)
    if (!nodes.length) return
    const first = nodes[0]!
    const last = nodes[nodes.length - 1]!
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return
    const ctrl = new AbortController()
    uploadAbort.current = ctrl
    setError(null)
    const uploaded: AssetRef[] = []
    try {
      for (const file of [...files]) {
        setProgress(0)
        uploaded.push(await source.upload(file, { signal: ctrl.signal, onProgress: setProgress }))
      }
    } catch (e) {
      if (!ctrl.signal.aborted) setError((e as Error).message)
    } finally {
      setProgress(null)
      uploadAbort.current = null
      if (fileRef.current) fileRef.current.value = ''
    }
    if (!uploaded.length) return
    setItems((prev) => [...uploaded, ...prev.filter((p) => !uploaded.some((u) => u.id === p.id))])
    setSelected((prev) => (multiple ? [...prev, ...uploaded] : [uploaded[uploaded.length - 1]!]))
    setActive(0)
  }

  const accept = options.accept ?? (options.kind === 'image' ? 'image/*' : undefined)
  const title = options.title ?? (options.kind === 'image' ? t('pickImage') : t('pickTitle'))
  const filters = useMemo(
    () =>
      [
        ['any', t('all')],
        ['image', t('images')],
        ['file', t('files')],
      ] as const,
    [locale],
  )

  return (
    <div className="pk-asset-picker__backdrop" onMouseDown={(e) => e.target === e.currentTarget && cancel()}>
      <div
        ref={dialogRef}
        className="pk-asset-picker"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-testid="asset-picker"
        dir={dir}
        lang={locale}
        onKeyDown={onDialogKey}
      >
        <header className="pk-asset-picker__header">
          <h2 id={titleId} className="pk-asset-picker__title">
            {title}
          </h2>
          <button type="button" className="pk-asset-picker__icon-btn" aria-label={t('close')} onClick={cancel} data-testid="asset-picker-close">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </button>
        </header>
        <div className="pk-asset-picker__toolbar">
          <input
            ref={searchRef}
            type="search"
            className="pk-asset-picker__search"
            placeholder={t('search')}
            aria-label={t('search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="asset-picker-search"
          />
          {!lockedKind && (
            <div className="pk-asset-picker__segmented" role="radiogroup" aria-label={t('all')}>
              {filters.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={kind === value}
                  className="pk-asset-picker__segment"
                  onClick={() => setKind(value)}
                  data-testid={`asset-picker-filter-${value}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <label className="pk-asset-picker__btn pk-asset-picker__upload">
            <input
              ref={fileRef}
              type="file"
              className="pk-asset-picker__file"
              accept={accept}
              multiple={multiple}
              onChange={(e) => void onFiles(e.target.files)}
              disabled={progress !== null}
              data-testid="asset-picker-upload-input"
            />
            {progress !== null ? t('uploading') : t('upload')}
          </label>
        </div>
        {progress !== null && (
          <div className="pk-asset-picker__progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <span style={{ inlineSize: `${Math.round(progress * 100)}%` }} />
            <button type="button" className="pk-asset-picker__link-btn" onClick={() => uploadAbort.current?.abort()}>
              {t('abort')}
            </button>
          </div>
        )}
        {error && (
          <p className="pk-asset-picker__error" role="alert">
            {error}
          </p>
        )}
        <div className="pk-asset-picker__body">
          {items.length === 0 && !loading ? (
            <p className="pk-asset-picker__empty">{t('empty')}</p>
          ) : (
            <div
              ref={gridRef}
              className="pk-asset-picker__grid"
              role="listbox"
              aria-multiselectable={multiple}
              aria-labelledby={titleId}
              onKeyDown={onGridKey}
            >
              {items.map((ref, i) => {
                const sel = isSelected(ref)
                const image = isImageRef(ref)
                return (
                  <div
                    key={ref.id}
                    role="option"
                    aria-selected={sel}
                    tabIndex={i === active ? 0 : -1}
                    className="pk-asset-picker__item"
                    data-testid="asset-picker-item"
                    data-asset-id={ref.id}
                    title={ref.name}
                    onClick={() => {
                      setActive(i)
                      toggle(ref)
                    }}
                    onDoubleClick={() => !multiple && confirm([ref])}
                    onFocus={() => setActive(i)}
                  >
                    <span className="pk-asset-picker__thumb">
                      {image ? (
                        <img src={source.resolveUrl(ref)} alt={ref.alt ?? ''} loading="lazy" draggable={false} />
                      ) : (
                        <span className="pk-asset-picker__ext" dir="ltr">
                          {extOf(ref)}
                        </span>
                      )}
                    </span>
                    <span className="pk-asset-picker__name" dir="auto">
                      {ref.title || ref.name || ref.id}
                    </span>
                    <span className="pk-asset-picker__meta" dir="ltr">
                      {formatBytes(ref.size, locale)}
                      {ref.width && ref.height ? ` · ${ref.width}×${ref.height}` : ''}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
          {loading && <p className="pk-asset-picker__status">{t('loading')}</p>}
          {hasNext && !loading && (
            <button type="button" className="pk-asset-picker__btn pk-asset-picker__more" onClick={() => void load(page + 1)}>
              {t('loadMore')}
            </button>
          )}
        </div>
        <footer className="pk-asset-picker__footer">
          <span className="pk-asset-picker__count" aria-live="polite">
            {selected.length ? `${new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(selected.length)} ${t('selected')}` : ''}
          </span>
          <button type="button" className="pk-asset-picker__btn" onClick={cancel} data-testid="asset-picker-cancel">
            {t('cancel')}
          </button>
          <button
            type="button"
            className="pk-asset-picker__btn pk-asset-picker__btn--primary"
            disabled={!selected.length}
            onClick={() => confirm()}
            data-testid="asset-picker-confirm"
          >
            {t('select')}
          </button>
        </footer>
      </div>
    </div>
  )
}
