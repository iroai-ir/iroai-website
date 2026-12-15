'use client'
import { openGonjaPicker, type GonjaClient, type Locale as GonjaLocale, type SelectedAsset } from '@gonja/react'
import { createClient } from '@gonja/ui/client'
import type { AssetPickerOptions, AssetRef, AssetUploadOptions } from '@/contracts/asset'
import { documentUiLocale } from '../i18n'
import type { AssetBridgeAdapter, AssetListPage, AssetListQuery } from '../types'

export const GONJA_PROVIDER = 'gonja'

function acceptForKind(options: AssetPickerOptions): string | undefined {
  if (options.accept) return options.accept
  if (options.kind === 'image') return 'image/*'
  return undefined
}

function sanitizeFilename(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[\\/\u0000-\u001f]+/g, '-')
    .replace(/\s+/g, '-')
  return cleaned || `upload-${Date.now()}`
}

function normalizeFolderPrefix(folder?: string): string {
  if (!folder) return ''
  const trimmed = folder.replace(/^\/+|\/+$/g, '')
  return trimmed ? `${trimmed}/` : ''
}

export function toGonjaAssetRef(asset: SelectedAsset): AssetRef {
  if (!asset.publicUrl) throw new Error('Published content requires a public asset URL.')
  const name = asset.key.split('/').filter(Boolean).pop() || asset.key
  return {
    id: `${asset.profileId}/${asset.bucket}/${asset.key}`,
    provider: GONJA_PROVIDER,
    url: asset.publicUrl,
    name,
    mime: asset.mimeType,
    size: asset.size,
  }
}

export function createGonjaAssetBridge(): AssetBridgeAdapter {
  let client: GonjaClient | null = null

  const getClient = (): GonjaClient => {
    const locale: GonjaLocale = documentUiLocale()
    if (!client) {
      client = createClient({
        baseUrl: '/api/gonja',
        headers: { 'x-gonja-scope': 'public-content' },
        locale,
        themeRoot: typeof document !== 'undefined' ? document.documentElement : undefined,
      })
    } else {
      client.setLocale(locale)
    }
    return client
  }

  return {
    provider: GONJA_PROVIDER,
    async upload(file: File, options?: AssetUploadOptions): Promise<AssetRef> {
      const c = getClient()
      const session = await c.request('session', {}, options?.signal)
      const firstProfile = session.profiles[0]
      const firstBucket = firstProfile?.buckets[0]?.name
      if (!firstProfile || !firstBucket) {
        throw new Error('No permitted object storage bucket is available for upload.')
      }

      const actorPrefix = session.actor.allowedPrefixes?.[0] ?? ''
      const requestedPrefix = normalizeFolderPrefix(options?.folder)
      const prefix =
        actorPrefix && requestedPrefix && !requestedPrefix.startsWith(actorPrefix)
          ? `${actorPrefix}${requestedPrefix}`
          : requestedPrefix || actorPrefix

      const uniqueName = `${Date.now()}-${sanitizeFilename(file.name)}`
      const uploaded = await c.upload(
        file,
        (percent) => options?.onProgress?.(Math.min(1, Math.max(0, percent / 100))),
        {
          profileId: firstProfile.id,
          bucket: firstBucket,
          key: `${prefix}${uniqueName}`,
          signal: options?.signal,
        },
      )
      return toGonjaAssetRef(uploaded)
    },
    async list(query: AssetListQuery, signal?: AbortSignal): Promise<AssetListPage> {
      const c = getClient()
      const session = await c.request('session', {}, signal)
      const firstProfile = session.profiles[0]
      const firstBucket = firstProfile?.buckets[0]?.name
      if (!firstProfile || !firstBucket) {
        return { items: [], page: query.page, hasNextPage: false, total: 0 }
      }
      const prefix = session.actor.allowedPrefixes?.[0] ?? ''
      const listing = await c.request(
        'list',
        {
          profileId: firstProfile.id,
          bucket: firstBucket,
          prefix,
          search: query.search?.trim() || undefined,
          limit: query.limit,
        },
        signal,
      )
      const items = listing.files.map((f) =>
        toGonjaAssetRef({ ...f, mimeType: f.contentType || 'application/octet-stream' }),
      )
      return {
        items,
        page: query.page,
        hasNextPage: Boolean(listing.cursor),
        total: items.length,
      }
    },
    async openPicker(options: AssetPickerOptions): Promise<AssetRef[] | null> {
      const c = getClient()
      const picked = await openGonjaPicker(c, {
        accept: acceptForKind(options),
        multiple: options.multiple,
        title: options.title,
        themeRoot: typeof document !== 'undefined' ? document.documentElement : undefined,
      })
      if (!picked || !picked.length) return null
      return picked.map(toGonjaAssetRef)
    },
    resolveUrl(ref): string {
      return typeof ref === 'string' ? ref : ref.url
    },
  }
}
