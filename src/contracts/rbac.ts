export const ROLES = ['super_admin', 'editor', 'committee_member', 'asset_manager'] as const
export type Role = (typeof ROLES)[number]

export type Permission =
  | 'users.manage'
  | 'catalogs.manage'
  | 'entries.write'
  | 'entries.writeScientific'
  | 'entries.publish'
  | 'entries.delete'
  | 'pages.write'
  | 'pages.publish'
  | 'pages.delete'
  | 'theme.manage'
  | 'theme.customCss'
  | 'navigation.manage'
  | 'settings.manage'
  | 'redirects.manage'
  | 'audit.read'
  | 'assets.manage'
  | 'assets.upload'
  | 'assets.share'
  | 'storage.policies'

/**
 * Single source of truth for authorization. Payload access functions in cms-core derive from it.
 * - entries.write: any catalog. entries.writeScientific: only catalogs with `committeeEditable`.
 * - committee_member may save drafts and move entries to `review`, never publish or delete published.
 */
export const RBAC_MATRIX: Record<Role, readonly Permission[]> = {
  super_admin: [
    'users.manage',
    'catalogs.manage',
    'entries.write',
    'entries.writeScientific',
    'entries.publish',
    'entries.delete',
    'pages.write',
    'pages.publish',
    'pages.delete',
    'theme.manage',
    'theme.customCss',
    'navigation.manage',
    'settings.manage',
    'redirects.manage',
    'audit.read',
    'assets.manage',
    'assets.upload',
    'assets.share',
    'storage.policies',
  ],
  editor: [
    'entries.write',
    'entries.writeScientific',
    'entries.publish',
    'entries.delete',
    'pages.write',
    'pages.publish',
    'navigation.manage',
    'assets.upload',
  ],
  committee_member: ['entries.writeScientific', 'assets.upload'],
  asset_manager: ['assets.manage', 'assets.upload', 'assets.share'],
}

export function can(role: Role | null | undefined, permission: Permission): boolean {
  return !!role && RBAC_MATRIX[role]?.includes(permission) === true
}
