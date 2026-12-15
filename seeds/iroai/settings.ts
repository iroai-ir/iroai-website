import { COMMITTEE_NAME, SHORT_NAME, SITE_NAME } from './identity'
import type { SeedContext } from './lib/context'
import { assetRef } from './lib/context'
import { t } from './lib/l10n'
import { upsertGlobalBilingual } from './lib/upsert'

export function buildSettings(ctx: SeedContext) {
  return {
    siteName: SITE_NAME,
    siteShortName: t(SHORT_NAME, SHORT_NAME),
    tagline: t('پیشبرد آموزش و پژوهش هوش مصنوعی', 'Advancing AI education and research'),
    organizationName: COMMITTEE_NAME,
    governingBodyName: t(
      'باشگاه دانش‌پژوهان جوان — وزارت آموزش و پرورش',
      'Young Scholars Club — Ministry of Education',
    ),
    defaultLocale: 'fa',
    fallbackNotice: t(
      'این محتوا هنوز به فارسی منتشر نشده است؛ نسخهٔ موجود به زبان دیگر نمایش داده می‌شود.',
      'This content is not yet available in English; the official Persian version is shown below.',
    ),
    seo: {
      titleTemplate: t('%s | المپیاد ملی هوش مصنوعی ایران', '%s | IrOAI'),
      defaultDescription: t(
        'درگاه رسمی کمیتهٔ ملی المپیاد هوش مصنوعی ایران، زیر نظر باشگاه دانش‌پژوهان جوان: اطلاعیه‌ها، مراحل آزمون، سرفصل رسمی، بایگانی سؤال‌ها و منابع آمادگی.',
        `Find notices, exam stages, the syllabus, past problems and study materials from the ${SITE_NAME.en}.`,
      ),
      defaultOgImage: assetRef(ctx, 'iroai-logo-square.png'),
    },
    siteUrl: process.env.SERVER_URL || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
    analytics: { provider: 'none' },
    footerNote: t(
      '© کمیتهٔ ملی المپیاد هوش مصنوعی ایران — باشگاه دانش‌پژوهان جوان. تمامی حقوق محفوظ است.',
      `© ${COMMITTEE_NAME.en} — Young Scholars Club. All rights reserved.`,
    ),
    lastUpdatedNotice: true,
  }
}

export async function seedSettings(ctx: SeedContext): Promise<void> {
  await upsertGlobalBilingual(ctx.payload, 'site-settings' as never, buildSettings(ctx))
}
