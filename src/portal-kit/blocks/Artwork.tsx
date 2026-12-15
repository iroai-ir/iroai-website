import type { AssetRef } from '@/contracts/asset'
import { resolveAssetUrl } from '@/asset-bridge/server'

/** Decorative artwork uses the source alpha channel so its ink follows both theme palettes. */
export function Artwork({ asset, className }: { asset?: AssetRef | null; className: string }) {
  const url = resolveAssetUrl(asset)
  if (!url || !/^(?:https?:\/\/|\/(?!\/))/.test(url)) return null
  const maskImage = `url(${JSON.stringify(url)})`
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{ maskImage, WebkitMaskImage: maskImage }}
    />
  )
}
