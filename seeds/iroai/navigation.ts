import { catalogId, pageId, type SeedContext } from './lib/context'
import { t } from './lib/l10n'
import { upsertGlobalBilingual } from './lib/upsert'

export function buildNavigation(ctx: SeedContext) {
  return {
    header: [
      {
        type: 'page',
        label: t('دربارهٔ المپیاد', 'About IrOAI'),
        page: pageId(ctx, 'darbareh'),
        children: [
          {
            type: 'page',
            label: t('آیین‌نامه و بیانیه‌ها', 'Regulations & Statements'),
            description: t('مأموریت، ساختار علمی و بیانیهٔ شفافیت آموزشی', 'Governance, rules, and official statements'),
            page: pageId(ctx, 'darbareh'),
          },
          {
            type: 'page',
            label: t('مراحل المپیاد', 'Olympiad Stages'),
            description: t('نقشهٔ راه مرحلهٔ اول تا انتخاب تیم IOAI', 'Four-stage selection roadmap and appeals'),
            page: pageId(ctx, 'marahel'),
          },
          {
            type: 'catalog',
            label: t('کمیته‌ها و همکاران', 'Committees'),
            description: t('اعضای کمیتهٔ علمی، فنی و نهادهای همکار', 'Scientific and technical committees'),
            catalog: catalogId(ctx, 'committee'),
          },
          {
            type: 'page',
            label: t('راهنمای والدین و معلمان', 'Parents & Teachers'),
            description: t('توصیه‌ها و پرسش‌های متداول خانواده‌ها و مدارس', 'Guide for families and educators'),
            page: pageId(ctx, 'valedein-va-moalleman'),
          },
          {
            type: 'page',
            label: t('تماس با دبیرخانه', 'Contact Secretariat'),
            description: t('راه‌های ارتباط رسمی و گزارش تخلفات', 'Secretariat contact and reporting'),
            page: pageId(ctx, 'tamas'),
          },
        ],
      },
      {
        type: 'page',
        label: t('سرفصل و آمادگی', 'Syllabus & Prep'),
        page: pageId(ctx, 'sarfasl'),
        children: [
          {
            type: 'page',
            label: t('ماتریس سرفصل رسمی', 'Official Syllabus Matrix'),
            description: t('تفکیک نظری، عملی و ترکیبی در تمامی حوزه‌ها', 'Theory / Practice / Both matrix'),
            page: pageId(ctx, 'sarfasl'),
          },
          {
            type: 'catalog',
            label: t('منابع و جزوه‌های آموزشی', 'Learning Resources'),
            description: t('جزوه‌های رایگان کمیته و منابع معتبر آزاد', 'Free committee PDFs and open textbooks'),
            catalog: catalogId(ctx, 'resources'),
          },
          {
            type: 'page',
            label: t('فراخوان طراحی سؤال', 'Call for Tasks'),
            description: t('ارسال پیشنهاد مسائل علمی برای دورهٔ سوم', 'Submit problem proposals to the committee'),
            page: pageId(ctx, 'farakhan-tarrahi-soal'),
          },
        ],
      },
      {
        type: 'catalog',
        label: t('بایگانی سؤال‌ها', 'Problem Archive'),
        catalog: catalogId(ctx, 'problems'),
      },
      {
        type: 'catalog',
        label: t('دوره‌ها و افتخارات', 'Editions & Honors'),
        catalog: catalogId(ctx, 'editions'),
        children: [
          {
            type: 'catalog',
            label: t('دوره‌های المپیاد', 'Olympiad Editions'),
            description: t('گاه‌شمار، آمار و آیین‌نامهٔ هر دوره', 'Schedules, stats, and rules per edition'),
            catalog: catalogId(ctx, 'editions'),
          },
          {
            type: 'catalog',
            label: t('افتخارات و برگزیدگان', 'Honors & Medalists'),
            description: t('مدال‌آوران ملی و نتایج تیم ایران در IOAI', 'National medalists and Team Iran IOAI results'),
            catalog: catalogId(ctx, 'honors'),
          },
        ],
      },
      {
        type: 'catalog',
        label: t('اخبار و اطلاعیه‌ها', 'News & Notices'),
        catalog: catalogId(ctx, 'news'),
      },
    ],
    footerColumns: [
      {
        title: t('درباره و حاکمیت', 'About & Governance'),
        links: [
          { type: 'page', label: t('دربارهٔ المپیاد و آیین‌نامه‌ها', 'About & Regulations'), page: pageId(ctx, 'darbareh') },
          { type: 'page', label: t('مراحل المپیاد', 'Olympiad Stages'), page: pageId(ctx, 'marahel') },
          { type: 'catalog', label: t('کمیته‌ها و همکاران', 'Committees'), catalog: catalogId(ctx, 'committee') },
          { type: 'page', label: t('راهنمای والدین و معلمان', 'Parents & Teachers'), page: pageId(ctx, 'valedein-va-moalleman') },
        ],
      },
      {
        title: t('آموزش و بایگانی', 'Education & Archive'),
        links: [
          { type: 'page', label: t('ماتریس سرفصل رسمی', 'Official Syllabus'), page: pageId(ctx, 'sarfasl') },
          { type: 'catalog', label: t('منابع آموزشی (۳۱ منبع)', 'Learning Resources'), catalog: catalogId(ctx, 'resources') },
          { type: 'catalog', label: t('بایگانی سؤال‌ها', 'Problem Archive'), catalog: catalogId(ctx, 'problems') },
          { type: 'catalog', label: t('افتخارات و برگزیدگان', 'Honors & Medalists'), catalog: catalogId(ctx, 'honors') },
        ],
      },
      {
        title: t('دبیرخانه و اطلاعیه‌ها', 'News & Secretariat'),
        links: [
          { type: 'catalog', label: t('اخبار و اطلاعیه‌های رسمی', 'Official Notices'), catalog: catalogId(ctx, 'news') },
          { type: 'catalog', label: t('دوره‌های المپیاد', 'Olympiad Editions'), catalog: catalogId(ctx, 'editions') },
          { type: 'page', label: t('فراخوان طراحی سؤال', 'Call for Tasks'), page: pageId(ctx, 'farakhan-tarrahi-soal') },
          { type: 'page', label: t('تماس با دبیرخانه', 'Contact Secretariat'), page: pageId(ctx, 'tamas') },
        ],
      },
    ],
    contact: {
      email: 'info@iroai.ir',
      phone: '+98 21 6640 0000',
      address: t(
        'تهران، خیابان حافظ، ساختمان باشگاه دانش‌پژوهان جوان',
        'Young Scholars Club Building, Hafez St., Tehran',
      ),
      hours: t('شنبه تا چهارشنبه ۸:۳۰ تا ۱۵:۳۰', 'Sat – Wed 08:30 – 15:30 IRST'),
    },
    social: [
      { platform: 'github', url: 'https://github.com/aiolympiad', label: 'GitHub' },
      { platform: 'website', url: 'https://ioai-official.org', label: 'IOAI' },
    ],
  }
}

export async function seedNavigation(ctx: SeedContext): Promise<void> {
  await upsertGlobalBilingual(ctx.payload, 'navigation' as never, buildNavigation(ctx))
}
