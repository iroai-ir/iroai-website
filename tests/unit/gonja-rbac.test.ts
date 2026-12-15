import { permissions } from '@gonja/core/contracts'
import { describe, expect, it } from 'vitest'
import { actorForUser, COMMITTEE_ALLOWED_PREFIXES } from '@/asset-bridge/gonja/roles'

const BUCKET_CFG = {
  profileId: 'primary',
  publicBucket: 'media',
  privateBucket: 'vault',
}

describe('Gonja RBAC actor mapping', () => {
  it('returns null for missing or unknown users', () => {
    expect(actorForUser(null, BUCKET_CFG)).toBeNull()
    expect(actorForUser(undefined, BUCKET_CFG)).toBeNull()
    expect(actorForUser({ id: 9, role: 'guest', email: 'g@example.com' }, BUCKET_CFG)).toBeNull()
  })

  it('grants full unrestricted permissions to super_admin', () => {
    const actor = actorForUser({ id: 1, role: 'super_admin', name: 'Root' }, BUCKET_CFG)
    expect(actor).not.toBeNull()
    expect(actor?.permissions).toEqual(permissions)
    expect(actor?.allowedBuckets).toBeUndefined()
    expect(actor?.allowedPrefixes).toBeUndefined()
  })

  it('grants full object/share management without bucket policy changes to asset_manager', () => {
    const actor = actorForUser({ id: 2, role: 'asset_manager', email: 'assets@example.com' }, BUCKET_CFG)
    expect(actor).not.toBeNull()
    expect(actor?.allowedBuckets).toBeUndefined()
    expect(actor?.permissions).toContain('object:delete')
    expect(actor?.permissions).toContain('link:share')
    expect(actor?.permissions).toContain('audit:read')
    expect(actor?.permissions).not.toContain('policy:read')
    expect(actor?.permissions).not.toContain('policy:write')
  })

  it('restricts editor to the public bucket without delete, share, or policy', () => {
    const actor = actorForUser({ id: 3, role: 'editor', email: 'editor@example.com' }, BUCKET_CFG)
    expect(actor).not.toBeNull()
    expect(actor?.allowedBuckets).toEqual([{ profileId: 'primary', bucket: 'media' }])
    expect(actor?.allowedPrefixes).toBeUndefined()
    expect(actor?.permissions).toContain('object:upload')
    expect(actor?.permissions).toContain('object:mutate')
    expect(actor?.permissions).not.toContain('object:delete')
    expect(actor?.permissions).not.toContain('link:share')
    expect(actor?.permissions).not.toContain('policy:write')
  })

  it('scopes committee_member to public bucket and submissions/ prefix', () => {
    const actor = actorForUser({ id: 4, role: 'committee_member', email: 'committee@example.com' }, BUCKET_CFG)
    expect(actor).not.toBeNull()
    expect(actor?.allowedBuckets).toEqual([{ profileId: 'primary', bucket: 'media' }])
    expect(actor?.allowedPrefixes).toEqual([...COMMITTEE_ALLOWED_PREFIXES])
    expect(actor?.permissions).toContain('object:upload')
    expect(actor?.permissions).not.toContain('object:mutate')
    expect(actor?.permissions).not.toContain('object:delete')
    expect(actor?.permissions).not.toContain('link:share')
  })
})
