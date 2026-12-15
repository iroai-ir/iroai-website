import path from 'path'
import type { CollectionConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { anyone, hasPermission, hiddenUnless } from '../access/roles'
import { auditTrail } from '../hooks/auditTrail'
import { revalidateCollection } from '../hooks/revalidate'
import { ADMIN_GROUPS } from './groups'

export const ASSET_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/avif',
  'image/svg+xml',
  'image/x-icon',
  'image/vnd.microsoft.icon',
  'application/pdf',
  'application/zip',
  'application/x-zip-compressed',
  'application/x-ipynb+json',
  'application/json',
  'text/csv',
  'text/plain',
  'text/markdown',
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint',
  'application/x-cfb',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.oasis.opendocument.presentation',
]

const staticDir = path.resolve(process.cwd(), process.env.LOCAL_ASSET_DIR || 'var/uploads')

const audit = auditTrail('assets')
const revalidate = revalidateCollection(() => [CACHE_TAGS.assets])

export const Assets: CollectionConfig = {
  slug: 'assets',
  labels: { singular: { en: 'Asset', fa: 'پرونده' }, plural: { en: 'Assets', fa: 'پرونده‌ها' } },
  admin: {
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'title', 'mimeType', 'filesize', 'updatedAt'],
    group: ADMIN_GROUPS.assets,
    hidden: hiddenUnless('assets.upload', 'assets.manage'),
  },
  access: {
    read: anyone,
    create: hasPermission('assets.upload', 'assets.manage'),
    update: hasPermission('assets.upload', 'assets.manage'),
    delete: hasPermission('assets.manage'),
  },
  upload: {
    staticDir,
    mimeTypes: ASSET_MIME_TYPES,
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 320, height: 320, position: 'centre' },
      { name: 'card', width: 768, height: undefined, withoutEnlargement: true },
    ],
  },
  hooks: {
    afterChange: [audit.afterChange, revalidate.afterChange],
    afterDelete: [audit.afterDelete, revalidate.afterDelete],
  },
  fields: [
    { name: 'alt', type: 'text', localized: true, label: { en: 'Alternative text', fa: 'متن جایگزین' } },
    { name: 'title', type: 'text', label: { en: 'Title', fa: 'عنوان' } },
  ],
}
