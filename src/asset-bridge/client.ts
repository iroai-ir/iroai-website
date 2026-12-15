'use client'
import type { AssetBridge } from '@/contracts/asset'
import { gonjaEnabled } from './config'
import { createGonjaAssetBridge } from './gonja/adapter'
import { createLocalAssetBridge } from './local/adapter'
import type { AssetBridgeAdapter } from './types'

let instance: AssetBridgeAdapter | null = null

export function activeAdapterName(): string {
  return gonjaEnabled ? 'gonja' : 'local'
}

/** Browser-side bridge used by admin fields and the Raasta editor (singleton). */
export function getAssetBridge(): AssetBridge & AssetBridgeAdapter {
  if (instance) return instance
  instance = gonjaEnabled ? createGonjaAssetBridge() : createLocalAssetBridge()
  return instance
}
