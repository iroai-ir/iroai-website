import type { AssetBridge, AssetKind, AssetRef, AssetUploadOptions } from '@/contracts/asset'

/** Kind filter used inside pickers (`file` = non-image documents). */
export type AssetListKind = AssetKind

export interface AssetListQuery {
  search?: string
  kind: AssetListKind
  page: number
  limit: number
}

export interface AssetListPage {
  items: AssetRef[]
  page: number
  hasNextPage: boolean
  total: number
}

/** Data operations a picker UI needs. Adapters implement this next to `AssetBridge`. */
export interface AssetDataSource {
  readonly provider: string
  list(query: AssetListQuery, signal?: AbortSignal): Promise<AssetListPage>
  upload(file: File, options?: AssetUploadOptions): Promise<AssetRef>
  resolveUrl(ref: AssetRef | string): string
}

/** Adapter factory contract: every adapter returns a bridge that can also list assets. */
export type AssetBridgeAdapter = AssetBridge & Pick<AssetDataSource, 'list'>

export function isImageRef(ref: Pick<AssetRef, 'mime' | 'url' | 'name'>): boolean {
  if (ref.mime) return ref.mime.startsWith('image/')
  return /\.(png|jpe?g|gif|webp|avif|svg)$/i.test(ref.name ?? ref.url)
}

export function formatBytes(size: number | undefined, locale: 'fa' | 'en' = 'en'): string {
  if (size == null || !Number.isFinite(size)) return ''
  const units = ['B', 'KB', 'MB', 'GB']
  let n = size
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  const num = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: i ? 1 : 0 }).format(n)
  return `${num} ${units[i]}`
}
