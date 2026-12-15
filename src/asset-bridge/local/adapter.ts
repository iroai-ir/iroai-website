import type { AssetPickerOptions, AssetRef, AssetUploadOptions } from '@/contracts/asset'
import type { AssetBridgeAdapter, AssetListPage, AssetListQuery } from '../types'
import { LOCAL_PROVIDER, toAssetRef, type LocalAssetDoc } from './toAssetRef'

export interface LocalAdapterOptions {
  /** Origin of the Payload server; empty = same origin. */
  baseUrl?: string
  /** Collection slug of the upload collection. */
  collection?: string
  /** Injected for tests. */
  createXhr?: () => XMLHttpRequest
  fetch?: typeof fetch
  /** Picker implementation; defaults to the built-in modal (lazy-loaded). */
  openPicker?: AssetBridgeAdapter['openPicker']
}

export function assetsEndpoint(options: Pick<LocalAdapterOptions, 'baseUrl' | 'collection'> = {}): string {
  return `${(options.baseUrl ?? '').replace(/\/+$/, '')}/api/${options.collection ?? 'assets'}`
}

/** Payload REST list URL (qs-style `where`). */
export function buildListUrl(endpoint: string, query: AssetListQuery): string {
  const params = new URLSearchParams()
  params.set('limit', String(query.limit))
  params.set('page', String(query.page))
  params.set('sort', '-createdAt')
  params.set('depth', '0')
  let i = 0
  const and = (field: string, op: string, value: string) => {
    params.set(`where[and][${i}][${field}][${op}]`, value)
    i++
  }
  if (query.kind === 'image') and('mimeType', 'like', 'image/')
  if (query.kind === 'file') and('mimeType', 'not_like', 'image/')
  const search = query.search?.trim()
  if (search) {
    params.set(`where[and][${i}][or][0][filename][like]`, search)
    params.set(`where[and][${i}][or][1][title][like]`, search)
    params.set(`where[and][${i}][or][2][alt][like]`, search)
    i++
  }
  return `${endpoint}?${params.toString()}`
}

export function defaultAltFromFilename(name: string): string {
  return name
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
}

/** Multipart body for `POST /api/<collection>`: the file plus Payload's `_payload` JSON. */
export function buildUploadForm(file: File, meta: { alt?: string; title?: string } = {}): FormData {
  const form = new FormData()
  form.append('file', file, file.name)
  const alt = meta.alt ?? defaultAltFromFilename(file.name)
  form.append('_payload', JSON.stringify({ alt, title: meta.title ?? alt }))
  return form
}

function errorMessage(body: unknown, status: number): string {
  const b = body as { errors?: Array<{ message?: string }>; message?: string } | null
  return b?.errors?.[0]?.message || b?.message || `Upload failed (HTTP ${status})`
}

function abortError(): Error {
  return typeof DOMException === 'function' ? new DOMException('Upload aborted', 'AbortError') : new Error('Upload aborted')
}

export function uploadWithXhr(
  url: string,
  form: FormData,
  options: AssetUploadOptions & { createXhr?: () => XMLHttpRequest } = {},
): Promise<LocalAssetDoc> {
  return new Promise((resolve, reject) => {
    if (options.signal?.aborted) return reject(abortError())
    const xhr = options.createXhr ? options.createXhr() : new XMLHttpRequest()
    xhr.open('POST', url)
    xhr.withCredentials = true
    xhr.setRequestHeader('Accept', 'application/json')
    xhr.responseType = 'text'
    const onAbort = () => xhr.abort()
    options.signal?.addEventListener('abort', onAbort, { once: true })
    const done = () => options.signal?.removeEventListener('abort', onAbort)
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && e.total > 0) options.onProgress?.(Math.min(1, e.loaded / e.total))
    }
    xhr.onload = () => {
      done()
      let body: unknown = null
      try {
        body = xhr.responseText ? JSON.parse(xhr.responseText) : null
      } catch {
        body = null
      }
      const doc = (body as { doc?: LocalAssetDoc } | null)?.doc
      if (xhr.status >= 200 && xhr.status < 300 && doc) {
        options.onProgress?.(1)
        resolve(doc)
      } else reject(new Error(errorMessage(body, xhr.status)))
    }
    xhr.onerror = () => {
      done()
      reject(new Error('Network error during upload'))
    }
    xhr.onabort = () => {
      done()
      reject(abortError())
    }
    xhr.send(form)
  })
}

export function createLocalAssetBridge(options: LocalAdapterOptions = {}): AssetBridgeAdapter {
  const endpoint = assetsEndpoint(options)
  const doFetch = options.fetch ?? ((...args: Parameters<typeof fetch>) => fetch(...args))

  const bridge: AssetBridgeAdapter = {
    provider: LOCAL_PROVIDER,
    async upload(file: File, uploadOptions?: AssetUploadOptions): Promise<AssetRef> {
      const doc = await uploadWithXhr(endpoint, buildUploadForm(file), { ...uploadOptions, createXhr: options.createXhr })
      return toAssetRef(doc)
    },
    async list(query: AssetListQuery, signal?: AbortSignal): Promise<AssetListPage> {
      const res = await doFetch(buildListUrl(endpoint, query), {
        credentials: 'include',
        headers: { Accept: 'application/json' },
        signal,
      })
      if (!res.ok) throw new Error(`Could not load assets (HTTP ${res.status})`)
      const body = (await res.json()) as { docs?: LocalAssetDoc[]; page?: number; hasNextPage?: boolean; totalDocs?: number }
      return {
        items: (body.docs ?? []).map(toAssetRef),
        page: body.page ?? query.page,
        hasNextPage: !!body.hasNextPage,
        total: body.totalDocs ?? 0,
      }
    },
    async openPicker(pickerOptions: AssetPickerOptions) {
      if (options.openPicker) return options.openPicker(pickerOptions)
      const { openPickerModal } = await import('./PickerModal')
      return openPickerModal(bridge, pickerOptions)
    },
    resolveUrl(ref) {
      const url = typeof ref === 'string' ? ref : ref.url
      if (!options.baseUrl || !url.startsWith('/')) return url
      return `${options.baseUrl.replace(/\/+$/, '')}${url}`
    },
  }
  return bridge
}
