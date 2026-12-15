import { permissions, type Actor, type Permission } from '@gonja/core/contracts'

export interface GonjaBucketConfig {
  profileId: string
  publicBucket: string
  privateBucket: string
}

export interface GonjaUserLike {
  id: number | string
  role?: string | null
  email?: string | null
  name?: string | null
}

const ASSET_MANAGER_PERMISSIONS: readonly Permission[] = [
  'bucket:list',
  'object:read',
  'object:upload',
  'object:mutate',
  'object:delete',
  'link:presign',
  'link:share',
  'audit:read',
  'upload:cleanup',
]

const EDITOR_PERMISSIONS: readonly Permission[] = [
  'bucket:list',
  'object:read',
  'object:upload',
  'object:mutate',
  'link:presign',
]

const COMMITTEE_PERMISSIONS: readonly Permission[] = [
  'bucket:list',
  'object:read',
  'object:upload',
  'link:presign',
]

export const COMMITTEE_ALLOWED_PREFIXES = ['submissions/'] as const

/** Map a CMS user and role onto a scoped Gonja Actor. Returns null for unauthorized users. */
export function actorForUser(
  user: GonjaUserLike | null | undefined,
  config: GonjaBucketConfig,
): Actor | null {
  if (!user || user.id === undefined || user.id === null) return null
  const id = String(user.id)
  const label = user.name?.trim() || user.email?.trim() || id

  switch (user.role) {
    case 'super_admin':
      return { id, label, permissions }
    case 'asset_manager':
      return { id, label, permissions: ASSET_MANAGER_PERMISSIONS }
    case 'editor':
      return {
        id,
        label,
        permissions: EDITOR_PERMISSIONS,
        allowedBuckets: [{ profileId: config.profileId, bucket: config.publicBucket }],
      }
    case 'committee_member':
      return {
        id,
        label,
        permissions: COMMITTEE_PERMISSIONS,
        allowedBuckets: [{ profileId: config.profileId, bucket: config.publicBucket }],
        allowedPrefixes: [...COMMITTEE_ALLOWED_PREFIXES],
      }
    default:
      return null
  }
}
