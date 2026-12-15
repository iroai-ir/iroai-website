/**
 * Storage-agnostic asset reference persisted in CMS JSON fields (coverAsset, metadata assets,
 * logos, downloads). Never store provider-specific objects anywhere else.
 */
export interface AssetRef {
  /** Provider-scoped identifier (local: assets collection id; gonja: object id). */
  id: string
  /** Adapter that produced the reference, e.g. `local` or `gonja`. */
  provider: string
  /** Stable URL or provider URI. Resolve with `resolveUrl` before rendering. */
  url: string
  name?: string
  mime?: string
  /** Size in bytes. */
  size?: number
  width?: number
  height?: number
  alt?: string
  title?: string
}

export type AssetKind = 'image' | 'file' | 'any'

export interface AssetUploadOptions {
  onProgress?(fraction: number): void
  signal?: AbortSignal
  /** Optional logical folder / prefix hint. */
  folder?: string
}

export interface AssetPickerOptions {
  kind: AssetKind
  multiple?: boolean
  /** MIME accept string, e.g. `image/*,application/pdf`. */
  accept?: string
  title?: string
}

/** Browser-side bridge used by admin fields and the Raasta editor. */
export interface AssetBridge {
  readonly provider: string
  upload(file: File, options?: AssetUploadOptions): Promise<AssetRef>
  openPicker(options: AssetPickerOptions): Promise<AssetRef[] | null>
  resolveUrl(ref: AssetRef | string): string
}

/** Server-side resolution used by the portal renderer. */
export interface AssetUrlResolver {
  resolveUrl(ref: AssetRef | string | null | undefined): string | null
}

export function isAssetRef(value: unknown): value is AssetRef {
  return (
    !!value &&
    typeof value === 'object' &&
    typeof (value as AssetRef).id === 'string' &&
    typeof (value as AssetRef).url === 'string' &&
    typeof (value as AssetRef).provider === 'string'
  )
}
