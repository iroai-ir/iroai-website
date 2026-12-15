import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'
import { can, ROLES, type Permission, type Role } from '@/contracts/rbac'

type UserLike = { id?: number | string; role?: unknown } | null | undefined

export function roleOfUser(user: UserLike): Role | null {
  const role = user?.role
  return typeof role === 'string' && (ROLES as readonly string[]).includes(role) ? (role as Role) : null
}

export function roleOf(req: Pick<PayloadRequest, 'user'>): Role | null {
  return roleOfUser(req.user as UserLike)
}

export function userCan(user: UserLike, ...permissions: Permission[]): boolean {
  const role = roleOfUser(user)
  return permissions.some((p) => can(role, p))
}

export function reqCan(req: Pick<PayloadRequest, 'user'>, ...permissions: Permission[]): boolean {
  return userCan(req.user as UserLike, ...permissions)
}

/** Grants access when the user holds any of the given permissions. */
export const hasPermission =
  (...permissions: Permission[]): Access =>
  ({ req }) =>
    reqCan(req, ...permissions)

export const fieldPermission =
  (...permissions: Permission[]): FieldAccess =>
  ({ req }) =>
    reqCan(req, ...permissions)

export const isAuthenticated: Access = ({ req }) => !!req.user

export const anyone: Access = () => true

export const nobody: Access = () => false

/** Authenticated users read everything; anonymous visitors only published documents. */
export const publishedOrAuthenticated: Access = ({ req }) => {
  if (req.user) return true
  const where: Where = { _status: { equals: 'published' } }
  return where
}

/** Admin nav visibility: hide when the user lacks every listed permission. */
export const hiddenUnless =
  (...permissions: Permission[]) =>
  ({ user }: { user: unknown }) =>
    !userCan(user as UserLike, ...permissions)
