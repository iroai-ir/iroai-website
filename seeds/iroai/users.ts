import type { Role } from '../../src/contracts/rbac'
import { type SeedContext, tally } from './lib/context'

interface SeedUserSpec {
  email: string
  password: string
  name: string
  role: Role
}

export const DEMO_USERS: readonly SeedUserSpec[] = [
  {
    email: 'admin@iroai.ir',
    password: process.env.SEED_ADMIN_PASSWORD || 'Admin1234!',
    name: 'IrOAI Super Administrator',
    role: 'super_admin',
  },
  {
    email: 'editor@iroai.ir',
    password: process.env.SEED_EDITOR_PASSWORD || 'Editor1234!',
    name: 'Portal Content Editor',
    role: 'editor',
  },
  {
    email: 'committee@iroai.ir',
    password: process.env.SEED_COMMITTEE_PASSWORD || 'Committee1234!',
    name: 'Scientific Committee Author',
    role: 'committee_member',
  },
  {
    email: 'assets@iroai.ir',
    password: process.env.SEED_ASSETS_PASSWORD || 'Assets1234!',
    name: 'Archive Asset Manager',
    role: 'asset_manager',
  },
]

const USER_SEED_CONTEXT = { disableRevalidate: true, skipAudit: true, seed: true } as const

/** Idempotently seed one demo user per RBAC role. */
export async function seedUsers(ctx: SeedContext): Promise<void> {
  const { payload } = ctx
  for (const spec of DEMO_USERS) {
    const existing = await payload.find({
      collection: 'users',
      where: { email: { equals: spec.email } },
      depth: 0,
      limit: 1,
      overrideAccess: true,
      pagination: false,
    })
    const prev = existing.docs[0]
    if (prev) {
      await payload.update({
        collection: 'users',
        id: prev.id,
        data: {
          name: spec.name,
          role: spec.role,
        },
        overrideAccess: true,
        context: USER_SEED_CONTEXT,
      })
      tally(ctx, 'users', false)
    } else {
      await payload.create({
        collection: 'users',
        data: {
          email: spec.email,
          password: spec.password,
          name: spec.name,
          role: spec.role,
        },
        overrideAccess: true,
        context: USER_SEED_CONTEXT,
      })
      tally(ctx, 'users', true)
    }
  }
}
