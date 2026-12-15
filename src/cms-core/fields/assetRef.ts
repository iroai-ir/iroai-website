import type { JSONField, StaticLabel } from 'payload'
import { isAssetRef, type AssetKind } from '@/contracts/asset'

export interface AssetRefFieldOptions {
  name: string
  label?: StaticLabel
  kind?: AssetKind
  required?: boolean
  localized?: boolean
  admin?: JSONField['admin']
}

export const ASSET_REF_FIELD_COMPONENT = '/asset-bridge/admin/AssetRefField#AssetRefField'

const IMAGE_ONLY = 'Must be an image'

/** Storage-agnostic AssetRef stored as JSON and edited through the AssetBridge picker. */
export function assetRefField({
  name,
  label,
  kind = 'any',
  required = false,
  localized = false,
  admin,
}: AssetRefFieldOptions): JSONField {
  return {
    name,
    type: 'json',
    label,
    required,
    localized,
    admin: {
      ...admin,
      custom: { ...admin?.custom, kind },
      components: { ...admin?.components, Field: ASSET_REF_FIELD_COMPONENT },
    },
    validate: (value: unknown) => {
      if (value === null || value === undefined || value === '') {
        return required ? 'This field is required.' : true
      }
      if (!isAssetRef(value)) return 'Invalid asset reference.'
      if (kind === 'image' && value.mime && !value.mime.startsWith('image/')) return IMAGE_ONLY
      return true
    },
  }
}
