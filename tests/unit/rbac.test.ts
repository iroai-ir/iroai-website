import { describe, expect, it } from 'vitest'
import { can, RBAC_MATRIX, ROLES } from '@/contracts/rbac'

describe('RBAC matrix and permission checks', () => {
  it('grants super_admin every defined permission', () => {
    for (const perm of RBAC_MATRIX.super_admin) {
      expect(can('super_admin', perm)).toBe(true)
    }
    expect(ROLES).toEqual(['super_admin', 'editor', 'committee_member', 'asset_manager'])
  })

  it('restricts editor from schemas, users, theme, redirects, and audit logs', () => {
    expect(can('editor', 'entries.write')).toBe(true)
    expect(can('editor', 'entries.publish')).toBe(true)
    expect(can('editor', 'pages.publish')).toBe(true)
    expect(can('editor', 'catalogs.manage')).toBe(false)
    expect(can('editor', 'users.manage')).toBe(false)
    expect(can('editor', 'theme.manage')).toBe(false)
    expect(can('editor', 'audit.read')).toBe(false)
  })

  it('limits committee_member to scientific drafts/reviews and uploads', () => {
    expect(can('committee_member', 'entries.writeScientific')).toBe(true)
    expect(can('committee_member', 'assets.upload')).toBe(true)
    expect(can('committee_member', 'entries.write')).toBe(false)
    expect(can('committee_member', 'entries.publish')).toBe(false)
    expect(can('committee_member', 'entries.delete')).toBe(false)
    expect(can('committee_member', 'pages.write')).toBe(false)
  })

  it('scopes asset_manager strictly to asset operations', () => {
    expect(can('asset_manager', 'assets.manage')).toBe(true)
    expect(can('asset_manager', 'assets.upload')).toBe(true)
    expect(can('asset_manager', 'assets.share')).toBe(true)
    expect(can('asset_manager', 'entries.write')).toBe(false)
    expect(can('asset_manager', 'storage.policies')).toBe(false)
  })

  it('denies null and undefined users', () => {
    expect(can(null, 'entries.write')).toBe(false)
    expect(can(undefined, 'assets.upload')).toBe(false)
  })
})
