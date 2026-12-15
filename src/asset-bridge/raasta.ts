import type { AssetAdapter, AssetRef as RaastaAssetRef } from '@raasta/core'
import type { AssetBridge, AssetRef } from '@/contracts/asset'

export const DEFAULT_RAASTA_ACCEPT = 'image/*,application/pdf,application/zip,text/csv,.ipynb,.csv,.zip,.pdf'
export const DEFAULT_RAASTA_MAX_SIZE = 50 * 1024 * 1024

export interface RaastaAdapterOptions {
  accept?: string
  maxSize?: number
}

/** Map an AssetBridge ref to Raasta's (URL-centric) asset ref. */
export function toRaastaAssetRef(ref: AssetRef): RaastaAssetRef {
  const out: RaastaAssetRef = { url: ref.url }
  if (ref.alt) out.alt = ref.alt
  if (ref.title) out.title = ref.title
  if (ref.name) out.name = ref.name
  if (ref.mime) out.mime = ref.mime
  if (ref.width != null) out.width = ref.width
  if (ref.height != null) out.height = ref.height
  return out
}

/** Raasta `AssetAdapter` backed by the AssetBridge (uploads, picker, preview URLs). */
export function toRaastaAssetAdapter(bridge: AssetBridge, options: RaastaAdapterOptions = {}): AssetAdapter {
  return {
    accept: options.accept ?? DEFAULT_RAASTA_ACCEPT,
    maxSize: options.maxSize ?? DEFAULT_RAASTA_MAX_SIZE,
    async upload(file, ctx) {
      const ref = await bridge.upload(file, { onProgress: ctx.onProgress, signal: ctx.signal })
      return toRaastaAssetRef(ref)
    },
    async openPicker(opts) {
      const refs = await bridge.openPicker({ kind: opts.kind, multiple: opts.multiple, accept: opts.accept })
      return refs ? refs.map(toRaastaAssetRef) : null
    },
    resolvePreviewUrl(url) {
      return bridge.resolveUrl(url)
    },
  }
}
