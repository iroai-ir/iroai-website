import type { AssetRef } from '@/contracts/asset'
import { resolveAssetUrl } from '@/asset-bridge/server'

/** Logo with light/dark variants swapped by CSS only (no JS, no flash). */
export function Logo({
  light,
  dark,
  alt,
  className,
  height,
}: {
  light?: AssetRef | null
  dark?: AssetRef | null
  alt: string
  className?: string
  height: number
}) {
  const lightUrl = resolveAssetUrl(light) ?? resolveAssetUrl(dark)
  const darkUrl = light && dark ? resolveAssetUrl(dark) : null
  if (!lightUrl) return null
  const ref = light ?? dark
  const width = ref?.width && ref?.height ? Math.round((ref.width / ref.height) * height) : undefined
  const cls = (variant: string) => ['pk-logo', variant, className].filter(Boolean).join(' ')
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lightUrl}
        alt={alt}
        height={height}
        width={width}
        className={cls(darkUrl ? 'pk-logo-light pk-has-dark' : 'pk-logo-light')}
        decoding="async"
      />
      {darkUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={darkUrl} alt={alt} height={height} width={width} className={cls('pk-logo-dark')} decoding="async" />
      ) : null}
    </>
  )
}
