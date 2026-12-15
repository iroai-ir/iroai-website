import { postgresAdapter } from '@payloadcms/db-postgres'
import { en } from '@payloadcms/translations/languages/en'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Assets, AuditLogs, Catalogs, Entries, Pages, Redirects, Users } from './cms-core/collections'
import { gonjaEndpoints } from './asset-bridge/gonja/endpoints'
import { gonjaEnabled } from './asset-bridge/config'
import { LOCALE_LABEL } from './contracts/locales'
import { Navigation, SiteSettings, ThemeConfig } from './cms-core/globals'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' | Portal CMS',
    },
    components: {
      afterNavLinks: ['/asset-bridge/gonja/admin/AssetsNavLink#AssetsNavLink'],
      views: {
        assets: {
          Component: '/asset-bridge/gonja/admin/AssetsView#AssetsView',
          path: '/assets',
          meta: { title: 'Asset Manager (S3)' },
        },
      },
    },
  },
  collections: [Pages, Entries, Catalogs, Assets, Redirects, Users, AuditLogs],
  globals: [ThemeConfig, Navigation, SiteSettings],
  endpoints: gonjaEnabled ? gonjaEndpoints : [],
  localization: {
    locales: [
      { code: 'fa', label: LOCALE_LABEL.fa, rtl: true },
      { code: 'en', label: LOCALE_LABEL.en },
    ],
    defaultLocale: 'fa',
    fallback: true,
  },
  i18n: { supportedLanguages: { en, fa }, fallbackLanguage: 'en' },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || '' } }),
  sharp,
  async onInit(payload) {
    const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim()
    const password = process.env.BOOTSTRAP_ADMIN_PASSWORD
    if (!email || !password) return
    const { totalDocs } = await payload.count({ collection: 'users', overrideAccess: true })
    if (totalDocs === 0) {
      await payload.create({
        collection: 'users',
        overrideAccess: true,
        context: { skipAudit: true },
        data: {
          email,
          password,
          name: 'Administrator',
          role: 'super_admin',
        },
      })
      payload.logger.info({ msg: `Created bootstrap super_admin user (${email})` })
    }
  },
})
