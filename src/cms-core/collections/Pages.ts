import { ValidationError, type CollectionBeforeChangeHook, type CollectionConfig } from 'payload'
import { CACHE_TAGS } from '@/contracts/cache-tags'
import { pagesWrite } from '../access/entries'
import { hasPermission, hiddenUnless, publishedOrAuthenticated } from '../access/roles'
import { pageBlocks } from '../blocks'
import { slugsByLocale, topLevelSlugTaken } from '../catalog/topLevelSlug'
import { seoGroup } from '../fields/seo'
import { slugField } from '../fields/slug'
import { auditTrail } from '../hooks/auditTrail'
import { revalidateCollection } from '../hooks/revalidate'
import { pagePreviewUrl } from '../preview'
import { ADMIN_GROUPS } from './groups'

const validatePage: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const errors: { path: string; message: string }[] = []
  if (data.isHome === true) {
    const others = await req.payload.find({
      collection: 'pages',
      where: { and: [{ isHome: { equals: true } }, ...(originalDoc?.id !== undefined ? [{ id: { not_equals: originalDoc.id } }] : [])] },
      depth: 0,
      limit: 1,
      pagination: false,
      overrideAccess: true,
      select: {},
      req,
    })
    if (others.docs.length) errors.push({ path: 'isHome', message: 'Another page is already the home page.' })
  }
  for (const [locale, slug] of slugsByLocale(data.slug, req.locale ?? undefined)) {
    if (await topLevelSlugTaken(req, slug, locale, { collection: 'pages', id: originalDoc?.id })) {
      errors.push({ path: 'slug', message: `The slug "${slug}" is already used by a page or catalog.` })
    }
  }
  if (errors.length) throw new ValidationError({ collection: 'pages', errors, req }, req.t)
  return data
}

const audit = auditTrail('pages')
const revalidate = revalidateCollection(({ doc }) => [CACHE_TAGS.pages, ...(doc.id !== undefined ? [CACHE_TAGS.page(doc.id)] : [])])

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: { en: 'Page', fa: 'صفحه' }, plural: { en: 'Pages', fa: 'صفحه‌ها' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'isHome', '_status', 'updatedAt'],
    group: ADMIN_GROUPS.content,
    hidden: hiddenUnless('pages.write'),
    livePreview: { url: pagePreviewUrl },
    preview: (doc, { locale }) => pagePreviewUrl({ data: doc, locale }),
  },
  versions: {
    drafts: { autosave: false },
    maxPerDoc: 50,
  },
  access: {
    read: publishedOrAuthenticated,
    readVersions: ({ req }) => !!req.user,
    create: pagesWrite,
    update: pagesWrite,
    delete: hasPermission('pages.delete'),
  },
  hooks: {
    beforeChange: [validatePage],
    afterChange: [audit.afterChange, revalidate.afterChange],
    afterDelete: [audit.afterDelete, revalidate.afterDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, label: { en: 'Title', fa: 'عنوان' } },
    slugField(),
    {
      name: 'isHome',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      label: { en: 'Home page', fa: 'صفحه اصلی' },
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Content', fa: 'محتوا' },
          fields: [
            {
              name: 'blocks',
              type: 'blocks',
              label: { en: 'Blocks', fa: 'بلوک‌ها' },
              labels: { singular: { en: 'Block', fa: 'بلوک' }, plural: { en: 'Blocks', fa: 'بلوک‌ها' } },
              blocks: pageBlocks,
            },
          ],
        },
        { label: { en: 'SEO', fa: 'سئو' }, fields: [seoGroup()] },
      ],
    },
  ],
}
