import type { AssetRef } from '@/contracts/asset'

/** Minimal shape of a document from the `assets` upload collection. */
export interface LocalAssetDoc {
  id: number | string
  url?: string | null
  filename?: string | null
  mimeType?: string | null
  filesize?: number | null
  width?: number | null
  height?: number | null
  alt?: string | null
  title?: string | null
}

export const LOCAL_PROVIDER = 'local'

export function toAssetRef(doc: LocalAssetDoc): AssetRef {
  const ref: AssetRef = {
    id: String(doc.id),
    provider: LOCAL_PROVIDER,
    url: doc.url ?? `/api/assets/file/${encodeURIComponent(doc.filename ?? '')}`,
  }
  if (doc.filename) ref.name = doc.filename
  if (doc.mimeType) ref.mime = doc.mimeType
  if (doc.filesize != null) ref.size = doc.filesize
  if (doc.width != null) ref.width = doc.width
  if (doc.height != null) ref.height = doc.height
  if (doc.alt) ref.alt = doc.alt
  if (doc.title) ref.title = doc.title
  return ref
}
