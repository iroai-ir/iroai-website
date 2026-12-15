import { SITE_NAME } from './identity'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { toAssetRef, type LocalAssetDoc } from '../../src/asset-bridge/local/toAssetRef'
import { type SeedContext, tally } from './lib/context'
import { resolveLocale, t, type Loc } from './lib/l10n'
import { SEED_CONTEXT } from './lib/upsert'

const here = path.dirname(fileURLToPath(import.meta.url))
export const ROOT_DIR = path.resolve(here, '../..')
export const BRAND_DIR = path.join(ROOT_DIR, 'brand')
export const SEED_FILES_DIR = path.join(here, 'files')

interface SeedAsset {
  file: string
  dir: string
  alt: Loc
  title: string
  /** Seed-only sample files may be rejected by a stricter MIME policy; brand files must succeed. */
  optional?: boolean
}

export const SEED_ASSETS: SeedAsset[] = [
  {
    file: 'coordinate-field.svg',
    dir: SEED_FILES_DIR,
    alt: t('نمودار منحنی‌ها و نقاط نمونه', 'Coordinate curves and sample points'),
    title: 'IrOAI coordinate field',
  },
  ...['layers', 'book', 'nodes', 'globe'].map((name) => ({
    file: `${name}.svg`,
    dir: SEED_FILES_DIR,
    alt: t('نماد شاخص', 'Metric icon'),
    title: `IrOAI metric icon — ${name}`,
  })),
  {
    file: 'iroai-logo.png',
    dir: BRAND_DIR,
    alt: t('نشان المپیاد ملی هوش مصنوعی ایران', `${SITE_NAME.en} emblem`),
    title: 'IrOAI logo (light)',
  },
  {
    file: 'iroai-logo-dark.png',
    dir: BRAND_DIR,
    alt: t('نشان المپیاد ملی هوش مصنوعی ایران (نسخهٔ تیره)', `${SITE_NAME.en} emblem (dark)`),
    title: 'IrOAI logo (dark)',
  },
  {
    file: 'iroai-logo-square.png',
    dir: BRAND_DIR,
    alt: t('نشان مربعی المپیاد ملی هوش مصنوعی ایران', `${SITE_NAME.en} square emblem`),
    title: 'IrOAI logo (square)',
  },
  {
    file: 'iroai-favicon.png',
    dir: BRAND_DIR,
    alt: t('نمادک المپیاد ملی هوش مصنوعی ایران', 'IrOAI favicon'),
    title: 'IrOAI favicon (PNG)',
  },
  {
    file: 'favicon.ico',
    dir: BRAND_DIR,
    alt: t('نمادک المپیاد ملی هوش مصنوعی ایران', 'IrOAI favicon'),
    title: 'IrOAI favicon (ICO)',
  },
  {
    file: 'ysc-logo.svg',
    dir: BRAND_DIR,
    alt: t('نشان باشگاه دانش‌پژوهان جوان', 'Young Scholars Club seal'),
    title: 'Young Scholars Club seal (light)',
  },
  {
    file: 'ysc-logo-dark.svg',
    dir: BRAND_DIR,
    alt: t('نشان باشگاه دانش‌پژوهان جوان (نسخهٔ تیره)', 'Young Scholars Club seal (dark)'),
    title: 'Young Scholars Club seal (dark)',
  },
  {
    file: 'ysc-logo.png',
    dir: BRAND_DIR,
    alt: t('نشان باشگاه دانش‌پژوهان جوان', 'Young Scholars Club seal'),
    title: 'Young Scholars Club seal (PNG)',
  },
  {
    file: 'iroai-sample-dataset.csv',
    dir: SEED_FILES_DIR,
    alt: t('دادگان نمونهٔ مسئلهٔ دسته‌بندی جدولی', 'Sample tabular classification dataset'),
    title: 'Sample dataset (CSV)',
    optional: true,
  },
  {
    file: 'iroai-starter-notebook.ipynb',
    dir: SEED_FILES_DIR,
    alt: t('دفترچهٔ آغازین نمونه', 'Sample starter notebook'),
    title: 'Starter notebook (Jupyter)',
    optional: true,
  },
  {
    file: 'iroai-regulations-sample.pdf',
    dir: SEED_FILES_DIR,
    alt: t('نمونهٔ آیین‌نامهٔ اجرایی (پیش‌نویس)', 'Sample executive regulations (draft)'),
    title: 'Regulations sample (PDF)',
    optional: true,
  },
]

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv',
  '.ipynb': 'application/x-ipynb+json',
}

/** Uploads brand + sample files to the `assets` collection (keyed by filename) and records AssetRefs. */
export async function seedAssets(ctx: SeedContext): Promise<void> {
  const { payload } = ctx
  for (const asset of SEED_ASSETS) {
    const filePath = path.join(asset.dir, asset.file)
    if (!fs.existsSync(filePath)) {
      if (asset.optional) continue
      throw new Error(`Missing brand file ${filePath}`)
    }
    try {
      const found = await payload.find({
        collection: 'assets',
        where: { or: [{ filename: { equals: asset.file } }, { title: { equals: asset.title } }] },
        limit: 1,
        depth: 0,
        locale: 'fa',
        overrideAccess: true,
      })
      const fa = resolveLocale({ alt: asset.alt, title: asset.title }, 'fa')
      const en = resolveLocale({ alt: asset.alt, title: asset.title }, 'en')
      let id = found.docs[0]?.id
      if (id == null) {
        const data = await fs.promises.readFile(filePath)
        const ext = path.extname(asset.file).toLowerCase()
        const mimetype = MIME_BY_EXT[ext] ?? 'application/octet-stream'
        const created = await payload.create({
          collection: 'assets',
          data: fa as never,
          file: {
            data,
            mimetype,
            name: asset.file,
            size: data.byteLength,
          },
          locale: 'fa',
          overrideAccess: true,
          context: SEED_CONTEXT,
        })
        id = created.id
        tally(ctx, 'assets', true)
      } else {
        await payload.update({
          collection: 'assets',
          id,
          data: fa as never,
          locale: 'fa',
          overrideAccess: true,
          context: SEED_CONTEXT,
        })
        tally(ctx, 'assets', false)
      }
      const doc = await payload.update({
        collection: 'assets',
        id,
        data: en as never,
        locale: 'en',
        overrideAccess: true,
        context: SEED_CONTEXT,
      })
      // AssetRefs carry the default-locale alt text; the portal may re-resolve per locale.
      ctx.assets.set(asset.file, toAssetRef({ ...(doc as unknown as LocalAssetDoc), alt: fa.alt }))
    } catch (error) {
      if (!asset.optional) throw error
      ctx.log(`  ! optional asset ${asset.file} skipped: ${(error as Error).message}`)
    }
  }
}
