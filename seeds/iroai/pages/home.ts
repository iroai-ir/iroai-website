import { SITE_NAME } from '../identity'
import { assetRef, catalogId, pageId, type SeedContext } from '../lib/context'
import { t } from '../lib/l10n'

export function buildHomePage(ctx: SeedContext) {
  return {
    title: t('صفحهٔ اصلی', 'Home'),
    slug: t('home', 'home'),
    isHome: true,
    blocks: [
      {
        blockType: 'hero',
        variant: 'institutional-editorial',
        backgroundImage: assetRef(ctx, 'coordinate-field.svg'),
        eyebrow: t('درگاه رسمی کمیتهٔ ملی', 'National Committee · Official Portal'),
        headline: SITE_NAME,
        subtitle: t(
          'با مراحل المپیاد آشنا شوید، سرفصل‌ها را بخوانید و با جزوه‌های رایگان و سؤال‌های دوره‌های گذشته برای آزمون آماده شوید.',
          'Explore the syllabus, study with open lecture notes and practise with past problems from each stage of the Olympiad.',
        ),
        ctas: [
          {
            type: 'page',
            label: t('سرفصل رسمی', 'Official Syllabus'),
            page: pageId(ctx, 'sarfasl'),
            variant: 'primary',
          },
          {
            type: 'catalog',
            label: t('بایگانی سؤال‌ها', 'Problem Archive'),
            catalog: catalogId(ctx, 'problems'),
            variant: 'secondary',
          },
          {
            type: 'catalog',
            label: t('منابع آموزشی', 'Learning Resources'),
            catalog: catalogId(ctx, 'resources'),
            variant: 'link',
          },
        ],
        panel: {
          kind: 'keyDates',
          title: t('تقویم دورهٔ سوم · ۱۴۰۵–۱۴۰۶', 'Key dates · 2026–2027'),
          items: [
            {
              label: t('آغاز ثبت‌نام مرحلهٔ اول', 'Registration opens'),
              value: t('۱۵ مهر ۱۴۰۵', 'Oct 7, 2026'),
              href: '/akhbar',
            },
            {
              label: t('آزمون مرحلهٔ اول', 'Stage 1 exam'),
              value: t('بهمن ۱۴۰۵', 'Feb 2027'),
              href: '/marahel',
            },
            {
              label: t('مرحلهٔ دوم، نظری و عملی', 'Stage 2 theory and practice'),
              value: t('اردیبهشت ۱۴۰۶', 'May 2027'),
              href: '/marahel',
            },
            {
              label: t('دورهٔ تابستان و انتخاب تیم', 'Summer camp and team selection'),
              value: t('تابستان ۱۴۰۶', 'Summer 2027'),
              href: '/dorehha',
            },
          ],
        },
      },
      {
        blockType: 'stats',
        variant: 'strip',
        items: [
          {
            icon: assetRef(ctx, 'layers.svg'),
            value: t('۴ مرحله', '4 stages'),
            label: t('گزینش سراسری', 'National selection'),
            note: t('از آزمون مقدماتی تا اردوی تیم ملی', 'Preliminary stage to IOAI delegation'),
          },
          {
            icon: assetRef(ctx, 'book.svg'),
            value: t('۳۱ منبع', '31 resources'),
            label: t('جزوه‌ها و منابع آزاد', 'Open study materials'),
            note: t('احتمال، جبر خطی، یادگیری ماشین و عمیق', 'Probability, Linear Algebra, ML & DL'),
          },
          {
            icon: assetRef(ctx, 'nodes.svg'),
            value: t('۳ دوره', '3 editions'),
            label: t('بایگانی المپیاد', 'Olympiad archive'),
            note: t('آیین‌نامه‌ها، زمان‌بندی و نتایج', 'Rules, schedules and results'),
          },
          {
            icon: assetRef(ctx, 'globe.svg'),
            value: t('IOAI', 'IOAI'),
            label: t('هم‌تراز با المپیاد بین‌المللی', 'International syllabus'),
            note: t('سرفصل دووجهی نظری و عملی', 'Theory / Practice / Both matrix'),
          },
        ],
      },
      {
        blockType: 'catalogFeed',
        heading: t('اطلاعیه‌ها و اخبار رسمی', 'Official Notices & News'),
        intro: t(
          'تازه‌ترین اطلاعیه‌های دبیرخانه، زمان‌بندی آزمون‌ها و فراخوان‌های کمیتهٔ علمی.',
          'Latest Secretariat announcements, examination schedules, and scientific calls.',
        ),
        catalog: catalogId(ctx, 'news'),
        limit: 4,
        layout: 'list',
        showViewAll: true,
        viewAllLabel: t('همهٔ اطلاعیه‌ها', 'All notices'),
      },
      {
        blockType: 'timeline',
        heading: t('مسیر المپیاد ملی هوش مصنوعی', 'Olympiad Pathway'),
        intro: t(
          'چهار گام رسمی از شرکت در آزمون کشوری تا پوشیدن پیراهن تیم ملی ایران در IOAI.',
          'Four structured stages from nationwide qualification to representing Iran at the International Olympiad in AI.',
        ),
        orientation: 'horizontal',
        items: [
          {
            dateLabel: t('گام ۱ · بهمن', 'Step 1 · Feb'),
            title: t('مرحلهٔ اول (مقدماتی)', 'Stage 1 (Preliminary)'),
            description: t(
              'آزمون هماهنگ کشوری در مبانی احتمال، آمار، جبر خطی و اصول یادگیری ماشین.',
              'Nationwide written exam covering probability, linear algebra, and core ML concepts.',
            ),
            status: 'current',
            link: {
              type: 'page',
              label: t('جزئیات مرحلهٔ اول', 'Stage details'),
              page: pageId(ctx, 'marahel'),
            },
          },
          {
            dateLabel: t('گام ۲ · اردیبهشت', 'Step 2 · May'),
            title: t('مرحلهٔ دوم (نیمه‌نهایی)', 'Stage 2 (Semi-Final)'),
            description: t(
              'مسائل تشریحی و دفترچه‌های کد پایتون بر روی دادگان علمی.',
              'Open-ended theoretical problems paired with Python coding notebooks.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('آرشیو مرحلهٔ دوم', 'Stage 2 archive'),
              catalog: catalogId(ctx, 'problems'),
              query: 'stage=stage_2',
            },
          },
          {
            dateLabel: t('گام ۳ · تابستان', 'Step 3 · Summer'),
            title: t('دورهٔ تابستان (مرحلهٔ سوم)', 'Summer Camp (Stage 3)'),
            description: t(
              'کارگاه‌های دانشگاهی یادگیری عمیق، بینایی ماشین، NLP و اهدای مدال‌های کشوری.',
              'Intensive lectures and labs in DL, CV, and NLP culminating in national medals.',
            ),
            status: 'upcoming',
          },
          {
            dateLabel: t('گام ۴ · بین‌المللی', 'Step 4 · International'),
            title: t('انتخاب تیم و IOAI', 'Team Selection & IOAI'),
            description: t(
              'گزینش چهار برگزیدهٔ نهایی و آماده‌سازی تخصصی برای مسابقات جهانی.',
              'Selection and training of Team Iran for the International Olympiad in AI.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('افتخارات و مدال‌ها', 'Honors & medalists'),
              catalog: catalogId(ctx, 'honors'),
            },
          },
        ],
      },
      {
        blockType: 'catalogFeed',
        heading: t('نمونه سؤال‌های برگزیدهٔ بایگانی', 'Featured Archive Problems'),
        intro: t(
          'پرسش‌های منتخب مراحل پیشین همراه با فرمول‌های ریاضی، راهنمایی و پاسخ تشریحی.',
          'Selected past Olympiad problems complete with mathematical derivations, hints, and worked solutions.',
        ),
        catalog: catalogId(ctx, 'problems'),
        featuredOnly: true,
        limit: 6,
        layout: 'table',
        showViewAll: true,
        viewAllLabel: t('ورود به بایگانی کامل سؤال‌ها', 'Browse full problem archive'),
      },
      {
        blockType: 'ctaBanner',
        tone: 'official',
        eyebrow: t('مشارکت علمی و شفافیت آموزشی', 'Academic Collaboration & Open Access'),
        title: t('فراخوان طراحی سؤال و راهنمای والدین و مدارس', 'Call for Task Proposals & Guidance for Schools'),
        body: t(
          'پژوهشگران می‌توانند پیشنهادهای علمی خود را برای دورهٔ سوم ارسال کنند و خانواده‌ها نیز راهنمای جامع المپیاد را مطالعه نمایند.',
          'Researchers can submit original problem proposals for the upcoming edition, while parents and educators can explore our institutional guide.',
        ),
        ctas: [
          {
            type: 'page',
            label: t('فراخوان طراحی سؤال', 'Call for Tasks'),
            page: pageId(ctx, 'farakhan-tarrahi-soal'),
            variant: 'primary',
          },
          {
            type: 'page',
            label: t('راهنمای والدین و معلمان', 'Parents & Teachers Guide'),
            page: pageId(ctx, 'valedein-va-moalleman'),
            variant: 'secondary',
          },
        ],
      },
    ],
    seo: {
      title: t('درگاه رسمی المپیاد ملی هوش مصنوعی ایران', SITE_NAME.en),
      description: t(
        'درگاه رسمی کمیتهٔ ملی المپیاد هوش مصنوعی ایران، زیر نظر باشگاه دانش‌پژوهان جوان: اطلاعیه‌ها، سرفصل، بایگانی سؤال‌ها و منابع آمادگی.',
        `Explore the ${SITE_NAME.en} syllabus, past problems, official announcements and free study materials from the Young Scholars Club.`,
      ),
    },
  }
}
