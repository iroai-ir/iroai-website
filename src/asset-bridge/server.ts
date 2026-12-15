import type { AssetRef, AssetUrlResolver } from '@/contracts/asset'

/** Server-side URL resolution for the active adapter. Local refs already carry a public URL. */
export const assetUrlResolver: AssetUrlResolver = {
  resolveUrl(ref) {
    if (!ref) return null
    if (typeof ref === 'string') return ref
    return ref.url || null
  },
}

export function resolveAssetUrl(ref: AssetRef | string | null | undefined): string | null {
  return assetUrlResolver.resolveUrl(ref)
}
