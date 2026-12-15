import { APIError, type Access, type CollectionBeforeChangeHook, type CollectionBeforeDeleteHook, type CollectionConfig } from 'payload'
import { ROLES, type Role } from '@/contracts/rbac'
import { fieldPermission, hasPermission, hiddenUnless, reqCan } from '../access/roles'
import { auditLogin, auditTrail } from '../hooks/auditTrail'
import { ADMIN_GROUPS } from './groups'

const ROLE_LABELS: Record<Role, { en: string; fa: string }> = {
  super_admin: { en: 'Super admin', fa: 'مدیر ارشد' },
  editor: { en: 'Editor', fa: 'ویراستار' },
  committee_member: { en: 'Committee member', fa: 'عضو کمیته' },
  asset_manager: { en: 'Asset manager', fa: 'مدیر پرونده‌ها' },
}

/** Managers see every user; everyone else only themselves. */
const selfOrManager: Access = ({ req }) => {
  if (!req.user) return false
  if (reqCan(req, 'users.manage')) return true
  return { id: { equals: req.user.id } }
}

async function countSuperAdmins(req: Parameters<CollectionBeforeChangeHook>[0]['req']): Promise<number> {
  const { totalDocs } = await req.payload.count({
    collection: 'users',
    where: { role: { equals: 'super_admin' } },
    overrideAccess: true,
    req,
  })
  return totalDocs
}

const keepLastSuperAdmin: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  if (operation !== 'update' || originalDoc?.role !== 'super_admin') return data
  if (data.role && data.role !== 'super_admin' && (await countSuperAdmins(req)) <= 1) {
    throw new APIError('The last super admin cannot be demoted.', 400, undefined, true)
  }
  return data
}

const preventLastSuperAdminDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const user = await req.payload.findByID({ collection: 'users', id, depth: 0, overrideAccess: true, req, disableErrors: true })
  if (user?.role === 'super_admin' && (await countSuperAdmins(req)) <= 1) {
    throw new APIError('The last super admin cannot be deleted.', 400, undefined, true)
  }
}

const audit = auditTrail('users')

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { en: 'User', fa: 'کاربر' }, plural: { en: 'Users', fa: 'کاربران' } },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role', 'updatedAt'],
    group: ADMIN_GROUPS.system,
    hidden: hiddenUnless('users.manage'),
  },
  access: {
    admin: ({ req }) => !!req.user,
    read: selfOrManager,
    create: hasPermission('users.manage'),
    update: selfOrManager,
    delete: hasPermission('users.manage'),
    unlock: hasPermission('users.manage'),
  },
  hooks: {
    beforeChange: [keepLastSuperAdmin],
    beforeDelete: [preventLastSuperAdminDelete],
    afterChange: [audit.afterChange],
    afterDelete: [audit.afterDelete],
    afterLogin: [auditLogin],
  },
  fields: [
    { name: 'name', type: 'text', label: { en: 'Name', fa: 'نام' } },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      label: { en: 'Role', fa: 'نقش' },
      options: ROLES.map((value) => ({ label: ROLE_LABELS[value], value })),
      saveToJWT: true,
      access: {
        create: fieldPermission('users.manage'),
        update: fieldPermission('users.manage'),
      },
      admin: { position: 'sidebar' },
    },
  ],
}
